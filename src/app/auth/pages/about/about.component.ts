import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {

  constructor() { 
    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    localStorage.removeItem('correo');
    localStorage.removeItem('img');
  }

  ngOnInit(): void {
  }

}
