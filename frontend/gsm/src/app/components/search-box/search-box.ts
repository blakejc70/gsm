import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search-box',
  standalone: false,
  styleUrl: './search-box.scss',
  templateUrl: './search-box.html',
})
export class SearchBox {
  @Output() queryChange = new EventEmitter<string>();

  onInput(event: Event): void {
    this.queryChange.emit((event.target as HTMLInputElement).value);
  }
}
