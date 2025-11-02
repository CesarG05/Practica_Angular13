import { Pipe, PipeTransform } from '@angular/core';
import { Paciente } from '../features/pacientes/models/paciente.model';

@Pipe({
  name: 'filterPacientes',
  standalone: false
})
export class FilterPipePacientes implements PipeTransform {
  transform(pacientes: Paciente[], searchPaciente: string): Paciente[] {

    if (!pacientes) return [];
    if (!searchPaciente || searchPaciente.length < 3) return pacientes;

    const palabrasBusqueda = this.normalizeText(searchPaciente).split(' ').filter(p => p);

    return pacientes.filter(paciente => {
      const texto = this.normalizeText(this.getFullName(paciente));

      return palabrasBusqueda.every(palabra => texto.includes(palabra));
    });
  }

   getFullName(paciente: Paciente): string {
    return `${paciente.primerNombre} ${paciente.segundoNombre} ${paciente.primerApellido} ${paciente.segundoApellido}`.trim();
  }

  private normalizeText(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD') 
      .replace(/[\u0300-\u036f]/g, '')
  }
}