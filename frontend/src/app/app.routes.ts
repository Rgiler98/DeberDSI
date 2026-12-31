import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { RegistroRescates } from './components/registro-rescates/registro-rescates';
import { ListadoRescates } from './components/listado-rescates/listado-rescates';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'reportar/:id', component: RegistroRescates },
  { path: 'reportar', component: RegistroRescates },
  { path: 'rescates', component: ListadoRescates },
  { path: '**', redirectTo: '' }
];
