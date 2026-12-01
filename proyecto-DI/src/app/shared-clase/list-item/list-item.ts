import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list-item',
  styleUrl: './list-item.css',
  templateUrl: './list-item.html',
})
export class ListItem {
  width = input<string>('100%');
  height = input<string>('100%');

  showImage = input<boolean>(false);
  imageUrl = input<string>('');

  title = input<string>('List item title');
  subtitle = input<string>('List item subtitle');
  moreInfo= input<string>('');

 itemClicked = output<Event>();

  onItemClicked(event: Event): void {
    console.log('List item clicked!', event);
    this.itemClicked.emit(event);
  }

  

}
