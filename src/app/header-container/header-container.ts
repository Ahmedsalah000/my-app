import { Component } from '@angular/core';
import { Header } from '../shared/header/header';
import { Nav } from '../shared/nav/nav';

@Component({
  selector: 'app-header-container',
  imports: [Header, Nav],
  templateUrl: './header-container.html',
  styleUrl: './header-container.css',
})
export class HeaderContainer {

}
