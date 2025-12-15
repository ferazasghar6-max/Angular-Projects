import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LandingpageComponent } from './landingpage/landingpage.components';
import { OurMenu } from './our-menu/our-menu';
import { HowToOrder } from './how-to-order/how-to-order';

@Component({
  selector: 'app-main-content',
  imports: [CommonModule, LandingpageComponent, OurMenu, HowToOrder],
  templateUrl: './main-content.html',
  styleUrl: './main-content.scss',
})
export class MainContent {

}
