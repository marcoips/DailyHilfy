
export interface UserLocation {
    latitude: number;
    longitude: number;
    city: string;
    country: string;
    admin1?: string;
}

interface GeocodingResult {
    latitude: number;
    longitude: number;
    name: string;
    country: string;
    admin1?: string;
}

interface GeocodingResponse {
    results?: GeocodingResult[];
}

const LOCATION_STORAGE_KEY = "dailyhilfy-location";

export async function searchCities(
    search: string
): Promise<UserLocation[]> {
    const query = search.trim();

    if (query.length < 2) {
        return [];
    }

    const url =
        `https://geocoding-api.open-meteo.com/v1/search` +
        `?name=${encodeURIComponent(query)}` +
        `&count=10&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not search for cities.");
    }

    const data: GeocodingResponse = await response.json();

    return (data.results ?? []).map((result) => ({
        latitude: result.latitude,
        longitude: result.longitude,
        city: result.name,
        country: result.country,
        admin1: result.admin1,
    }));
}

export function saveUserLocation(location: UserLocation): void {
    localStorage.setItem(
        LOCATION_STORAGE_KEY,
        JSON.stringify(location)
    );
}

export function getSavedLocation(): UserLocation | null {
    const saved = localStorage.getItem(LOCATION_STORAGE_KEY);

    if (!saved) {
        return null;
    }

    try {
        return JSON.parse(saved) as UserLocation;
    } catch {
        localStorage.removeItem(LOCATION_STORAGE_KEY);
        return null;
    }
}
