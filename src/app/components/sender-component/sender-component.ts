import { Component } from '@angular/core';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-sender-component',
  standalone: false,
  templateUrl: './sender-component.html',
  styleUrl: './sender-component.css'
})
export class SenderComponent {
  message: string = '';

  constructor(private sharedService: SharedService) {}

  sendNotification() {
    if (this.message.trim()) {
      this.sharedService.sendNotification(this.message);
      this.message = '';
    }
  }
}
