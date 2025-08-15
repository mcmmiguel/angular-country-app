import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/res-countries.interfaces';
import { CountryMapper } from '../mappers/country.mapper';
import { catchError, delay, map, Observable, of, throwError } from 'rxjs';
import { Country } from '../interfaces/country.interface';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({ providedIn: 'root' })
export class CountryService {
    constructor() { }

    private http = inject(HttpClient);

    searchByCapital(query: string): Observable<Country[]> {
        query = query.toLowerCase();

        return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`).pipe(
            map(countries => CountryMapper.mapRESTCountryArrayToCountryArray(countries)),
            catchError(error => {
                console.log('Error fetching: ', error);

                return throwError(() => new Error(`No se pudo obtener un capital con ${query}.`))
            })
        );
    }

    searchByCountry(query: string): Observable<Country[]> {
        query = query.toLowerCase();

        return this.http.get<RESTCountry[]>(`${API_URL}/name/${query}`).pipe(
            map(countries => CountryMapper.mapRESTCountryArrayToCountryArray(countries)),
            // delay(3000),
            catchError(error => {
                console.log('Error fetching: ', error);

                return throwError(() => new Error(`No se pudo obtener un país con ${query}.`))
            })
        );
    }

    searchCountryByAlphaCode(code: string) {
        return this.http.get<RESTCountry[]>(`${API_URL}/alpha/${code}`).pipe(
            map(resp => CountryMapper.mapRESTCountryArrayToCountryArray(resp)),
            map(countries => countries.at(0)),
            // delay(3000),
            catchError(error => {
                console.log('Error fetching: ', error);

                return throwError(() => new Error(`No se pudo obtener un país con ${code}.`))
            })
        );
    }

}