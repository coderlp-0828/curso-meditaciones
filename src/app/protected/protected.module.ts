import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProtectedRoutingModule } from './protected-routing.module';
import { DashbardComponent } from './dashbard/dashbard.component';
import { SesionUserComponent } from './sesion-user/sesion-user.component';
import { ConfiguracionComponent } from './configuracion/configuracion.component';
import { CursosAllComponent } from './cursos-all/cursos-all.component';
import { ContCursoComponent } from './cont-curso/cont-curso.component';
import { SharedModule } from "../shared/shared.module";
import { RecargaDirective } from './directives/recarga.directive';
import { CourseMosaicComponent } from './course-mosaic/course-mosaic.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';


@NgModule({
    declarations: [
        DashbardComponent,
        SesionUserComponent,
        ConfiguracionComponent,
        CursosAllComponent,
        ContCursoComponent,
        RecargaDirective,
        CourseMosaicComponent,
        PaymentSuccessComponent
    ],
    imports: [
        CommonModule,
        ProtectedRoutingModule,
        SharedModule
    ]
})
export class ProtectedModule { }
