import { Injectable, NgZone } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { of, Observable } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthResponse, Usuario, AuthValidate } from '../interfaces/interfaceAuthResponse';
import { RegisterForm } from '../interfaces/register-form';

declare const google:any;
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl: string = environment.baseUrl;
  private _usuario!: Usuario;
  public nombreDash:any;
  public correouser = localStorage.getItem('correo');


  get usuario(){
    return {...this._usuario};
  }

  constructor(  private http: HttpClient,
                private router:Router,
                private ngZone:NgZone) {
                    this.googleInit();
                }

  googleInit(){
    return new Promise<void>(resolve =>{
      google.accounts.id.initialize({
        client_id:'545476180729-bak9mi010j5ktio0974s9uqbhb1si7op.apps.googleusercontent.com',
        callback: (response: any) => this.handleCredentialResponse(response)
      });
      // google.accounts.id.prompt()
      resolve();
    });
  }

  handleCredentialResponse(response: any) {

    this.loginGoogle(response.credential)
      .subscribe(resp => {
        console.log( "Servicio: ----> ",{login:resp});
        this.ngZone.run(()=>{
          this.router.navigate(['/dashboard/welcome']); // ACCESO ---> BOTON GOOGLE   /dashboard/course-blocks
        });
    });

}
  crearUsuario(formData:RegisterForm){

    const { name, email, password } = formData;
    const  nombre = name;
    const  correo = email;
    const  rol:string = "USER_ROLE";
    const  body = { nombre, correo, password, rol };
    const url = `${this.baseUrl}/api/usuarios/`;
    return this.http.post<AuthResponse>(url,body)
            .pipe(
              tap( (resp:any) => {
                localStorage.setItem('token',resp.token);
                localStorage.setItem('nombre', resp.usuario.nombre);
                localStorage.setItem('correo', resp.usuario.correo);
              })
            );
  }


  login(correo:string, password:string ){

    const url = `${this.baseUrl}/api/auth/login`;
    const body = {correo, password}

    return this.http.post<AuthResponse>(url,body)
      .pipe(
        tap( (resp:any) => { //le ponemos any para que no se queje

          if( resp.usuario.estado){
            localStorage.setItem('token', resp.token);
            localStorage.setItem('nombre', resp.usuario.nombre);
            localStorage.setItem('correo', resp.usuario.correo);
            this._usuario = {
              name: resp.usuario.nombre!,
              uid: resp.usuario.uid!,
            }
          }
        }),
        map(resp => resp.usuario.estado), /** Nos permite mutar la respuesta, lo que sea que yo retorne */
        catchError( err => of(err.error.msg))
      );
  }

  loginGoogle( token:string){
    return this.http.post(`${this.baseUrl}/api/auth/google`,{ token })
      .pipe(
        tap( (resp:any) => {
          localStorage.setItem('token',resp.token);
          localStorage.setItem('nombre', resp.usuario.nombre);
          localStorage.setItem('correo', resp.usuario.correo);
          localStorage.setItem('img', resp.usuario.img);
        })
      );
  }

  validarToken(): Observable<boolean>{
    const token = localStorage.getItem('token') || ''; // si el token no existe podemos retornar un false
    const url = `${this.baseUrl}/api/usuarios/renew`;
    return this.http.get( url, {
      headers:{
        'x-token': token
      }
    }).pipe(
      tap((resp:any) => {
        localStorage.setItem('token',resp.token);
      }),
      map( resp => true),
      catchError( error => of(false))
    );
  }

  logout(){

    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    localStorage.removeItem('correo');
    localStorage.removeItem('img');
    localStorage.removeItem('tokenPay');
    localStorage.removeItem('price');
    localStorage.removeItem('Number_Course');
    localStorage.removeItem('number_Course');
    localStorage.removeItem('bloque');
    localStorage.removeItem('id_Course');


    this.ngZone.run(() => {
      google.accounts.id.revoke(this.correouser, () => {
        console.log('consent revoked');
      });

      google.accounts.id.disableAutoSelect();

      this.router.navigateByUrl('/auth/login');
    })
  }
}


