import { Component } from "@angular/core";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  nama = 'Yeheskhiel';
  counter = 0;

  tambah() {
    this.counter++;
  }

  kurang() {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  reset() {
    this.counter = 0;
  }
}