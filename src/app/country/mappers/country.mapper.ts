import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/res-countries.interfaces";

export class CountryMapper {
    static mapRESTCountryToCountry(restCountry: RESTCountry): Country {
        return {
            cca2: restCountry.cca2,
            flag: restCountry.flag,
            flagSvg: restCountry.flags.svg,
            name: restCountry.translations["spa"].common ?? '-',
            capital: restCountry.capital,
            region: restCountry.region,
            subRegion: restCountry.subregion,
            population: restCountry.population,
        }
    }

    static mapRESTCountryArrayToCountryArray(restCountries: RESTCountry[]): Country[] {
        return restCountries.map(this.mapRESTCountryToCountry)
    }
}