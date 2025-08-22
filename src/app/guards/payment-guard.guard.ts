import { Injectable,NgZone } from '@angular/core';
// import { CanActivateFn } from '@angular/router';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, Route, UrlSegment } from '@angular/router';
import { Observable } from 'rxjs';
import { InfoMosaicoService } from '../protected/services-2/info-mosaico.service';
import { tap } from 'rxjs/operators';

declare const google:any;

@Injectable({
  providedIn: 'root'
})


export class paymentGuardGuard {

  public correouser = localStorage.getItem('correo');

  constructor(
                private router: Router,
                private ngZone:NgZone,
                private infoMosaico:InfoMosaicoService) {}

  canLoad(route: Route, segments: UrlSegment[]): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    return  this.infoMosaico.validarTokenPago()
    .pipe(
      tap( estaAutenticado => {
        console.log("estaAutenticado-canLoad",estaAutenticado);
        if( !estaAutenticado){

          this.ngZone.run(() => {
            // google.accounts.id.revoke(this.correouser, () => {
              console.log('consent revoked');
              localStorage.removeItem('token');
              localStorage.removeItem('nombre');
              localStorage.removeItem('correo');
              localStorage.removeItem('img');
              localStorage.removeItem('tokenPay');
            localStorage.removeItem('price');
            // });

            // google.accounts.id.disableAutoSelect();

            this.router.navigateByUrl('/dashboard/welcome');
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
    return  this.infoMosaico.validarTokenPago()
      .pipe(
        tap( estaAutenticado => {
          console.log("estaAutenticado-canActivate",estaAutenticado);
          if( !estaAutenticado){
            // this.router.navigateByUrl('/auth/login');

            localStorage.removeItem('token');
            localStorage.removeItem('nombre');
            localStorage.removeItem('correo');
            localStorage.removeItem('img');
            localStorage.removeItem('tokenPay');
            localStorage.removeItem('price');
            this.ngZone.run(() => {
              // google.accounts.id.revoke(this.correouser, () => {
              //   console.log('consent revoked');
              // });
              // google.accounts.id.disableAutoSelect();
              this.router.navigateByUrl('/dashboard/welcome');
            });
          }
        } )
      );
  }
};
