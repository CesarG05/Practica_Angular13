import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PacientesRoutingModule } from './pacientes-routing.module';
import { ListarComponent } from './listar/listar.component';
import { AgregarComponent } from './agregar/agregar.component';
import { EditarComponent } from './editar/editar.component';
import { PacienteDetalleDialogComponent } from './detalle/detalle.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatFormField } from '@angular/material/input';
import { MatLabel } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { FilterPipePacientes } from '../../pipes/filter.pipe';
import { MatInputModule } from '@angular/material/input';
import {NgxPaginationModule} from 'ngx-pagination';
import { MatDialogModule } from '@angular/material/dialog';





@NgModule({
  declarations: [
    ListarComponent,
    AgregarComponent,
    EditarComponent,
    PacienteDetalleDialogComponent,
    FilterPipePacientes
  ],
  imports: [
    CommonModule,
    PacientesRoutingModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatMenuModule,
    MatIconModule,
    MatFormField,
    MatLabel,
    FormsModule,
    MatInputModule,
    NgxPaginationModule,
    MatDialogModule
  ],
})
export class PacientesModule { }
