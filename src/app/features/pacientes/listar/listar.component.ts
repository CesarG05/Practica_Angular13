import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { PacienteService } from '../services/pacientes.service';
import { Paciente } from '../models/paciente.model';
import { MatDialog } from '@angular/material/dialog';
import { PacienteDetalleDialogComponent } from '../detalle/detalle.component';

@Component({
  selector: 'app-listar',
  standalone: false,
  templateUrl: './listar.component.html',
  styleUrls: ['./listar.component.scss'],
  encapsulation: ViewEncapsulation.Emulated
})

export class ListarComponent implements OnInit {
  pacientes: Paciente[] = [];
  searchPaciente = '';
  page = 1;
  pacienteDetalle = PacienteDetalleDialogComponent;

  constructor(private pacienteService: PacienteService, private dialog: MatDialog) {}

  ngOnInit() {
    this.pacienteService.obtenerTodos().subscribe(data => {
      this.pacientes = data.map(paciente => ({
        ...paciente,
        fullName: `${paciente.primerNombre} ${paciente.segundoNombre} ${paciente.primerApellido} ${paciente.segundoApellido}`.trim()
      }));
    });
  }

  trackById(index: number, paciente: any): number {
    return paciente.id;
  }


  verDetalles(paciente: Paciente) {
    this.dialog.open(PacienteDetalleDialogComponent, {
      width: '1200px',
      data: paciente
    });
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


















  // seleccionarPaciente(paciente: Paciente) {
  //   this.pacienteSeleccionado = paciente;
  // }

  // verFicha(paciente: Paciente | null) {
  //   if (!paciente) return;
  //   console.log('Ver ficha de:', paciente);
  // }

  // eliminarPaciente(id?: number) {
  //   if (!id) return;
  //   console.log('Eliminar paciente con ID:', id);
  // }

  //  ngOnInit(): void {
  //   this.pacienteService.obtenerTodos().subscribe({
  //     next: (data) => (this.pacientes = data),
  //     error: (err) => console.error('Error al obtener pacientes:', err)
  //   });
  // }



