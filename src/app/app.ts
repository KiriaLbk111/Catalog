import { Component, signal } from '@angular/core';
import { CatalogListComponent } from './features/catalog-list/catalog-list.component';

@Component({
  selector: 'app-root',
  imports: [CatalogListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
