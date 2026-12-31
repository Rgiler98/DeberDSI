import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistroRescates } from './registro-rescates';

describe('RegistroRescates', () => {
  let component: RegistroRescates;
  let fixture: ComponentFixture<RegistroRescates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroRescates],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroRescates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
