import { Name } from "./res-countries.interfaces";

export interface Country {
    cca2: string;
    flag: string;
    flagSvg: string;
    name: Name;
    capital: string[];
    population: number;
}