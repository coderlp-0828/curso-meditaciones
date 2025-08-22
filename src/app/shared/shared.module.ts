import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import * as fromComponents from './components';
import { FormsSesionComponent } from './components/forms/forms-sesion/forms-sesion.component';
import { FormsAssessmentComponent } from './components/forms/forms-assessment/forms-assessment.component';
import { NavbarComponent } from './components/forms/forms-course/navbar/navbar.component';
import { FooterComponent } from './components/forms/forms-course/footer/footer.component';
import { HeaderComponent } from './components/forms/forms-course/header/header.component';
// import { SpinnerLoadingComponent } from './components/spinners/spinner-loading/spinner-loading.component';
//SpinnerLoadingComponent


@NgModule({
  imports: [
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule
  ],
  declarations: [...fromComponents.components, FormsSesionComponent, FormsAssessmentComponent, NavbarComponent, FooterComponent, HeaderComponent ],
  exports: [
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
    ...fromComponents.components
  ]
})

export class SharedModule { }
