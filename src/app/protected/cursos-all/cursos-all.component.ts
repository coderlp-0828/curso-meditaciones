import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription, ReplaySubject } from 'rxjs';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { InfoMosaicoService } from '../services-2/info-mosaico.service';
@Component({
  selector: 'app-cursos-all',
  templateUrl: './cursos-all.component.html',
  styleUrls: ['./cursos-all.component.scss']
})
export class CursosAllComponent implements OnInit {
  //OnDestroy
  // subscription:Subscription;

  public valor:any;

  constructor(private informacioMosaico:InfoMosaicoService) {

    // this.subscription = this.informacioMosaico.getActivaRecarga().subscribe(data =>{
    //   this.valor = data;
    // });
  }

  ngOnInit(): void {
    // console.log("***valor***");
    // console.log( this. valor);
  }

  // ngOnDestroy(): void {
  //   this.subscription.unsubscribe();
  // }

}
