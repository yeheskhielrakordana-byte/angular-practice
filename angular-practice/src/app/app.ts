import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  // imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  // protected readonly title = signal('angular-practice');
  name = 'yeheskhiel';
  counter = 0;

  tambah() {
    this.counter++;
  }

  kurang() {
    this.counter--;
  }

  reset() {
    this.counter = 0;
  }
}
