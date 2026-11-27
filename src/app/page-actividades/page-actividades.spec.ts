import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageActividades } from './page-actividades';

describe('PageActividades', () => {
  let component: PageActividades;
  let fixture: ComponentFixture<PageActividades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageActividades],
    }).compileComponents();

    fixture = TestBed.createComponent(PageActividades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
