import { Component } from '@angular/core';
import { Button } from '../../shared-clase/button/button';
import { Header } from '../../shared-clase/header/header';
import { TextInput } from '../../shared-clase/text-input/text-input';
import { SelectInput } from '../../shared-clase/select-input/select-input';
import { Searchbar } from '../../shared-clase/searchbar/searchbar';
import { SidebarNavbar } from '../../shared-clase/sidebar-navbar/sidebar-navbar';
import { ListItem } from '../../shared-clase/list-item/list-item';
import { Card } from '../../shared-clase/card/card';

@Component({
  imports: [Button, Header, TextInput, SelectInput, Searchbar, SidebarNavbar, ListItem, Card],
  selector: 'app-first-page-component',
  styleUrl: './first-page-component.css',
  templateUrl: './first-page-component.html',
})

export class FirstPageComponent {


  selectedCountry: string = 'Argentina';

  countries = [
    { value: 'es', label: 'España' },
    { value: 'mx', label: 'México' },
    { value: 'ar', label: 'Argentina' },
  ];

  onPressed(event: any):void {
    console.log('Button pressed!');
  }

  onValueChange(text: string): void {
    console.log(text);
  }

  onOptionSelected(optionSelected: string): void {
    this.selectedCountry = optionSelected;
    console.log('Valor leido por padre: ', this.selectedCountry);
  }

  onSearchChange(searchText: string): void {
    console.log("Search text leido por el padre: ", searchText);
  }

  onActionClick(): void{
    console.log("Se captura el click del botón cerrar sesion en el componente padre");
  }

  onItemClicked(event: Event): void {
    console.log('Se captura el click del item en el componente padre', event.target);
  }

  onCardClicked(event: Event): void {
    console.log('Se captura el click del card en el componente padre', event.target);
  }

  
}
