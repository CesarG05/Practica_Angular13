export interface Sexo {
  id: number;
  tipoSexo: string;
}

export interface Paciente {
  id: number;
  primerNombre: string;
  segundoNombre: string;
  primerApellido: string;
  segundoApellido: string;
  fechaNacimiento: string, 
  sexo: Sexo;
  direccion: string;
  telefono: string;
  correoElectronico: string;
  activo: boolean;
}

