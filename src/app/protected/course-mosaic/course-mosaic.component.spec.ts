import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseMosaicComponent } from './course-mosaic.component';

describe('CourseMosaicComponent', () => {
  let component: CourseMosaicComponent;
  let fixture: ComponentFixture<CourseMosaicComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CourseMosaicComponent]
    });
    fixture = TestBed.createComponent(CourseMosaicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
