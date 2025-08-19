import { Component, inject, input, resource, signal } from '@angular/core';
import { RESTCountry } from '../../interfaces/res-countries.interfaces';
import { Country } from '../../interfaces/country.interface';
import { DecimalPipe, JsonPipe } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { CountryService } from '../../services/country.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'country-list',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './list.component.html',
})
export class ListComponent {
  countries = input.required<Country[]>();

  errorMessage = input<string | null>();
  isLoading = input<boolean>(false);
  isEmpty = input<boolean>(false);
}
