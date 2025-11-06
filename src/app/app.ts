import { Component, signal } from '@angular/core';
import { Home } from './home/home';
import { Footer } from './shared/footer/footer';
import { HeaderContainer } from './header-container/header-container';
import { Aside } from './aside/aside';

@Component({
  selector: 'app-root',
  imports: [Home, Footer, HeaderContainer,Aside],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
