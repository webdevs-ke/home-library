import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FrontSql } from 'front-sql';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FrontSql],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('home-library');
}
