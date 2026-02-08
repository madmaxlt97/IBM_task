import "./styles/main.scss";
import { useState, useEffect } from "react";
import type { City, TopCity } from "./types/city";
import type { CurrentWeather, ForecastDay } from "./types/weather";

import CitySelect from "./components/CitySelect";
import TopCities from "./components/TopCities";
import WeatherCurrent from "./components/WeatherCurrent";
import WeatherForecast from "./components/WeatherForecast";

import { getWeatherOfCity } from "./services/weatherApi";

function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(
    null,
  );
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [selectionInfo, setSelectionInfo] = useState<string>("None");

  const [topCities, setTopCities] = useState<TopCity[]>(() => {
    const stored = localStorage.getItem("topCities");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    if (!selectedCity) return;

    const time = new Date().toLocaleString();
    setSelectionInfo(`Selected city: ${selectedCity.name} at ${time}`);

    getWeatherOfCity(selectedCity.lat, selectedCity.lon).then((data) => {
      setCurrentWeather(data.current);
      setForecast(data.forecast);

      setTopCities((prev) => {
        const existing = prev.find((city) => city.name === selectedCity.name);

        let updated: TopCity[];

        if (existing) {
          updated = prev.map((city) =>
            city.name === selectedCity.name
              ? { ...city, count: city.count + 1 }
              : city,
          );
        } else {
          updated = [...prev, { ...selectedCity, count: 1 }];
        }

        localStorage.setItem("topCities", JSON.stringify(updated));
        console.log(
          "Top Cities:",
          updated.map((city) => city.count),
        );
        return updated;
      });
    });
  }, [selectedCity]);

  return (
    <>
      <div className="weather-app">
        <div className="weather-app__container">
          <h1 className="weather-app__name">Weather App</h1>
          <div className="city-select-comp">
            <CitySelect onSelect={setSelectedCity} />
            {selectedCity && <p> {selectedCity.name}</p>}
          </div>
          <div className="current-weather-comp">
            {currentWeather && <WeatherCurrent weather={currentWeather} />}
          </div>
          <div className="forecast-weather-comp">
            {forecast.length > 0 && <WeatherForecast forecast={forecast} />}
          </div>
          <div className="top-cities-comp">
            <TopCities
              cities={[...topCities]
                .sort((a, b) => b.count - a.count)
                .slice(0, 3)}
              onSelect={setSelectedCity}
            />
            <div className="last-selected-city">
              <p>{selectionInfo}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
