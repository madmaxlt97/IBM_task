export interface CurrentWeather {
  temperature: number;
  windSpeed: number;
  humidity: number;
  feelsLike: number;
}

export interface ForecastDay {
  date: string;
  minTemp: number;
  maxTemp: number;
}
