import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PopUpNuevoMonitor } from './pop-up-nuevo-monitor';

describe('PopUpNuevoMonitor', () => {
  let component: PopUpNuevoMonitor;
  let fixture: ComponentFixture<PopUpNuevoMonitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopUpNuevoMonitor],
    }).compileComponents();

    fixture = TestBed.createComponent(PopUpNuevoMonitor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
