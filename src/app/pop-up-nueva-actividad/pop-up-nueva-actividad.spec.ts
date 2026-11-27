import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PopUpNuevaActividad } from './pop-up-nueva-actividad';

describe('PopUpNuevaActividad', () => {
  let component: PopUpNuevaActividad;
  let fixture: ComponentFixture<PopUpNuevaActividad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopUpNuevaActividad],
    }).compileComponents();

    fixture = TestBed.createComponent(PopUpNuevaActividad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
