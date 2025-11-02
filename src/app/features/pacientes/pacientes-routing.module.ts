import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { ListarComponent } from './listar/listar.component';
import { AgregarComponent } from './agregar/agregar.component';
import { EditarComponent } from './editar/editar.component';
import { PacienteDetalleDialogComponent } from './detalle/detalle.component';


const routes: Routes = [
  { path: '', component: ListarComponent },
  { path: 'agregar', component: AgregarComponent },
  { path: 'editar/:id', component: EditarComponent },
  { path: 'detalle/:id', component: PacienteDetalleDialogComponent },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PacientesRoutingModule {}

