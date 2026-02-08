import { useEffect, useRef, useState } from "react";
import type { City } from "../types/city";
import { cities } from "../data/citiesWeather";

type Props = {
  onSelect: (city: City) => void;
};

const citySelect = ({ onSelect }: Props) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="city-select" ref={wrapperRef}>
      <input
        className="city-select__input"
        type="text"
        placeholder="Search city..."
        value={query}
        onFocus={() => setIsOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
      />

      {isOpen && filteredCities.length > 0 && (
        <ul className="city-select__dropdown">
          {filteredCities.map((city) => (
            <li key={city.name} className="city-select__item">
              <button
                type="button"
                className="city-select__button"
                onMouseDown={(e) => e.preventDefault}
                onClick={() => {
                  onSelect({ ...city });
                  setQuery(city.name);
                  setIsOpen(false);
                }}
              >
                {city.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default citySelect;
