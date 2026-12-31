import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListadoRescates } from './listado-rescates';

describe('ListadoRescates', () => {
  let component: ListadoRescates;
  let fixture: ComponentFixture<ListadoRescates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoRescates],
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoRescates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
