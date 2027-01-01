// weatherService.js - builds Open-Meteo requests and normalizes weather data.
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export const buildLocationSearchUrl = (query) => {
    const url = new URL(GEOCODING_URL);
    url.search = new URLSearchParams({
        name: query.trim(),
        count: "5",
        language: "en",
        format: "json",
    }).toString();
    return url.toString();
};

export const normalizeLocations = (payload) => {
    if (!Array.isArray(payload?.results)) return [];

    return payload.results.map((place) => ({
        id: String(place.id),
        name: place.name,
        admin1: place.admin1 ?? "",
        country: place.country ?? "",
        countryCode: place.country_code ?? "",
        latitude: Number(place.latitude),
        longitude: Number(place.longitude),
        timezone: place.timezone ?? "",
    }));
};

export const buildForecastUrl = (location) => {
    const url = new URL(FORECAST_URL);
    url.search = new URLSearchParams({
        latitude: String(location.latitude),
        longitude: String(location.longitude),
        current: [
            "temperature_2m",
            "apparent_temperature",
            "relative_humidity_2m",
            "precipitation",
            "weather_code",
            "wind_speed_10m",
            "is_day",
        ].join(","),
        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_probability_max",
            "sunrise",
            "sunset",
        ].join(","),
        forecast_days: "5",
        timezone: "auto",
    }).toString();
    return url.toString();
};

export const normalizeForecast = (payload) => {
    const current = payload?.current;
    const daily = payload?.daily;

    if (!current || !Array.isArray(daily?.time)) {
        throw new Error("The weather service returned incomplete forecast data.");
    }

    return {
        current: {
            temperature: current.temperature_2m,
            feelsLike: current.apparent_temperature,
            humidity: current.relative_humidity_2m,
            precipitation: current.precipitation,
            weatherCode: current.weather_code,
            windSpeed: current.wind_speed_10m,
            isDay: current.is_day === 1,
            updatedAt: current.time,
        },
        daily: daily.time.map((date, index) => ({
            date,
            weatherCode: daily.weather_code?.[index] ?? 0,
            high: daily.temperature_2m_max?.[index] ?? null,
            low: daily.temperature_2m_min?.[index] ?? null,
            precipitationChance: daily.precipitation_probability_max?.[index] ?? null,
            sunrise: daily.sunrise?.[index] ?? null,
            sunset: daily.sunset?.[index] ?? null,
        })),
        timezone: payload.timezone ?? "",
        temperatureUnit: payload.current_units?.temperature_2m ?? "°C",
        windUnit: payload.current_units?.wind_speed_10m ?? "km/h",
    };
};

const WEATHER_LABELS = new Map([
    [0, "Clear sky"],
    [1, "Mostly clear"],
    [2, "Partly cloudy"],
    [3, "Overcast"],
    [45, "Fog"],
    [48, "Freezing fog"],
    [51, "Light drizzle"],
    [53, "Drizzle"],
    [55, "Heavy drizzle"],
    [56, "Freezing drizzle"],
    [57, "Heavy freezing drizzle"],
    [61, "Light rain"],
    [63, "Rain"],
    [65, "Heavy rain"],
    [66, "Freezing rain"],
    [67, "Heavy freezing rain"],
    [71, "Light snow"],
    [73, "Snow"],
    [75, "Heavy snow"],
    [77, "Snow grains"],
    [80, "Light showers"],
    [81, "Showers"],
    [82, "Heavy showers"],
    [85, "Snow showers"],
    [86, "Heavy snow showers"],
    [95, "Thunderstorm"],
    [96, "Thunderstorm with hail"],
    [99, "Severe thunderstorm"],
]);

export const getWeatherLabel = (code) => WEATHER_LABELS.get(code) ?? "Conditions unavailable";
