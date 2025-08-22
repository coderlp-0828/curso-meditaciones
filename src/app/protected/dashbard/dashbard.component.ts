import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { InfoMosaicoService } from '../services-2/info-mosaico.service';
import { mosaicoBudismo } from '../data/budismo-vida';
import { mosaicoImpermanencia } from '../data/presente-impermanencia';
import { mosaicoSeminario } from '../data/seminario';


@Component({
  selector: 'app-dashbard',
  templateUrl: './dashbard.component.html',
  styleUrls: ['./dashbard.component.scss']
})
export class DashbardComponent {

  public nameuser = localStorage.getItem('nombre');
  public imguser = localStorage.getItem('img');
  public imguser2 = "../../../assets/images/avatars/perfil.png";
  public Bloque:any;
  public mosaicosCurso:any[] =[];
  public background:string='';

  public showText: boolean = false;
  // public botonLectura:number = 0;





  constructor(private router: Router,
              private authService: AuthService,
              private informacioMosaico: InfoMosaicoService
              ) {

                console.log("VALOR - PRICE-DASH: ",localStorage.getItem('price') );
                let courseSelectedDash = localStorage.getItem('price');
                console.log("courseSelectedDas:",courseSelectedDash)

                switch(courseSelectedDash){
                  case "price_1NgTZUKmx0YJc4D0xfkrbdes":
                      this.mosaicosCurso = mosaicoSeminario;
                      this.background = `background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)) ,url(../../../assets/images/login-dash/beach.jpg);
                      background-size: cover;
                      background-position: center;
                      background-repeat: no-repeat;
                      background-attachment: fixed;
                      width: 100%;
                      max-width: 100%;
                      display: flex;
                      flex-direction: column;
                      flex-wrap: wrap;
                      justify-content: center;
                      align-items: center;
                      animation: fadeInLeft;
                      animation-duration: 2s;
                      `;
                      break;
                    case "price_1NgTcLKmx0YJc4D0ER321BN4":

                      this.mosaicosCurso = mosaicoBudismo;
                      this.background =
                      `background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)) , url(../../../assets/images/login-dash/buddhist-temple.jpg);
                      background-size: cover;
                      background-position: center;
                      background-repeat: no-repeat;
                      background-attachment: fixed;
                      width: 100%;
                      max-width: 100%;
                      display: flex;
                      flex-direction: column;
                      flex-wrap: wrap;
                      justify-content: center;
                      align-items: center;
                      animation: fadeInLeft;
                      animation-duration: 2s;
                      `;
                      break;
                    case "price_1NzCUQKmx0YJc4D0UQedz84N":

                      this.mosaicosCurso = mosaicoImpermanencia;
                      this.background =
                      `background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)) ,url(../../../assets/images/login-dash/avenue.jpg);
                      background-size: cover;
                      background-position: center;
                      background-repeat: no-repeat;
                      background-attachment: fixed;
                      width: 100%;
                      max-width: 100%;
                      display: flex;
                      flex-direction: column;
                      flex-wrap: wrap;
                      justify-content: center;
                      align-items: center;
                      animation: fadeInLeft;
                      animation-duration: 2s;
                      `;
                      break;
                }
              }

  toggleText( boton:number) {
    this.showText = !this.showText;

  }

  get usuario() {
    return this.authService.usuario;
  }

  getIndentificator(elemento:any):void{
    this.Bloque = {
      data: elemento
    }
    this.informacioMosaico.mosaicoSelecciondo(this.Bloque);
    localStorage.setItem('bloque',elemento);
  }
}

