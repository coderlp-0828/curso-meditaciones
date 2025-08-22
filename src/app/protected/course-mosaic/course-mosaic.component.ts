import { Component,  OnInit } from '@angular/core';
import { InfoMosaicoService } from '../services-2/info-mosaico.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-course-mosaic',
  templateUrl: './course-mosaic.component.html',
  styleUrls: ['./course-mosaic.component.scss']
})
export class CourseMosaicComponent implements  OnInit{

  public cursos = [
    {
      name: "Seminario Mindfulness",
      price: "price_1NgTZUKmx0YJc4D0xfkrbdes",
      etiquetaB: "Realiza Pago",
      colorB: "btn btn-dark",
      iconoB: "fa-regular fa-credit-card",
      img:"../../../assets/images/login-dash/cursos/tree-500.jpg",
      descripcion:`Aprender a impartir mindfulness no solo te permite mejorar tu propia vida, sino que también te capacita para ayudar a otros a reducir el estrés, mejorar su salud mental y encontrar la calma en medio del caos moderno.`,
      access: false
    },
    {
      name: "Budismo para la vida",
      price: "price_1NgTcLKmx0YJc4D0ER321BN4",
      etiquetaB: "Realiza Pago",
      colorB: "btn btn-dark",
      iconoB: "fa-regular fa-credit-card",
      img:"../../../assets/images/login-dash/cursos/imagenRelleno.jpg",
      descripcion:`Aprender sobre los principios budistas no solo nos brinda herramientas para lidiar con los desafíos cotidianos, sino que también nos invita a reflexionar sobre cuestiones fundamentales de la existencia.`,
      access: false
    },
    {
      name: "Vivir el presente - Impermanencia",
      price: "price_1NzCUQKmx0YJc4D0UQedz84N",
      etiquetaB: "Realiza Pago",
      colorB: "btn btn-dark",
      iconoB: "fa-regular fa-credit-card",
      img:"../../../assets/images/login-dash/cursos/lotus-500.jpg",
      descripcion:`En un mundo marcado por la prisa y las preocupaciones constantes por el futuro o el pasado, pasamos por alto el regalo más valioso que tenemos: el presente. Vivir el presente es esencial para experimentar la plenitud...`,

      access: false
    }
  ];


  public activeButton:object;
  public stripeUrl:string;

  public validador:Array<string>;
  // public colorBoton:string;
  // public iconoBoton:string;

  // private elementoBarrido:Array <any>;
  // public acceso:boolean;
  constructor(private informacioMosaico:InfoMosaicoService,
              private router:Router,){
    this.activeButton = {} ;
    this.stripeUrl ="";
    this.validador=[];
    // this.elementoBarrido = [];
    // this.etiquetaboton = "Realiza Pago";
    // this.colorBoton = "btn btn-dark";
    // this.iconoBoton = "fa-regular fa-credit-card";
    // this.acceso = false;

  }

  ngOnInit(): void {

    console.log("*** INICIANDO EL NGONINIT ***");

    this.verifyAccessCourse();

    console.log("FINALIZANDO EL NGONINIT");

    // console.log("-----> validando valor de 'acceso':", this.acceso);

  }

  paymentButton( identificador:number ){

      // this.etiquetaboton = "Realiza Pago";
      // this.colorBoton = "btn btn-dark";
      // this.iconoBoton = "fa-regular fa-credit-card";
      this.activeButton = this.cursos[identificador];
      localStorage.setItem('id_Course',identificador.toString());
      console.log(this.activeButton);
      this.informacioMosaico.stripePayment(this.activeButton).subscribe(resp => {
        if(resp){
          console.log("Del lado del componente:", resp);
          this.stripeUrl = resp.url;
          localStorage.setItem('Number_Course',resp.id);
          localStorage.setItem('price',resp.price);
          window.location.href = this.stripeUrl;

          // this.router.navigateByUrl(this.stripeUrl);
        }else{
          console.log("Error ALGO SUCEDIO 'paymentButton'");
        }
      })

  }

  verifyAccessCourse(){
    console.log("verificando cursos");
    this.informacioMosaico.verificationCourse().subscribe(resp =>{
      if(resp){
        console.log("devolviendo acceso a los cursos para el usuario", resp);
        console.log( "devolviendo 'cursosPagados'", resp.cursosPagados );
        console.log("longitud de cursos", this.cursos.length);
        if(resp.cursosPagados){
          const cursosRegistrados = resp.cursosPagados;
          for( let curso of  cursosRegistrados){
            console.log( "Elemento:  cursoRegistrado --->", curso);
            for(let elemento of this.cursos){
              console.log( "Elemento:  elementoCurso --->", elemento );
              if(curso){
                if(curso === elemento.price){
                  elemento.access = true;
                  elemento.etiquetaB ="Acceder";
                  elemento.colorB="btn btn-success";
                  elemento.iconoB ="fa-solid fa-arrow-right";
                  console.log("ELEMENTO MODIFICADO: --->", elemento);
                  this.validador.push(curso);
                }
              }else{
                console.log("*** no se encontro el producto (UNDEFINED) o elemento no es igual  al producto****");
              }
            }
          }
          console.log( "Elemento(terminado  el 'for'):  cursos --->", this.cursos);
          // for( let elemento of barrido ){
          //   for(let productos of this.cursos ){
          //     if( elemento === productos.price){
          //       console.log("*** Elemento y producto encontrado ***")
          //       this.elementoBarrido.push({elemento, estado:'active'});
          //       productos.access = true;
          //       productos.etiquetaB ="Acceder";
          //       productos.colorB="btn btn-success";
          //       productos.iconoB ="fa-regular fa-face-smile";
          //     }else{
          //       console.log("*** no se encontro el producto o elemento no es igual  al producto****");

          //     }
          //   }
          // }
          // console.log(" **** Elemento Barrido ****: ", this.elementoBarrido);
          // console.log( "Elemento:  cursos --->", this.cursos[i] );
        }else{
          console.log("**** Error en la validacion de accesos ****");
        }

      }else{
        console.log(" **** Error en el envio de respuesta para 'verifyAccessCourse': **** ");
      }
    })
  }

  cambiaboton(valor:number){
    console.log ("verificando datos 'cambia boton' ");
    console.log ("Boton seleccionado: --> ", this.cursos[valor] );
    for(  let elementoValido of this.validador){
      if( elementoValido === this.cursos[valor].price){
        localStorage.setItem('price', elementoValido);
      }else{
        console.log( "Elemento no valido || Elementos no coinciden || problemas para almacenar el price" );
      }
      this.router.navigateByUrl('/dashboard/course-blocks');
    }

  }

}
