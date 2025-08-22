import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormsSesionComponent } from './forms-sesion.component';

describe('FormsSesionComponent', () => {
  let component: FormsSesionComponent;
  let fixture: ComponentFixture<FormsSesionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormsSesionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormsSesionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
