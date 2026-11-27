import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardActividad } from './card-actividad';

describe('CardActividad', () => {
  let component: CardActividad;
  let fixture: ComponentFixture<CardActividad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardActividad],
    }).compileComponents();

    fixture = TestBed.createComponent(CardActividad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
