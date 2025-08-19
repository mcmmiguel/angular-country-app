import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { ListComponent } from "../../components/list/list.component";
import { catchError, firstValueFrom, of, tap } from 'rxjs';
import { CountryService } from '../../services/country.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-country-page',
  imports: [SearchInputComponent, ListComponent],
  templateUrl: './by-country-page.component.html',
})
export class ByCountryPageComponent {

  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
  query = linkedSignal<string>(() => this.queryParam);

  errorMessage = signal<string | null>(null);

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);
      this.router.navigate(['/country/by-country'], {
        queryParams: {
          query: params.query,
        }
      });
      return this.countryService.searchByCountry(params.query).pipe(
              catchError(error => {
                this.errorMessage.set(error.message || 'Sin resultados.');
                return of([]);
              }),
              tap(() => this.errorMessage.set(null))
            );;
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
}
