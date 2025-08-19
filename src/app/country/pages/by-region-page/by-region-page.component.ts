import { Component, inject, linkedSignal, signal } from '@angular/core';
import { ListComponent } from "../../components/list/list.component";
import { Region } from '../../interfaces/region.interface';
import { CountryService } from '../../services/country.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, of, tap } from 'rxjs';
import { ActivatedRoute, Router, RouterLinkActive } from "@angular/router";


function validateQueryParam(queryParam: string): Region {
  const validRegions: Record<string, Region> = {
    'africa': 'Africa',
    'americas': 'Americas',
    'asia': 'Asia',
    'europe': 'Europe',
    'oceania': 'Oceania',
    'antarctic': 'Antarctic',
  };

  return validRegions[queryParam.toLowerCase()] ?? 'Americas';
}

@Component({
  selector: 'app-by-region-page',
  imports: [ListComponent],
  templateUrl: './by-region-page.component.html',
})
export class ByRegionPageComponent {
  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  //COMENTADO MI SOLUCIÓN
  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  route = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('region') ?? '';
  selectedRegion = linkedSignal<Region>(() => validateQueryParam(this.queryParam));

  // regionRoute = inject(ActivatedRoute);
  // query = signal('');
  errorMessage = signal<string | null>(null);

  countryResource = rxResource({
    params: () => ({ query: this.selectedRegion() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);
      this.route.navigate([], {
        relativeTo: this.activatedRoute,
        queryParams: { region: params.query },
        queryParamsHandling: 'merge',
      });
      return this.countryService.searchByRegion(params.query).pipe(
              catchError(error => {
                this.errorMessage.set(error.message || 'Sin resultados.');
                return of([]);
              }),
              tap(() => this.errorMessage.set(null))
            );;
    },
  });

}
