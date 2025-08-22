import { SpinnerLoadingComponent } from './spinners/spinner-loading/spinner-loading.component';
import { FormsAssessmentComponent } from './forms/forms-assessment/forms-assessment.component';
import { FormsSesionComponent } from './forms/forms-sesion/forms-sesion.component';
import { HeaderComponent } from './forms/forms-course/header/header.component';
import { NavbarComponent } from './forms/forms-course/navbar/navbar.component';
import { FooterComponent } from './forms/forms-course/footer/footer.component'

export const components: any[] = [
    SpinnerLoadingComponent,
    FormsAssessmentComponent,
    FormsSesionComponent,
    HeaderComponent,
    NavbarComponent,
    FooterComponent

];

//export all components.

export * from './spinners/spinner-loading/spinner-loading.component';
export * from './forms/forms-assessment/forms-assessment.component';
export * from './forms/forms-sesion/forms-sesion.component';
export * from './forms/forms-course/header/header.component';
export * from './forms/forms-course/navbar/navbar.component';
export * from './forms/forms-course/footer/footer.component';



