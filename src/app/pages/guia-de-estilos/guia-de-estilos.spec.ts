import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GuiaDeEstilos } from './guia-de-estilos';

describe('GuiaDeEstilos', () => {
  let component: GuiaDeEstilos;
  let fixture: ComponentFixture<GuiaDeEstilos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuiaDeEstilos],
    }).compileComponents();

    fixture = TestBed.createComponent(GuiaDeEstilos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
