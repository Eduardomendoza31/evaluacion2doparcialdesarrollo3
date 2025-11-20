import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf, NgForOf } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Recetas } from '../../servicios/recetas';
import { Receta } from '../../modelos/receta.models';

@Component({
  selector: 'app-detalle-receta',
  standalone: true,
  
  imports: [CommonModule, NgIf, NgForOf],
  templateUrl: './detalle-receta.html',
  styleUrl: './detalle-receta.css'
})
export class DetalleReceta implements OnInit {

  receta?: Receta;

  constructor(
    private route: ActivatedRoute,
    private recetasService: Recetas,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.receta = this.recetasService.obtenerRecetaPorId(id);
    }
  }

  volver() {
    this.router.navigate(['/']);
  }
}

