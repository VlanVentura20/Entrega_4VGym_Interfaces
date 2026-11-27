import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageMonitores } from './page-monitores';

describe('PageMonitores', () => {
  let component: PageMonitores;
  let fixture: ComponentFixture<PageMonitores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageMonitores],
    }).compileComponents();

    fixture = TestBed.createComponent(PageMonitores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
