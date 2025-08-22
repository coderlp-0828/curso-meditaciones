import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription, ReplaySubject } from 'rxjs';
import { Router } from '@angular/router';
import { InfoMosaicoService } from '../services-2/info-mosaico.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormBuilder,FormGroup, Validators } from '@angular/forms';
import { Time } from '@angular/common';
import Swal from 'sweetalert2';
import { __values } from 'tslib';
import{ seminario } from '../data/seminario';
import{ impermanencia } from '../data/presente-impermanencia';
import{ budismoVida } from '../data/budismo-vida';


@Component({
  selector: 'app-cont-curso',
  templateUrl: './cont-curso.component.html',
  styleUrls: ['./cont-curso.component.scss']
})
export class ContCursoComponent implements OnInit, OnDestroy {

  subscription:Subscription;
  susbcription2:Subscription | undefined;

  public active:number;
  public activeMenu:number;

  public activeResourse:boolean;

  public mosaico:any;

  public identificador: any;

  public bloque: any;

  public indiceSeminario: number;

  public indiceExperiencia:any;

  public tituloBloque:string;

  public tituloSeminario:string;

  public nombreExp:string;

  public fechaExp:any;

  public tiempoExp:string;

  public SesionZoom:any;

  public seminarios:any[] =[];

  public Documentos:any[] = [];

  public audiosSeminario:any[] = [];

  public recursosVideos:any [] = [];

  public recursosAudiosVideos: any [] = [];

  public recursosTest:any[] = [];

  public contenidoCurso: any[] = [];

  public FORMEXP:any = {};

  public uidExp:string;

  public listExperience:any[] = [];

  public filterListExp: any[] = [];

  public cargaExpAct:string = "";

  public guardarModal:boolean;
  public actualizacionModal: boolean;
  public recrearModal:boolean;

  public recargarComponente : number = 0;  /*** RECARGAREMOS EL COMPONENTE ***/

  public nameuser = localStorage.getItem('nombre');
  public imguser = localStorage.getItem('img');
  public imguser2 = "../../../assets/images/avatars/perfil.png";


  public formExperiencia:FormGroup = this.fb.group({
    // fecha:['',[Validators.required]],
    // tiempo:['',[Validators.required]],
    experiencia:['',[Validators.required]],
  })
  constructor ( private fb:FormBuilder,
                private informacioMosaico:InfoMosaicoService,
                private router:Router,
                private _sanitizer: DomSanitizer ) {

                  this.subscription = this.informacioMosaico.getMosaico().subscribe( data => {

                      this.mosaico = data.data;
                      console.log("this.mosaico: ---->", this.mosaico);
                  });


                  this.bloque = "";
                  this.tituloBloque = "";
                  this.tituloSeminario = "";
                  this. indiceSeminario = 0;
                  this.indiceExperiencia = 0;
                  this.nombreExp = "";
                  this.fechaExp;
                  this.tiempoExp="";
                  this.uidExp ="";
                  this.active = 0;
                  this.activeMenu= 0;
                  this.activeResourse = false;
                  this.guardarModal = false;
                  this.actualizacionModal = false;
                  this.recrearModal = false;

                  console.log("VALOR DE PRICE: ",localStorage.getItem('price') );
                  let courseSelected = localStorage.getItem('price');
                  console.log("courseSelected:",courseSelected)
                  switch (courseSelected){
                    case "price_1NgTZUKmx0YJc4D0xfkrbdes":
                      this.contenidoCurso =  seminario;
                      break;
                    case "price_1NgTcLKmx0YJc4D0ER321BN4":
                      this.contenidoCurso = budismoVida;
                      break;
                    case "price_1NzCUQKmx0YJc4D0UQedz84N":
                      this.contenidoCurso = impermanencia;
                      break;
                  }



  }

  ngOnInit(): void {

    /*** COMPROBANDO QUE EL VALOR DEL BLOQUE NO VENGA VACIO***/

    if(this.mosaico === undefined){
      this.mosaico = localStorage.getItem('bloque');
    }

    /*** INICIALIZANDO VALORES PARA RECARGA ***/
    this.recargarComponente = 0;
    this.listExperience.length = 0;
    delete this.FORMEXP;
    this.filterListExp.length = 0;

    /*** INICIALIZANDO RECURSOS DEL BLOQUE  Y CARGANDO EL PRIMER SEMINARIO ***/

    this.bloque = this.contenidoCurso[this.mosaico];

    const {identificador,tituloBloque, seminarios } = this.bloque;

    this.identificador = identificador;
    this.tituloBloque = tituloBloque;
    this.seminarios = seminarios;
    const { noSemianrio, enlaceZoomSesion, tituloSeminario, notasSeminario, audioSeminario, recursosVideo, recursosAudioVideo ,recursosTest } = this.seminarios[0];
    this.indiceSeminario = noSemianrio;
    this.SesionZoom = this._sanitizer.bypassSecurityTrustResourceUrl(enlaceZoomSesion); /**LO VOY A USAR  **/
    this.tituloSeminario = tituloSeminario;
    this.Documentos = notasSeminario;
    this.audiosSeminario = audioSeminario;
    this.recursosVideos = recursosVideo;
    this.recursosAudiosVideos = recursosAudioVideo;
    this.recursosTest = recursosTest;

    console.log('ESTE ES EL ENLACE DE LA SESION DE ZOOM: ',this.SesionZoom);

    /***CARGANDO LAS EXPERIENCIAS*/

    this.reloadExperieces();


    /***** SEGUNDO METODO DE REFRESCO *****/
    // this.susbcription2 = this.informacioMosaico.refresh$.subscribe(() =>{
    //     this.reloadExperieces();
    // });

    // this.informacioMosaico.obtenerExp().subscribe(resp => {
    //   if (resp){
    //     console.log("solicitando y CARGANDO experiencias desde el servidor...", resp);
    //     console.log("Longitud del array: ", resp.length);
    //     for (let respExp of resp) {
    //       console.log("Procesando...");
    //       console.log("uid: ", respExp.uid);
    //       this.FORMEXP = {

    //         bloque: respExp.bloque,
    //         indiceSeminario: respExp.indiceSeminario,
    //         meditacion: respExp.meditacion,
    //         fecha: respExp.fecha,
    //         tiempo: respExp.tiempo,
    //         experiencia: respExp.experiencia,
    //         id: respExp.uid
    //       };
    //       this.listExperience.push(this.FORMEXP);//aqui inserto el objeto de FormEXP en el array listExprience.
    //     }

    //     /***FILTRANDO EXPERIENCIAS POR SEMINARIO***/
    //     this.showExperiences();

    //   } else if (resp.length == 0) {
    //     console.log("Este usuario no cuenta con experiencias Creadas o ha surgido otro error");
    //   } else {
    //     Swal.fire('Error', resp, 'error');
    //   }
    // });
  }


  /*** SEMINARIO SELECCIONADO ***/

  seleccionSeminario(i:any,i2:number): void {
    console.log("Seminario seleccionado:");
    console.log("indice: ",i);
    console.log("longitud: ", this.seminarios.length);
    console.log("indice array seleccionado: ", i2);
    console.log("Cantidad de Experiencias: ",this.listExperience);

    /***cargo los elementos de cada seminario **/
    const { noSemianrio, enlaceZoomSesion, tituloSeminario, notasSeminario, audioSeminario, recursosVideo, recursosAudioVideo, recursosTest } = i;
    this.onClick(i2);
    this.indiceSeminario = noSemianrio;
    this.SesionZoom = this._sanitizer.bypassSecurityTrustResourceUrl(enlaceZoomSesion);
    this.tituloSeminario = tituloSeminario;
    this.Documentos = notasSeminario;
    this.audiosSeminario = audioSeminario;
    this.recursosVideos = recursosVideo;
    this.recursosAudiosVideos = recursosAudioVideo;
    this.recursosTest = recursosTest;
    this.filterListExp.length = 0;

    /*** FILTRANDO EXPERIENCIAS POR SEMINARIO***/

    this.showExperiences();

  }

  /*** IDENTIFICADOR  PARA SEMINARIO SELECCIONADO ***/

  limpiaBandera(){
    this.activeResourse = false;
  }

  onClick(index: number) {
    this.active = index;
    this.activeMenu = 0;
    this.activeResourse = false;
  }

  /*** IDENTIFICADOR PARA RECURSOS-MENU ***/

  onClickMenu(index: number) {
    this.activeMenu = index;
    this.activeResourse= true;
  }

  /*** IDENTIFICA BOTON   "CREAR-EXPERIENCIA" ***/

  identifyButton(index:any):void {

    this.formExperiencia.reset(__values); //en duda ==> revisar, aqui estoy limpiando el campo de experiencia del formulario  cada vez que aprietoel boton de crear experiencia !!
    console.log("funcion identify")
    console.log(index);
    // let saveResource = this.nombreRecursos[index];
    this.nombreExp = index.tituloAudio;
    this.fechaExp = new Date().toLocaleDateString();
    this.tiempoExp = index.duracion;
    console.log("fechaExp", this.fechaExp);
    console.log("tiempoExp",this.tiempoExp);
    this.guardarModal= true;
  }

  /*** IDENTIFICA BOTON "MOSTRAR-EXPERIENCIA" ***/

  identifyButtonExp(index:any):void {
    console.log("funcion identifyExp")
    console.log(index);
    // let saveResource = this.nombreRecursos[index];
    this.indiceExperiencia = index;
    // identifyButton(this.indiceExperiencia);
  }

  /*** GUARDA EXPERIENCIA ***/

  saveExperience(){
    console.log("recibiendo datos", this.formExperiencia.value );
    let { experiencia } = this.formExperiencia.value;
    console.log("experiencia: ", experiencia);

    this.FORMEXP = {
      bloque:this.identificador,
      indiceSeminario:this.indiceSeminario,
      meditacion: this.nombreExp,
      fecha: this.fechaExp,
      tiempo:this.tiempoExp,
      experiencia: experiencia
    }

    console.log("indice del seminario en SaveExp: ",this.indiceSeminario);
    console.log("estoy en el bloque en SaveExp: ", this.identificador );

    this.informacioMosaico.crearExp(this.FORMEXP.bloque, this.FORMEXP.indiceSeminario, this.FORMEXP.meditacion, this.FORMEXP.fecha, this.FORMEXP.tiempo, this.FORMEXP.experiencia).subscribe(estado => {
      console.log("Estado en Subscribe:", estado);
      if (estado){

          // this.listExperience.push(this.FORMEXP);
          console.log(" GUARDANDO EXITOSAMENTE ");
          console.log( "array en funcion Guardar: --> ",this.listExperience);
          // console.log("*/*/*/comprobando valor de recarga: ",   this.recargarComponente);
          // this.actualizarComponenente();
          // this.listExperience.length = 0;
          // delete this.FORMEXP;
          // this.showExperiences();
          this.depurarBandSave();/**AQUI DEPURO BANDERA */
          this.ngOnInit();
        } else {
          Swal.fire('Error', estado, 'error');
          this.depurarBandSave();/**AQUI DEPURO BANDERA */

        }
    })


    //
    // this.ServMeditacion.addExperience(this.FORMEXP);

    /***   ¿¿AQUI DEBERIA REFRESCAR?? ****/
    // this.actualizarComponenente(); /*** Actualizando componente***/
  }


  /*** RECARGAR EXPERIENCIAS  ***/
  reloadExperieces(){
    this.informacioMosaico.obtenerExp().subscribe(resp => {
      if (resp){
        console.log("solicitando y CARGANDO experiencias desde el servidor...", resp);
        console.log("Longitud del array: ", resp.length);
        for (let respExp of resp) {
          console.log("Procesando...");
          console.log("uid: ", respExp.uid);
          this.FORMEXP = {

            bloque: respExp.bloque,
            indiceSeminario: respExp.indiceSeminario,
            meditacion: respExp.meditacion,
            fecha: respExp.fecha,
            tiempo: respExp.tiempo,
            experiencia: respExp.experiencia,
            id: respExp.uid
          };
          this.listExperience.push(this.FORMEXP);//aqui inserto el objeto de FormEXP en el array listExprience.
        }

        /***FILTRANDO EXPERIENCIAS POR SEMINARIO***/
        this.showExperiences();

      } else if (resp.length == 0) {
        console.log("Este usuario no cuenta con experiencias Creadas o ha surgido otro error");
      } else {
        Swal.fire('Error', resp, 'error');
      }
    });
  }


  /*** MOSTRAR EXPERIENCIA ***/
  showExperiences(){
    console.log("showExperiences() => Indice del seminario: ",this.indiceSeminario);
    console.log("showExperiences() => Estoy en el bloque: ", this.identificador );
    console.log("Valor de Experiencia dentro de showExperiences: ", this.listExperience.length);
    if (this.listExperience.length !== 0) {
      console.log("Existen Experiencias");
      for (let experience of this.listExperience) {
        console.log("iterando...");
        // console.log('bucle for - expereince', experience);
        // console.log("bucle for - this.indiceSemianario= ", this.indiceSeminario);
        // console.log("bucle for - experience.indiceSminario = ", experience.indiceSeminario);
        // console.log("primera condicion:", this.indiceSeminario === experience.indiceSeminario);
        // console.log("segunda condicion: ", this.identificador === experience.bloque);
        if (this.indiceSeminario === experience.indiceSeminario && this.identificador === experience.bloque) {
          this.filterListExp.push(experience);
        } else {
          console.log("showExperiencia ELSE...");
          console.log("No corresponde al seminario o no hay experiencias en este seminario");
        }

      }
    } else {
      console.log("error: no se cargaron Experiencias o aun no existen");
    }
  }

  /*** ACTUALIZA EXPERIENCIA - FORMULARIO***/

  ActualizaExp(){

    this.actualizacionModal = true;
    console.log("****FUNCION ACTUALIZAR***" );
    console.log(this.indiceExperiencia);

    this.nombreExp = this.indiceExperiencia.meditacion;
    this.fechaExp = new Date().toLocaleDateString();
    this.tiempoExp = this.indiceExperiencia.tiempo;
    // this.formExperiencia = this.indiceExperiencia.experiencia;
    // console.log("contenido***", this.formExperiencia);
    this.formExperiencia.patchValue({experiencia:this.indiceExperiencia.experiencia});//({experiencia:this.indiceExperiencia.experiencia});
    this.uidExp = this.indiceExperiencia.id;
    console.log("Indice de la experiencia: ", this.indiceExperiencia.id );

  }

  /*** GUARDA EXPERIENCIA ACTUALIZADA ***/

  saveExpUpdate(){

    let banderaError = false;

    console.log("****GUARDA FUNCION ACTUALIZADA***");
    console.log("recibiendo datos", this.formExperiencia.value );
    let { experiencia } = this.formExperiencia.value;
    console.log("experiencia: ", experiencia);

    let actualizacion = {
      bloque:this.identificador,
      indiceSeminario:this.indiceSeminario,
      meditacion: this.nombreExp,
      fecha: this.fechaExp,
      tiempo:this.tiempoExp,
      experiencia: experiencia,
      uid:this.uidExp
    }

    this.informacioMosaico.actualizarExp(actualizacion, this.uidExp).subscribe(resultado =>{//this.FORMEXP.bloque,this.FORMEXP.indiceSeminario,this.FORMEXP.meditacion, this.FORMEXP.fecha,this.FORMEXP.tiempo,this.FORMEXP.experiencia
      if( resultado){
        console.log("****ACTUALIZADO CON EXITO****");
        console.log(resultado);
        // console.log("*/*/*/comprobando vaLor de recarga: */*/*/",   this.recargarComponente);
        // this.listExperience.push(this.FORMEXP);
        // this.showExperiences();
      }else{
        Swal.fire('Error', resultado ,'error');
        banderaError = true;
      }
    });

    this.depurarBandSave();
    // await this.actualizarComponenente(); /*** Actualizando componente***/


  }
  /***REHACER-EXPERIENCIA***/

  crearExpAgain(){
    console.log("*****REALIZA NUEVAMENTE UNA EXPERIENCIA*****");
  }

  /****ELIMINA EXPERIENCIA *****/
  eliminaExp(id:string){
    console.log("identificor: ", id);
    this.informacioMosaico.borrarExp(id).subscribe(estado =>{
      if( estado){
        console.log(estado);

        // console.log("*/*/*/comprobando valor de recarga: */*/*/ ",   this.recargarComponente);
        // this.actualizarComponenente(); Adentro del subscribe no  funciona
        // this.showExperiences();
        // this.listExperience.push(this.FORMEXP);

      }else{
        Swal.fire('Error', estado,'error');
      }
    })

    this.depurarBandSave();
    // this.actualizarComponenente(); /*** Actualizando componente***/
  }

  depurarBandSave(){
    console.log("depurando banderas");
    this.guardarModal=false;
    this.actualizacionModal=false;
    this.recrearModal=false;
  }

  // actualizarComponenente(){
  //   this.recargarComponente = this.recargarComponente ? 0 : 1;
  //   this.informacioMosaico.recargando(this.recargarComponente);
  // }

  cambiarVideo(video:any){
    this.SesionZoom = this._sanitizer.bypassSecurityTrustResourceUrl(video);
  }



  /***DESTRUYE INFORMACION DE VARIABLES**/
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.susbcription2?.unsubscribe();
    this.listExperience.length = 0;
    delete this.FORMEXP;
  }



}
