import type { ForecastDay } from "../types/weather";

type Props = {
  forecast: ForecastDay[];
};

const WeatherForecast = ({ forecast }: Props) => {
  return (
    <div className="weather-forecast">
      <h2 className="weather-forecast__name">5 day forecast</h2>
      <div className="weather-forecast__list">
        {forecast.map((day) => (
          <div className="weather-forecast__date-forecast" key={day.date}>
            <h4>{day.date}</h4>
            <p>
              Temp: {day.maxTemp}°C (Day) / {day.minTemp}°C (Night)
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherForecast;
