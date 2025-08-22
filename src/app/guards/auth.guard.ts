import { Injectable,NgZone } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, Route, UrlSegment } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../auth/services/auth.service';
import { tap } from 'rxjs/operators';

declare const google:any;

@Injectable({
  providedIn: 'root'
})
export class AuthGuard{

  public correouser = localStorage.getItem('correo');

  constructor(  private authService:AuthService,
                private router: Router,
                private ngZone:NgZone) {}
  canLoad(route: Route, segments: UrlSegment[]): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    return  this.authService.validarToken()
    .pipe(
      tap( estaAutenticado => {
        if( !estaAutenticado){

          this.ngZone.run(() => {
            google.accounts.id.revoke(this.correouser, () => {
              console.log('consent revoked');
              localStorage.removeItem('token');
              localStorage.removeItem('nombre');
              localStorage.removeItem('correo');
              localStorage.removeItem('img');
              localStorage.removeItem('tokenPay');
              localStorage.removeItem('price');
            });

            google.accounts.id.disableAutoSelect();

            this.router.navigateByUrl('/auth/login');
          });
        }
      } )
    );
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot) {

      // this.authService.validarToken().subscribe( resp =>{
      //   console.log("validacion del token en el Guard");
      //   console.log(resp);
      // }); // este metodo es para que manda del usuarios/renew

      // console.log('paso por el canActivate del Guard');
    return  this.authService.validarToken()
      .pipe(
        tap( estaAutenticado => {
          if( !estaAutenticado){
            // this.router.navigateByUrl('/auth/login');

            localStorage.removeItem('token');
            localStorage.removeItem('nombre');
            localStorage.removeItem('correo');
            localStorage.removeItem('img');
            localStorage.removeItem('tokenPay');
            localStorage.removeItem('price');

            this.ngZone.run(() => {
              google.accounts.id.revoke(this.correouser, () => {
                console.log('consent revoked');
              });
              google.accounts.id.disableAutoSelect();
              this.router.navigateByUrl('/auth/login');
            });
          }
        } )
      );
  }
}
