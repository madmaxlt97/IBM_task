export interface City {
  name: string;
  lat: number;
  lon: number;
}

export type TopCity = City & {
  count: number;
};
