import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Recetas } from '../../servicios/recetas';
import { Receta } from '../../modelos/receta.models';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-lista-recetas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-recetas.html',
  styleUrl: './lista-recetas.css'
})
export class ListaRecetas implements OnInit {

  recetas: Receta[] = [];
  soloFavoritos = false;

  constructor(
    private recetasService: Recetas,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.soloFavoritos = this.route.snapshot.data['soloFav'] === true;
    this.cargarRecetas();
  }

  cargarRecetas() {
    this.recetas = this.soloFavoritos
      ? this.recetasService.obtenerFavoritas()
      : this.recetasService.obtenerRecetas();
  }

  irAgregar() {
    this.router.navigate(['/agregar']);
  }

  verDetalle(id: number) {
    this.router.navigate(['/detalle', id]);
  }

  editar(id: number) {
    this.router.navigate(['/editar', id]);
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que quieres eliminar esta receta?')) {
      this.recetasService.eliminarReceta(id);
      this.cargarRecetas();
    }
  }

  toggleFavorita(id: number) {
    this.recetasService.toggleFavorita(id);
    this.cargarRecetas();
  }

  verTodas() {
    this.router.navigate(['/']);
  }

  verFavoritos() {
    this.router.navigate(['/favoritos']);
  }
}
