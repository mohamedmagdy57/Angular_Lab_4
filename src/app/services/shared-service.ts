import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  sharedMessage: string = 'Hello from Shared Service!';

  updateMessage(newMsg: string) {
    this.sharedMessage = newMsg;
  }
}
