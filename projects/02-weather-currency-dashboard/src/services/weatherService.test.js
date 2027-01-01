// weatherService.test.js - checks city lookup, forecast mapping, and condition labels.
import assert from "node:assert/strict";
import test from "node:test";
import { buildForecastUrl, buildLocationSearchUrl, getWeatherLabel, normalizeForecast, normalizeLocations } from "./weatherService.js";

test("city search URLs encode the query and request a small result list", () => {
    const url = new URL(buildLocationSearchUrl("New York, US"));
    assert.equal(url.searchParams.get("name"), "New York, US");
    assert.equal(url.searchParams.get("count"), "5");
});

test("location mapping keeps only normalized place fields", () => {
    const locations = normalizeLocations({ results: [{ id: 123, name: "Paris", latitude: 48.8, longitude: 2.3 }] });
    assert.deepEqual(locations[0], {
        id: "123",
        name: "Paris",
        admin1: "",
        country: "",
        countryCode: "",
        latitude: 48.8,
        longitude: 2.3,
        timezone: "",
    });
    assert.deepEqual(normalizeLocations({ results: null }), []);
});

test("forecast URL requests current conditions and five daily forecasts", () => {
    const url = new URL(buildForecastUrl({ latitude: 48.8, longitude: 2.3 }));
    assert.equal(url.searchParams.get("forecast_days"), "5");
    assert.equal(url.searchParams.get("timezone"), "auto");
    assert.match(url.searchParams.get("current"), /temperature_2m/);
    assert.match(url.searchParams.get("daily"), /weather_code/);
});

test("forecast mapping joins daily arrays by index", () => {
    const forecast = normalizeForecast({
        current: { temperature_2m: 17, apparent_temperature: 16, relative_humidity_2m: 58, precipitation: 0, weather_code: 2, wind_speed_10m: 12, is_day: 1, time: "2027-01-01T12:00" },
        current_units: { temperature_2m: "°C", wind_speed_10m: "km/h" },
        daily: { time: ["2027-01-01"], weather_code: [2], temperature_2m_max: [19], temperature_2m_min: [11], precipitation_probability_max: [15], sunrise: ["2027-01-01T08:00"], sunset: ["2027-01-01T16:00"] },
    });
    assert.equal(forecast.current.temperature, 17);
    assert.equal(forecast.daily[0].high, 19);
    assert.equal(forecast.daily[0].low, 11);
    assert.equal(forecast.daily[0].sunrise, "2027-01-01T08:00");
    assert.equal(forecast.daily[0].sunset, "2027-01-01T16:00");
    assert.equal(Array.isArray(forecast.daily), true);
});

test("incomplete forecast data is rejected and known codes get readable labels", () => {
    assert.throws(() => normalizeForecast({}), /incomplete forecast/);
    assert.throws(() => normalizeForecast({ current: {}, daily: { time: {} } }), /incomplete forecast/);
    assert.equal(getWeatherLabel(61), "Light rain");
    assert.equal(getWeatherLabel(999), "Conditions unavailable");
});
