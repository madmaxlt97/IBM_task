import type { CurrentWeather } from "../types/weather";
import citySelect from "./CitySelect";

type Props = {
  weather?: CurrentWeather;
};

const WeatherCurrent = ({ weather }: Props) => {
  return (
    <div className="current-weather">
      <h2>Current weather</h2>

      <p>Temperature: {weather?.temperature}°C</p>
      <p>Wind Speed: {weather?.windSpeed} km/h</p>
      <p>Humidity: {weather?.humidity}%</p>
      <p>Feels Like: {weather?.feelsLike}°C</p>
    </div>
  );
};

export default WeatherCurrent;
