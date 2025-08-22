import { Component, AfterViewChecked, AfterViewInit, ViewChild, ElementRef, NgZone, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';

declare const google:any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, AfterViewInit {

  @ViewChild('googleBtn')

  googleBtn!: ElementRef;

  public formSubmited = false;
  public correouser = localStorage.getItem('correo');

  public loginForm: FormGroup;

  constructor(private fb: FormBuilder,
              private router: Router,
              private authService: AuthService,
              private ngZone:NgZone) {
                this.authService.logout();
                this.loginForm = this.fb.group({
                  email:[ localStorage.getItem('email') || '' , [Validators.required, Validators.email]],//test21@test.com
                  password:['', [Validators.required, Validators.minLength(8)]], //1234567
                  remember:[false]
                });

            }

  ngOnInit(): void {
    this.authService.logout();
    // throw new Error('Method not implemented.');
  }


  ngAfterViewInit(): void {

    this.startGoogle();
  }

  async startGoogle() {
    // google.accounts.id.initialize({
    //   client_id:'545476180729-bak9mi010j5ktio0974s9uqbhb1si7op.apps.googleusercontent.com',
    //   callback: (response: any) => this.handleCredentialResponse(response) // esto  no ayuda a referenciar el metodo que necesito.
    // });
    await this.authService.googleInit();

    await google.accounts.id.renderButton(

      this.googleBtn.nativeElement,
      {theme: "outline",size:"large"}
    );
  }

  // handleCredentialResponse(response: any) {

  //     this.authService.loginGoogle(response.credential)
  //       .subscribe(resp => {
  //         // console.log({login:resp});
  //         this.ngZone.run(()=>{
  //           this.router.navigate(['/dashboard']);
  //         });
  //     });

  // }

  login(){
    const{email,password} =  this.loginForm.value;
    this.authService.login( email, password).subscribe( estado => {

      if( estado === true ){
        if(this.loginForm.get('remember')?.value){
          localStorage.setItem('email',this.loginForm.get('email')?.value)
        }else{
          localStorage.removeItem('email');
        }
        this.router.navigateByUrl('/dashboard/welcome');
        // /dashboard/course-blocks
        ///dashboard/welcome
      }else{
        Swal.fire('Error', estado,'error');
      }
    });
  }
}

