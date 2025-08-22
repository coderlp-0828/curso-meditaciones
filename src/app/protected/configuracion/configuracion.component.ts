import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.component.html',
  styleUrls: ['./configuracion.component.scss']
})
export class ConfiguracionComponent implements OnInit {
  public nameuser = localStorage.getItem('nombre');
  public imguser = localStorage.getItem('img'); 
  public imguser2 = "../../../assets/images/avatars/perfil.png";
  constructor() { }

  ngOnInit(): void {
  }

}
