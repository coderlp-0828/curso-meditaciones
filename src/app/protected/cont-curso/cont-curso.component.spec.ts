import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContCursoComponent } from './cont-curso.component';

describe('ContCursoComponent', () => {
  let component: ContCursoComponent;
  let fixture: ComponentFixture<ContCursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContCursoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContCursoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
