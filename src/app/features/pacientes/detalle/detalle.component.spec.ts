import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PacienteDetalleDialogComponent } from './detalle.component';

describe('DetalleComponent', () => {
  let component: PacienteDetalleDialogComponent;
  let fixture: ComponentFixture<PacienteDetalleDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PacienteDetalleDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PacienteDetalleDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
