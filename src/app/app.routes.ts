import { Routes } from '@angular/router';

import { ListaRecetas } from './componentes/lista-recetas/lista-recetas';
import { FormReceta } from './componentes/form-receta/form-receta';
import { DetalleReceta } from './componentes/detalle-receta/detalle-receta';

export const routes: Routes = [
  { path: '', component: ListaRecetas },                               // Inicio: todas
  { path: 'agregar', component: FormReceta },                          // Nueva receta
  { path: 'editar/:id', component: FormReceta },                       // Editar receta
  { path: 'detalle/:id', component: DetalleReceta },                   // Ver detalle
  { path: 'favoritos', component: ListaRecetas, data: { soloFav: true } }, // Solo favoritas
  { path: '**', redirectTo: '' }
];
