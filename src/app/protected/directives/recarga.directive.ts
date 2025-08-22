import { Directive, TemplateRef, ViewContainerRef, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appRecarga]'
})
export class RecargaDirective implements OnChanges {
  
  @Input() appRecarga !: number;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainerRef: ViewContainerRef
    ) { 
      this.viewContainerRef.createEmbeddedView(templateRef);

      //para no afectar el flujo de algun proceso , inmediatamente cuando se llema algun constructor
    }
    ngOnChanges(changes: SimpleChanges): void {
      //Called before any other lifecycle hook. Use it to inject dependencies, but avoid any serious work here.
      //Add '${implements OnChanges}' to the class.
      this.viewContainerRef.clear(); // aqui va a limpiar el componente 
      this.viewContainerRef.createEmbeddedView(this.templateRef); // y aqui lo va a volver a crear
    }
}
