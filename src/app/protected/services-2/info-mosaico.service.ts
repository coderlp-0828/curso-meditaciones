import { Injectable, EventEmitter, NgZone } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ReplaySubject, Observable, of, Subject } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';



@Injectable({
  providedIn: 'root'
})
export class InfoMosaicoService {

  private baseUrl: string = environment.baseUrl;
  public expSaved: any;

  private disparadorMosaico$ = new ReplaySubject<any>();
  private disparadorRecarga$ = new ReplaySubject<any>();
  // private _refresh$ = new Subject<void>();

  // @Output() disparador: EventEmitter<any> = new EventEmitter();
  constructor(private http: HttpClient,
              private router:Router,
              private ngZone:NgZone ) { }


/*** FUNCION REFRESCAR ***/

  // get refresh$() {
  //   return this._refresh$;
  // }


/*** GUARDA MOSAICO****/

  mosaicoSelecciondo(mosaico:any){
    this.disparadorMosaico$.next(mosaico);
  }

  /*** CONSIGUE MOSAICO***/
  getMosaico(): Observable<any>{
    return this.disparadorMosaico$.asObservable();
  }

  /****RECIBE VALOR RECARAGA ****/

  // async recargando(valorComp:any){
  //   this.disparadorRecarga$.next(valorComp);
  // }

  /***ENVIANDO VALOR RECARGA***/

  // getActivaRecarga():Observable<any>{
  //   return this.disparadorRecarga$.asObservable();
  // }

  /**** CREAR EXPERIENCIA  ****/

  crearExp(bloque:number, indiceSeminario:number , meditacion:string, fecha:string, tiempo:string, experiencia:string):Observable<any>{
    console.log("indiceSeminario llega al servicio: ", indiceSeminario );
    const token = localStorage.getItem('token') || '';
    console.log("SAVING token en variable (crearExp): ", token);
    if(!token) return of(false);
    const headers = new HttpHeaders()
      .set('x-token', `${token}`);

    const url = `${this.baseUrl}/api/exp/`;
    console.log(url);
    const body = {bloque, indiceSeminario, meditacion, fecha, tiempo, experiencia};
    console.log('imprimiendo objeto body: ',body);
    return this.http.post( url, body,{ headers })
      .pipe(
        tap( (resp:any) => { //le ponemos any para que no se queje

          if( resp){
          // resp.senExp;
            console.log("(info-mosaico) Respuesta: => ", resp);
            console.log('(info-mosaico) estado: => ', resp.estado);
            // console.log('(info-mosaico) token: => ', resp.token);
            // console.log('(info-mosaico) nombre: => ', resp.usuario.nombre);
            // console.log('(info-mosaico) correo: => ', resp.usuario.correo);
            // localStorage.setItem('token', resp.token);
            // localStorage.setItem('nombre', resp.usuario.nombre);
            // localStorage.setItem('correo', resp.usuario.correo);
            // this._usuario = {
            //   name: resp.usuario.nombre!,
            //   uid: resp.usuario.uid!,
            // }
          }
        }),
        map(resp => resp.estado), /** Nos permite mutar la respuesta, lo que sea que yo retorne */
        catchError( err => of(err.msg))
      );
  }

  /*** OBTENER EXPERIENIA ***/

  obtenerExp():Observable<any>{
    const token = localStorage.getItem('token') || '';
    console.log("SAVING token en variable (obtenerExp)", token);
    if(!token) return of(false);
    const headers = new HttpHeaders()
      .set('x-token', `${token}`);
    const url = `${this.baseUrl}/api/exp/`;

    return this.http.get( url,{ headers })
      .pipe(
        tap( (resp:any) => { //le ponemos any para que no se queje

          if(
            resp){
          // resp.senExp;
            console.log("Respuesta", resp);
            // this._refresh$.next();
            // localStorage.setItem('token', resp.token);
            // localStorage.setItem('nombre', resp.usuario.nombre);
            // localStorage.setItem('correo', resp.usuario.correo);
            // this._usuario = {
            //   name: resp.usuario.nombre!,
            //   uid: resp.usuario.uid!,
            // }
          }
        }),
        map(resp => resp.experienciasUsuario), /** Nos permite mutar la respuesta, lo que sea que yo retorne */
        catchError( err => of(err.error.msg))
      );
  }

  /*** ACTUALIZAR EXPERIENCIA ***/

  actualizarExp( body:any,id:string){
    console.log ("****Del lado del servicio****");
    console.log (body);
    const token = localStorage.getItem('token') || '';
    console.log("SAVING token en variable (Actualizar Experiencia)", token);


    if(!token) return of(false);
    const headers = new HttpHeaders()
      .set('x-token', `${token}`);
    const url = `${this.baseUrl}/api/exp/${id}`;

    return this.http.put( url , body, {headers})
      .pipe(
        tap( (resp:any) => { //le ponemos any para que no se queje

          if( resp){
          // resp.senExp;
            console.log("Respuesta", resp);
            // this._refresh$.next();
            // localStorage.setItem('token', resp.token);
            // localStorage.setItem('nombre', resp.usuario.nombre);
            // localStorage.setItem('correo', resp.usuario.correo);
            // this._usuario = {
            //   name: resp.usuario.nombre!,
            //   uid: resp.usuario.uid!,
            // }
          }
        }),
        map(resp => resp.experiance), /** Nos permite mutar la respuesta, lo que sea que yo retorne */
        catchError( err => of(err.error.msg))
      );
  }

  /*** ELIMINAR EXPERIENCIA ***/

  borrarExp( id: string): Observable<any> {
    const token = localStorage.getItem('token') || '';
    console.log("SAVING token en variable (Borrar Experiencia)", token);
    if(!token) return of(false);
    const headers = new HttpHeaders()
      .set('x-token', `${token}`);
    const url = `${this.baseUrl}/api/exp/${id}`;

    return this.http.delete( url , {headers})
      .pipe(
        tap( (resp:any) => { //le ponemos any para que no se queje
          if( resp){
          // resp.senExp;
            console.log("Respuesta", resp);
            // this._refresh$.next();
            // localStorage.setItem('token', resp.token);
            // localStorage.setItem('nombre', resp.usuario.nombre);
            // localStorage.setItem('correo', resp.usuario.correo);
            // this._usuario = {
            //   name: resp.usuario.nombre!,
            //   uid: resp.usuario.uid!,
            // }
          }
        }),
        map(resp => resp), /** Nos permite mutar la respuesta, lo que sea que yo retorne */
        catchError( err => of(err.error.msg))
      );
  }

  stripePayment( body:object ): Observable<any> {

    const url = `${this.baseUrl}/api/payment/create-checkout-session`;
    // const body =  {curso};
    return this.http.post(url,body)
      .pipe(
        tap( (resp:any) => { //le ponemos any para que no se queje

          if( resp ){
          // resp.senExp;
            console.log("Respuesta-stripePayment: ", resp);
            // this._refresh$.next();
            // localStorage.setItem('token', resp.token);
            // localStorage.setItem('nombre', resp.usuario.nombre);
            // localStorage.setItem('correo', resp.usuario.correo);
            // this._usuario = {
            //   name: resp.usuario.nombre!,
            //   uid: resp.usuario.uid!,
            // }
          }
        }),
        map(resp => resp), /** Nos permite mutar la respuesta, lo que sea que yo retorne */
        catchError( err => of(err.error.msg))
      );
  }

  stripePaymentverification( courseSelectected:object, id_session:any ):Observable<any>{
    console.log("curso Seleccionado: ", courseSelectected );
    console.log ("id_ session: ", id_session);
    const token = localStorage.getItem('token') || '';
    console.log("SAVING token en variable (crearExp): ", token);
    if(!token) return of(false);
    const headers = new HttpHeaders()
      .set('x-token', `${token}`);

    const url = `${this.baseUrl}/api/payment/verification-payment`;
    console.log(url);
    const course_Content = localStorage.getItem('Number_Course');
    const body = { courseSelectected, id_session } ;
    console.log( 'Imprimiendo objeto body: ', body );
    return this.http.post( url, body, { headers } )
      .pipe(
        tap( (resp:any) => { //le ponemos any para que no se queje

          if( resp){
          // resp.senExp;
            console.log("(Verificacion de Pago) Respuesta: => ", resp);
            // console.log('() estado: => ', resp.estado);
            // console.log('(info-mosaico) token: => ', resp.token);
            // console.log('(info-mosaico) nombre: => ', resp.usuario.nombre);
            // console.log('(info-mosaico) correo: => ', resp.usuario.correo);
            // localStorage.setItem('token', resp.token);
            // localStorage.setItem('nombre', resp.usuario.nombre);
            // localStorage.setItem('correo', resp.usuario.correo);
            // this._usuario = {
            //   name: resp.usuario.nombre!,
            //   uid: resp.usuario.uid!,
            // }
          }
        }),
        map(resp => resp), /** Nos permite mutar la respuesta, lo que sea que yo retorne */
        catchError( err => of(err.msg))
      );
  }

  verificationCourse():Observable<any>{
    const token = localStorage.getItem('token') || '';
    console.log("SAVING token en variable (Verification): ", token);
    if(!token) return of(false);
    const headers = new HttpHeaders()
    .set('x-token', `${token}`);

    const url = `${this.baseUrl}/api/payment/accesos`;
    console.log(url);
    // const course_Content = localStorage.getItem('number_Course');

    return this.http.get( url, { headers } )
      .pipe(
        tap( (resp:any) => { //le ponemos any para que no se queje

          if( resp){
          // resp.senExp;
            console.log("(Verificacion de Pago) Respuesta: => ", resp);
            // console.log('() estado: => ', resp.estado);
            // console.log('(info-mosaico) token: => ', resp.token);
            // console.log('(info-mosaico) nombre: => ', resp.usuario.nombre);
            // console.log('(info-mosaico) correo: => ', resp.usuario.correo);
            // localStorage.setItem('token', resp.token);
            // localStorage.setItem('nombre', resp.usuario.nombre);
            // localStorage.setItem('correo', resp.usuario.correo);
            // this._usuario = {
            //   name: resp.usuario.nombre!,
            //   uid: resp.usuario.uid!,
            // }
          }
        }),
        map(resp => resp), /** Nos permite mutar la respuesta, lo que sea que yo retorne */
        catchError( err => of(err.msg))
      );
  }

    validarTokenPago(): Observable<boolean>{
      const price = localStorage.getItem('price' || '');
      const token = localStorage.getItem('token') || ''; // si el token no existe podemos retornar un false
      console.log("ValidarTokenPago():--> price",price);
      console.log("ValidarTokenPago():--> token",token);
      // if(price){

        const body = { price };

        if(price === ''){
          console.log("OJO --->  PRICE NO TIENE NADA, AQUI HAY QUE DETENER EL CODIGO");
        }
        const url = `${this.baseUrl}/api/payment/renew`;

        return this.http.post( url, body ,{
          headers:{
            'x-token': token,
          }
        }).pipe(
          tap((resp:any) => {

            console.log("validartokenPago-resp:--> ",resp);
            if(resp.token){
              localStorage.setItem('tokenPay',resp.token);
            }else{
              console.log("No hay token pay:", resp.msg);
            }

          }),
          map( (resp) => {
            if(resp.token){
              return true;
            }else{
              return false;
            }
          }),
          catchError( error => of(false))
        );

      // }else{
      //   console.log("no existe el price || el price esta vacio");

      // }


    }
}

