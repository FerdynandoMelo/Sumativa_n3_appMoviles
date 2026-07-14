import { Component, OnInit } from '@angular/core';
import { DBService } from '../../services/db.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  username: string = '';

  constructor(private db: DBService) {}

  ngOnInit() {
    this.username = localStorage.getItem('user') || 'Usuario';
  }
}