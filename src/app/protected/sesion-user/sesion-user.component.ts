import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/services/auth.service';

@Component({
  selector: 'app-sesion-user',
  templateUrl: './sesion-user.component.html',
  styleUrls: ['./sesion-user.component.scss']
})
export class SesionUserComponent implements OnInit {

  public nameuser = localStorage.getItem('nombre');
  public imguser = localStorage.getItem('img');
  public email = localStorage.getItem('correo')
  public imguser2 = "../../../assets/images/avatars/perfil.png";

  constructor(private router: Router,
              private authService:AuthService) { }

  ngOnInit(): void {
  }

  logout() {
    this.authService.logout();
  }

}
