import { Component, effect, input, output, signal } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.component.html',
})
export class SearchInputComponent {

  querySearched = output<string>();
  placeholder = input.required<string>();
  inputValue = signal<string>('');
  debounceTime = input(300);

  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();

    const timeout = setTimeout(() => {
      this.querySearched.emit(value);
    }, this.debounceTime());

    onCleanup(() => {
      clearTimeout(timeout);
    })
  });

  handleSearch(value: string) {
    if (value.length > 0) {
      this.querySearched.emit(value);
    } else {
      console.log('no hay nada');
    }
  }
}
