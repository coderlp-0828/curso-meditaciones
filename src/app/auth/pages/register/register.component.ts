import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  public formSubmited = false;

  public miFormulario: FormGroup = this.fb.group({

    name:['', Validators.required], //Nombre Usuario
    email:['', [Validators.required,Validators.email] ],//usuario@email.com
    password:['', [Validators.required,Validators.minLength(8)]], //123456
    password2:['',[Validators.required,Validators.minLength(8)]],//123456
   },
  //  {
    // validators : this.passwordsIguales('password','password2')
  //  }
   );

  constructor(private fb: FormBuilder,
              private router: Router,
              private authService:AuthService) {

                localStorage.removeItem('token');
                localStorage.removeItem('nombre');
                localStorage.removeItem('correo');
                localStorage.removeItem('img');
              }

  crearUsuario(){
    this.formSubmited = true;
    if(this.miFormulario.invalid){
      console.log('formulario incorrecto');
      return;
    }
    this.authService.crearUsuario(this.miFormulario.value)
      .subscribe({
              next: (resp) =>
              {
                this.router.navigateByUrl('/dashboard/welcome'); //  /dashboard/welcome
              },
              error: (err) =>
              {
                Swal.fire('Error', err,'error');
              }
            });
  }



  campoNoValido( campo:string ): boolean{
    if(this.miFormulario.get(campo)?.invalid && this.formSubmited){
      return true;
    }else{
      return false;
    }
  }

  contrasenasnoValidas(){
    const pass1 = this.miFormulario.get('password')?.value;
    const pass2 = this.miFormulario.get('password2')?.value;

    if( (pass1 !== pass2) && this.formSubmited ){
      return true;
    }else{
      return false;
    }
  }

  passwordsIguales(pass1Name:string, pass2Name:string ){
    return( formGroup: FormGroup) => {
      const pass1Control = formGroup.get(pass1Name);
      const pass2Control = formGroup.get(pass2Name);
      if(pass1Control?.value === pass2Control?.value){
        pass2Control?.setErrors(null);
      }else{
        pass2Control?.setErrors({noEsIgual:true});
      }
    }
  }
}
