import { Component, Inject  } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Paciente } from '../models/paciente.model';

@Component({
  selector: 'app-detalle',
  standalone: false,
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss'
})

export class PacienteDetalleDialogComponent {

  constructor(@Inject(MAT_DIALOG_DATA) public data: Paciente) {}

  get nombreCompleto(): string {
    return `${this.data.primerNombre} ${this.data.segundoNombre ?? ''} ${this.data.primerApellido} ${this.data.segundoApellido}`.trim();
  }

  getEdad(fechaNacimiento: string | Date): number {
    if (!fechaNacimiento) return 0;
    const fechaNac = new Date(fechaNacimiento);
    const hoy = new Date();

    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
      edad--;
    }

    return edad;
  }
}
