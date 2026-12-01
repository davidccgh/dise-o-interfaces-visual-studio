import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {

  width = input<string>('100%');
  height = input<string>('100%');

  title = input<string>('Card title');
  subtitle = input<string>('Card subtitle');
  moreInfo = input<string>('Card more info');

  cardClicked = output<Event>();

  onCardClicked(event: Event): void {
    console.log('Card clicked!', event);
  }

}
