import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../guards/auth.guard';
import { paymentGuardGuard } from '../guards/payment-guard.guard';
import { DashbardComponent } from './dashbard/dashbard.component';
import {SesionUserComponent} from './sesion-user/sesion-user.component';
import { ConfiguracionComponent} from './configuracion/configuracion.component';
import { ContCursoComponent } from './cont-curso/cont-curso.component';
import { CursosAllComponent } from './cursos-all/cursos-all.component';
import { CourseMosaicComponent } from './course-mosaic/course-mosaic.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';



const routes: Routes = [
  {
    path: '',
    component: CursosAllComponent,
    canActivate:[AuthGuard],
    canLoad:[AuthGuard],
    children:[
      {
        path: 'sesion',
        component: SesionUserComponent,
        canActivate:[paymentGuardGuard],
        canLoad:[paymentGuardGuard]},
      {
        path:'configuracion',
        component: ConfiguracionComponent,
        canActivate:[paymentGuardGuard],
        canLoad:[paymentGuardGuard]},
      {
        path:'contenido-c',
        component: ContCursoComponent,
        canActivate:[paymentGuardGuard],
        canLoad:[paymentGuardGuard]
      },

      {
        path:'course-blocks',
        component: DashbardComponent,
        canActivate:[paymentGuardGuard],
        canLoad:[paymentGuardGuard]
      },

      {path:'welcome', component:CourseMosaicComponent},
      {path:'payment-success', component:PaymentSuccessComponent},
      {path:'**', redirectTo:'course-blocks'}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProtectedRoutingModule { }
