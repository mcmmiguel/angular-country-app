import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.component.html',
})
export class SearchInputComponent {

  placeholder = input.required<string>();
  initialValue = input<string>('');
  debounceTime = input(400);

  querySearched = output<string>();
  inputValue = linkedSignal<string>(() => this.initialValue());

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
