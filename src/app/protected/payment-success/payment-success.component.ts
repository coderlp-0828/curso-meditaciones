import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { InfoMosaicoService } from '../services-2/info-mosaico.service';

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.scss']
})
export class PaymentSuccessComponent {


  public src ="../../../assets/images/login-dash/meditation-round-svgrepo-com.svg";
  public cursos = [
    {
      name: "Seminario Minfulness",
      price: "price_1NgTZUKmx0YJc4D0xfkrbdes"
    },
    {
      name: "Budismo para la vida",
      price: "price_1NgTcLKmx0YJc4D0ER321BN4"
    },
    {
      name: "Vivir el presente - Impermanencia",
      price: "price_1NzCUQKmx0YJc4D0UQedz84N"
    }
  ];

  constructor(  private informacioMosaico:InfoMosaicoService,
                private router:Router){
              //  const = localStorage.getItem('id');
  }

  pyamentVerification(){
    console.log("Accediendo al contenido del curso !!");
    // window.location.href = ;

    const course_Content = Number(localStorage.getItem('id_Course'));
    const number_price = localStorage.getItem('Number_Course')
    console.log("****--> Numero de curso:", course_Content );
    console.log( "CURSO: ",this.cursos[course_Content] );

    this.informacioMosaico.stripePaymentverification(this.cursos[course_Content], number_price ).subscribe(resp => {
      if(resp){
        console.log( "Verificacion pago del lado del componente: ", resp );

        // console.log("Aqui hay id de producto??:",resp.accesocurso.idProduct);
        // localStorage.setItem('price',resp.accesocurso.idProject);

        this.router.navigateByUrl('dashboard/course-blocks');

      }else{
        console.log("Error ALGO SUCEDIO");
      }
    })
  }

}
