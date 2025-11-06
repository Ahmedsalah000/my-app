import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected title = 'Welcome to the Home Page';
  protected count = 0;

  protected doubleCount() {
    return this.count * 2;
  }

  protected apple='img/apple.jpg'

  protected months=[
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ]

  protected peopleByCountry: any[] = [
    { 'country': 'UK', 'people': [ { "name": "Douglas Pace" }, { "name": "Mcleod Mueller" }, ] },
    { 'country': 'US', 'people': [ { "name": "Day Meyers" }, { "name": "Aguirre Ellis" }, { "name": "Cook Tyson" } ] },
    { 'country': 'MARS', 'people': [ { "name": "Douglas Pace" }, { "name": "Mcleod Mueller" }, ] }
  ];

  protected getCountryColor(country: string): string {
    switch (country) {
      case 'UK':
        return 'text-primary';
      case 'US':
        return 'text-success';
      case 'MARS':
        return 'text-warning';
      default:
        return 'text-dark';
    }
  }
}
