import { Routes } from '@angular/router';
import { PageActividades } from './page-actividades/page-actividades';
import { PageMonitores } from './page-monitores/page-monitores';

export const routes: Routes = [
  { path: '', component: PageActividades },
  { path: 'informacion-actividades', component: PageActividades },
  { path: 'informacion-monitores', component: PageMonitores }
];
