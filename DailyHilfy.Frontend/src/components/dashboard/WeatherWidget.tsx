import { useEffect, useRef, useState } from "react";
import {
    Search,
    MapPin,
    Droplets,
    Wind,
    Sun,
    Moon,
    Cloud,
    CloudSun,
    CloudFog,
    CloudDrizzle,
    CloudRain,
    CloudSnow,
    CloudLightning,
    Clock,
} from "lucide-react";

import {
    searchCities,
    saveUserLocation,
    getSavedLocation,
} from "../../services/locationService";

import type { UserLocation } from "../../services/locationService";
import { getWeather } from "../../services/weatherApi";
import type { WeatherData } from "../../services/weatherApi";

import "../../styles/weatherwidget.css";

const REFRESH_INTERVAL = 15 * 60 * 1000;

function getWeatherDescription(code: number): string {
    if (code === 0) return "Clear sky";
    if ([1, 2, 3].includes(code)) return "Partly cloudy";
    if ([45, 48].includes(code)) return "Foggy";
    if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
    if ([61, 63, 65, 66, 67].includes(code)) return "Rain";
    if ([71, 73, 75, 77].includes(code)) return "Snow";
    if ([80, 81, 82].includes(code)) return "Rain showers";
    if ([85, 86].includes(code)) return "Snow showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Unknown conditions";
}

function WeatherIcon({
    code,
    isDay,
}: {
    code: number;
    isDay: boolean;
}) {
    const iconProps = { size: 54, strokeWidth: 1.5 };

    if (code === 0) {
        return isDay
            ? <Sun {...iconProps} />
            : <Moon {...iconProps} />;
    }

    if ([1, 2].includes(code)) {
        return <CloudSun {...iconProps} />;
    }

    if ([3].includes(code)) {
        return <Cloud {...iconProps} />;
    }

    if ([45, 48].includes(code)) {
        return <CloudFog {...iconProps} />;
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return <CloudDrizzle {...iconProps} />;
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return <CloudRain {...iconProps} />;
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return <CloudSnow {...iconProps} />;
    }

    if ([95, 96, 99].includes(code)) {
        return <CloudLightning {...iconProps} />;
    }

    return <Cloud {...iconProps} />;
}

export default function WeatherWidget() {
    const [location, setLocation] = useState<UserLocation | null>(
        getSavedLocation
    );

    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [search, setSearch] = useState("");
    const [results, setResults] = useState<UserLocation[]>([]);

    const [searching, setSearching] = useState(false);
    const [loadingWeather, setLoadingWeather] = useState(false);
    const [showSearch, setShowSearch] = useState(false);

    const [error, setError] = useState<string | null>(null);
    const [searchError, setSearchError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

    const lastUpdatedRef = useRef(0);

    useEffect(() => {
        if (!location) return;

        let active = true;

        async function loadWeather(showLoader: boolean) {
            if (showLoader) {
                setLoadingWeather(true);
            }

            try {
                const data = await getWeather(
                    location.latitude,
                    location.longitude
                );

                if (!active) return;

                setWeather(data);
                setError(null);

                const now = Date.now();
                lastUpdatedRef.current = now;
                setLastUpdated(new Date(now));
            } catch (weatherError) {
                if (!active) return;

                console.error("Weather error:", weatherError);
                setError("Could not update weather. Please try again later.");
            } finally {
                if (active && showLoader) {
                    setLoadingWeather(false);
                }
            }
        }

        void loadWeather(true);

        const interval = window.setInterval(() => {
            void loadWeather(false);
        }, REFRESH_INTERVAL);

        function handleVisibilityChange() {
            const elapsed = Date.now() - lastUpdatedRef.current;

            if (
                document.visibilityState === "visible" &&
                elapsed >= REFRESH_INTERVAL
            ) {
                void loadWeather(false);
            }
        }

        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        return () => {
            active = false;
            window.clearInterval(interval);
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
        };
    }, [location]);

    async function handleSearch() {
        if (search.trim().length < 2) {
            setSearchError("Enter at least 2 characters.");
            return;
        }

        setSearching(true);
        setSearchError(null);
        setResults([]);

        try {
            const cities = await searchCities(search);
            setResults(cities);

            if (cities.length === 0) {
                setSearchError("No cities found.");
            }
        } catch (searchError) {
            console.error(searchError);
            setSearchError("Could not search for cities.");
        } finally {
            setSearching(false);
        }
    }

    function handleSelectLocation(selectedLocation: UserLocation) {
        saveUserLocation(selectedLocation);

        lastUpdatedRef.current = 0;
        setLocation(selectedLocation);
        setWeather(null);
        setLastUpdated(null);
        setResults([]);
        setSearch("");
        setShowSearch(false);
        setError(null);
    }

    return (
        <section className="weather-widget">
            <div className="weather-widget-header">
                <div>
                    <span className="weather-eyebrow">LOCAL WEATHER</span>

                    <h2>
                        <MapPin size={16} />
                        {location
                            ? `${location.city}, ${location.country}`
                            : "Your weather"}
                    </h2>
                </div>

                <button
                    type="button"
                    className="weather-change-button"
                    onClick={() => {
                        setShowSearch((previous) => !previous);
                        setSearchError(null);
                        setResults([]);
                    }}
                >
                    {showSearch ? "Close" : "Change city"}
                </button>
            </div>

            {showSearch && (
                <div className="weather-search">
                    <div className="weather-search-input">
                        <input
                            type="text"
                            placeholder="Search for a city..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    void handleSearch();
                                }
                            }}
                        />

                        <button
                            type="button"
                            onClick={() => void handleSearch()}
                            disabled={searching}
                        >
                            <Search size={17} />
                            {searching ? "Searching..." : "Search"}
                        </button>
                    </div>

                    {searchError && (
                        <p className="weather-error">{searchError}</p>
                    )}

                    <div className="weather-city-results">
                        {results.map((city, index) => (
                            <button
                                type="button"
                                className="weather-city-result"
                                key={`${city.city}-${city.latitude}-${index}`}
                                onClick={() => handleSelectLocation(city)}
                            >
                                <MapPin size={17} />

                                <span>
                                    <strong>{city.city}</strong>
                                    <small>
                                        {[city.admin1, city.country]
                                            .filter(Boolean)
                                            .join(", ")}
                                    </small>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {!location ? (
                <div className="weather-empty">
                    <CloudSun size={42} />
                    <p>Select a city to see its weather.</p>
                    <button
                        type="button"
                        onClick={() => setShowSearch(true)}
                    >
                        Choose a city
                    </button>
                </div>
            ) : loadingWeather ? (
                <div className="weather-loading">
                    <div className="weather-loading-icon">
                        <CloudSun size={42} />
                    </div>
                    <p>Loading local weather...</p>
                </div>
            ) : weather ? (
                <>
                    <div className="weather-main-card">
                        <div className="weather-main-info">
                            <span className="weather-condition">
                                {getWeatherDescription(weather.weatherCode)}
                            </span>

                            <div className="weather-temperature">
                                {Math.round(weather.temperature)}
                                <span>°C</span>
                            </div>

                            <p>
                                Feels like {Math.round(weather.feelsLike)}°C
                            </p>
                        </div>

                        <div className="weather-main-icon">
                            <WeatherIcon
                                code={weather.weatherCode}
                                isDay={weather.isDay}
                            />
                        </div>
                    </div>

                    <div className="weather-details">
                        <div className="weather-detail-card">
                            <div className="weather-detail-icon">
                                <Droplets size={19} />
                            </div>
                            <div>
                                <span>Humidity</span>
                                <strong>{weather.humidity}%</strong>
                            </div>
                        </div>

                        <div className="weather-detail-card">
                            <div className="weather-detail-icon">
                                <Wind size={19} />
                            </div>
                            <div>
                                <span>Wind speed</span>
                                <strong>{weather.windSpeed} km/h</strong>
                            </div>
                        </div>
                    </div>

                    <div className="weather-footer">
                        {error ? (
                            <span className="weather-error">{error}</span>
                        ) : (
                            <span>
                                <Clock size={14} />
                                {lastUpdated
                                    ? `Updated at ${lastUpdated.toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}`
                                    : "Waiting for update"}
                            </span>
                        )}

                        <span className="weather-auto-refresh">
                            Auto-refresh: 15 min
                        </span>
                    </div>
                </>
            ) : (
                <div className="weather-empty">
                    <CloudSun size={42} />
                    <p>{error ?? "Weather is not available."}</p>
                </div>
            )}
        </section>
    );
}
