import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';

// Zum Importieren einfach ein @ und den namen schreiben, wird von alleine gezogen.
// @Component({}) ist ein dekorator und ist TS spezifisch
@Component({
  // Daraus kann ein HTML Tag generiert werden!
  selector: 'app-landingPage',
  // Es wird als Standalone definiert und auf true gesetzt, ist standard seit 2023, aber was ist das genau?
  standalone: true,
  // Um andere Komponenten in unsere Komponente zu importieren // Services? // Was ist CommonModule?
  imports: [CommonModule, Navbar],
  // Platz für unsere Template
  template: `
    <section>
    <div><app-navbar></app-navbar></div>
    <div class="headline">
      <h1 class="fontRaleway">Sakura Ramen</h1>
      <h2  class="fontRaleway">Best Ramen in Town</h2>
    </div>
    </section>
  `,
  // Die landigPage.component.scss muss nicht importiert werden, das macht "styleUrls" schon für uns
  styleUrls: ['./landingPage.component.scss'],
})
export class LandingpageComponent {}
