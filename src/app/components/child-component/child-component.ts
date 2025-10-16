import { Component, Input, Output, EventEmitter } from '@angular/core';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-child-component',
  standalone: false,
  templateUrl: './child-component.html',
  styleUrl: './child-component.css'
})
export class ChildComponent {
    @Input() recievedusername:string = '';

    message = '';
  
    @Output() messageEvent = new EventEmitter<string>();

    sendMessage() {
    this.messageEvent.emit(this.message);
  }


  constructor(public sharedService: SharedService) {}

  updateMessageFromChild() {
    this.sharedService.updateMessage('Message updated from Child Component!');
  }
}
