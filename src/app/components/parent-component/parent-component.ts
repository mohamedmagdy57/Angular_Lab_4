import { Component } from '@angular/core';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-parent-component',
  standalone: false,
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.css'
})
export class ParentComponent {
    username:string = '';

    receivedMessage = '';

    onMessageReceived(message: string) {
    this.receivedMessage = message;
  }


  constructor(public sharedService: SharedService) {}

  updateSharedMessage() {
    this.sharedService.updateMessage('Message updated from Parent Component!');
  }
}
