import { Component, Inject, OnInit } from '@angular/core';
import { API_URL } from '../../../experiment-providers';

@Component({
  selector: 'use-value-component',
  standalone: true,
  imports: [],
  templateUrl: './use-value-component.html',
  styleUrl: './use-value-component.css',
  providers: [{
    provide: API_URL, useValue: 'https://api.myapp.com'
  }]
})
export class UseValueComponent implements OnInit {
  constructor(@Inject(API_URL) private apiUrl: string) {
  }
  ngOnInit(): void {
    console.log('API URL =>>>', this.apiUrl)
  }
}
