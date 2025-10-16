import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-header-component',
  standalone: false,
  templateUrl: './header-component.html',
  styleUrl: './header-component.css'
})
export class HeaderComponent implements OnInit {
  currentUser: string = '';

  constructor(private sharedService: SharedService) {}

  ngOnInit(): void {
    this.sharedService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }
}
