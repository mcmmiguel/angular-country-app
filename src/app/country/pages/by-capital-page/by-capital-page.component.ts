import { Component, inject, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { ListComponent } from "../../components/list/list.component";
import { CountryService } from '../../services/country.service';
import { RESTCountry } from '../../interfaces/res-countries.interfaces';
import { firstValueFrom, map, Observable, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { Country } from '../../interfaces/country.interface';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInputComponent, ListComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent {

  countryService = inject(CountryService);

  query = signal<string>("");

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);
      return this.countryService.searchByCapital(params.query);
    },
  });


  // CON RESOURCE TE DEVUELVE UNA PROMESA, USAMOS RX RESOURCE PARA QUE DEVUELVA OBSERVABLES
  // countryResource = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async ({ params }) => {
  //     if (!params.query) return [];

  //     // firstValueFrom convierte un observable en una promesa
  //     return await firstValueFrom(this.countryService.searchByCapital(params.query));
  //   }
  // });
  // isloading = signal(false);
  // isError = signal<string | null>(null);
  // countries = signal<Country[]>([]);

  // onSearch(query: string) {
  //   if (this.isloading()) return;
  //   this.isloading.set(true);
  //   this.isError.set(null);

  //   this.countryService.searchByCapital(query).subscribe({
  //     next: (countries) => {
  //       this.isloading.set(false);
  //       this.countries.set(countries);
  //     },
  //     error: (error) => {
  //       this.isloading.set(false);
  //       this.countries.set([]);
  //       this.isError.set(error);
  //     }
  //   });
  // }
}
