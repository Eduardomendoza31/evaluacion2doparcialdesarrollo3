import { Injectable } from '@angular/core';
import { Receta } from '../modelos/receta.models';

@Injectable({
  providedIn: 'root'
})
export class Recetas {
  
  private recetas: Receta[] = [
    {
      id: 1,
      titulo: 'Spaghetti a la boloñesa',
      descripcion: 'Pasta con salsa de carne.',
      ingredientes: ['Spaghetti', 'Carne molida', 'Tomate', 'Cebolla', 'Ajo', 'Sal'],
      pasos: [
        'Cocer el spaghetti.',
        'Preparar la salsa sofriendo cebolla y ajo.',
        'Agregar carne y tomate.',
        'Mezclar todo y servir.'
      ],
      favorita: false
    }
  ];

  private ultimoId = 1;

  obtenerRecetas(): Receta[] {
    return this.recetas;
  }

  obtenerRecetaPorId(id: number): Receta | undefined {
    return this.recetas.find(r => r.id === id);
  }

  agregarReceta(receta: Omit<Receta, 'id'>) {
    this.ultimoId++;
    const nueva: Receta = { id: this.ultimoId, ...receta };
    this.recetas.push(nueva);
  }

  actualizarReceta(recetaActualizada: Receta) {
    const index = this.recetas.findIndex(r => r.id === recetaActualizada.id);
    if (index !== -1) {
      this.recetas[index] = recetaActualizada;
    }
  }

  eliminarReceta(id: number) {
    this.recetas = this.recetas.filter(r => r.id !== id);
  }

  toggleFavorita(id: number) {
    const receta = this.obtenerRecetaPorId(id);
    if (receta) {
      receta.favorita = !receta.favorita;
    }
  }

  obtenerFavoritas(): Receta[] {
    return this.recetas.filter(r => r.favorita);
  }
}
