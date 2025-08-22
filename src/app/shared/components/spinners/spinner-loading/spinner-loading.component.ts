import { Component } from '@angular/core';
import { SpinnerService } from '../../../services/spinner.service';

@Component({
  selector: 'app-spinner-loading',
  template: `
  <div class="overlay" *ngIf ="isLoading$ | async">
    <div class="lds-ripple"><div></div><div></div></div>
  </div>`,
  styleUrls: ['./spinner-loading.component.scss']

})
export class SpinnerLoadingComponent {

  isLoading$ = this.spinnerSvc.isLoading$;
  constructor( private spinnerSvc:SpinnerService) { }

}
