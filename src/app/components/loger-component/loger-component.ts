import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-loger-component',
  standalone: false,
  templateUrl: './loger-component.html',
  styleUrl: './loger-component.css'
})
export class LogerComponent implements OnInit {
  logs: string[] = [];

  constructor(private sharedService: SharedService) {}

  ngOnInit(): void {
    this.sharedService.notification$.subscribe(msg => {
      this.logs.push(msg);
    });
  }
}
