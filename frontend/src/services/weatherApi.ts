import type { CurrentWeather, WeatherForecast } from "../types/weather";

const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export const getWeatherOfCity = async (
  lat: number,
  lon: number,
): Promise<{ current: CurrentWeather; forecast: WeatherForecast[] }> => {
  const url = `${BASE_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,apparent_temperature&daily=temperature_2m_min,temperature_2m_max&timezone=auto`;

  const res = await fetch(url);
  const data = await res.json();

  return {
    current: {
      temperature: data.current.temperature_2m,
      windSpeed: data.current.wind_speed_10m,
      humidity: data.current.relative_humidity_2m,
      feelsLike: data.current.apparent_temperature,
    },
    forecast: data.daily.time
      .slice(0, 5)
      .map((date: string, index: number) => ({
        date,
        minTemp: data.daily.temperature_2m_min[index],
        maxTemp: data.daily.temperature_2m_max[index],
      })),
  };
};
