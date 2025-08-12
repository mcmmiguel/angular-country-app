import { Component, input, output } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.component.html',
})
export class SearchInputComponent {

  querySearched = output<string>();
  placeholder = input.required<string>();

  handleSearch(value: string) {
    if (value.length > 0) {
      this.querySearched.emit(value);
    } else {
      console.log('no hay nada');
    }
  }
}
