// WeatherIcon.jsx - maps Open-Meteo weather codes to accessible weather icons.
import {
    WiCloud,
    WiCloudy,
    WiDayCloudy,
    WiDayRain,
    WiDaySunny,
    WiFog,
    WiNightClear,
    WiRain,
    WiSleet,
    WiSnow,
    WiThunderstorm,
} from "react-icons/wi";

const WeatherIcon = ({ code, isDay = true, label, className }) => {
    let Icon = WiCloud;

    if (code === 0) Icon = isDay ? WiDaySunny : WiNightClear;
    else if (code === 1 || code === 2) Icon = WiDayCloudy;
    else if (code === 3) Icon = WiCloudy;
    else if (code === 45 || code === 48) Icon = WiFog;
    else if ([51, 53, 55, 56, 57].includes(code)) Icon = WiSleet;
    else if ([61, 63, 65, 80, 81, 82].includes(code)) Icon = isDay ? WiDayRain : WiRain;
    else if ([66, 67].includes(code)) Icon = WiSleet;
    else if ([71, 73, 75, 77, 85, 86].includes(code)) Icon = WiSnow;
    else if ([95, 96, 99].includes(code)) Icon = WiThunderstorm;

    return (
        <span className={className} role="img" aria-label={label}>
            <Icon aria-hidden="true" />
        </span>
    );
};

export default WeatherIcon;
