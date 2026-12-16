
import { useEffect, useState } from "react";
import {
    Search,
    MapPin,
    CloudSun,
    Droplets,
    Wind,
    RefreshCw,
} from "lucide-react";

import {
    searchCities,
    saveUserLocation,
    getSavedLocation,
} from "../../services/locationService";

import type { UserLocation } from "../../services/locationService";
import { getWeather } from "../../services/weatherApi";
import type { WeatherData } from "../../services/weatherApi";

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

    async function loadWeather(selectedLocation: UserLocation) {
        setLoadingWeather(true);
        setError(null);

        try {
            const data = await getWeather(
                selectedLocation.latitude,
                selectedLocation.longitude
            );

            setWeather(data);
        } catch (weatherError) {
            console.error(weatherError);
            setError("Could not load weather information.");
        } finally {
            setLoadingWeather(false);
        }
    }

    useEffect(() => {
        if (location) {
            void loadWeather(location);
        }
    }, []);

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

        setLocation(selectedLocation);
        setWeather(null);
        setResults([]);
        setSearch("");
        setShowSearch(false);

        void loadWeather(selectedLocation);
    }

    return (
        <section className="weather-widget">
            <div className="widget-header">
                <div>
                    <h2>Weather</h2>
                    <p>
                        {location
                            ? `${location.city}, ${location.country}`
                            : "Select your city"}
                    </p>
                </div>

                <CloudSun size={28} />
            </div>

            {!showSearch && (
                <button
                    type="button"
                    className="weather-location-button"
                    onClick={() => setShowSearch(true)}
                >
                    <MapPin size={16} />
                    {location ? "Change location" : "Choose location"}
                </button>
            )}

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
                        <p className="widget-error">{searchError}</p>
                    )}

                    {results.map((city, index) => (
                        <button
                            type="button"
                            className="weather-city-result"
                            key={`${city.city}-${city.latitude}-${index}`}
                            onClick={() => handleSelectLocation(city)}
                        >
                            <MapPin size={16} />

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

                    <button
                        type="button"
                        className="weather-cancel-button"
                        onClick={() => {
                            setShowSearch(false);
                            setResults([]);
                            setSearchError(null);
                        }}
                    >
                        Cancel
                    </button>
                </div>
            )}

            {loadingWeather && (
                <p>Loading weather...</p>
            )}

            {error && (
                <p className="widget-error">{error}</p>
            )}

            {weather && !loadingWeather && (
                <div className="weather-content">
                    <div className="weather-main">
                        <span className="weather-temperature">
                            {Math.round(weather.temperature)}°
                        </span>

                        <div>
                            <strong>
                                {getWeatherDescription(weather.weatherCode)}
                            </strong>

                            <p>
                                Feels like {Math.round(weather.feelsLike)}°
                            </p>
                        </div>
                    </div>

                    <div className="weather-details">
                        <div>
                            <Droplets size={18} />
                            <span>Humidity</span>
                            <strong>{weather.humidity}%</strong>
                        </div>

                        <div>
                            <Wind size={18} />
                            <span>Wind</span>
                            <strong>{weather.windSpeed} km/h</strong>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="weather-refresh-button"
                        onClick={() => {
                            if (location) {
                                void loadWeather(location);
                            }
                        }}
                    >
                        <RefreshCw size={15} />
                        Refresh weather
                    </button>
                </div>
            )}

            {!location && !showSearch && (
                <p>Select a city to see its current weather.</p>
            )}
        </section>
    );
}
