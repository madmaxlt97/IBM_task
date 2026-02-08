import type { TopCity, City } from "../types/city";

type Props = {
  cities: TopCity[];
  onSelect: (city: City) => void;
};

const TopCities = ({ cities, onSelect }: Props) => {
  if (cities.length === 0) return null;

  return (
    <div className="top-cities">
      <h3>Top Cities</h3>
      <ul className="top-cities__list">
        {cities.map((city) => (
          <li key={city.name}>
            <button
              onClick={() => {
                onSelect(city);
              }}
            >
              {city.name} {/*({city.count})*/}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopCities;
