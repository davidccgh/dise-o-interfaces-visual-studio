import { Component } from '@angular/core';
import { Button } from '../../shared-clase/button/button';
import { Header } from '../../shared-clase/header/header';

@Component({
  imports: [Button, Header],
  selector: 'app-first-page-component',
  styleUrl: './first-page-component.css',
  templateUrl: './first-page-component.html',
})

export class FirstPageComponent {


  onPressed(event: any):void {
    console.log('Button pressed!');
  }


}
