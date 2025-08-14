import { Component, input } from '@angular/core';
import { RESTCountry } from '../../interfaces/res-countries.interfaces';
import { Country } from '../../interfaces/country.interface';

@Component({
  selector: 'country-list',
  imports: [],
  templateUrl: './list.component.html',
})
export class ListComponent {
  countries = input.required<Country[]>();
}
