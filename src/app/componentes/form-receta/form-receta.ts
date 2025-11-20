import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';  
import { ActivatedRoute, Router } from '@angular/router';
import { Recetas } from '../../servicios/recetas';
import { Receta } from '../../modelos/receta.models';

@Component({
  selector: 'app-form-receta',
  standalone: true,
  imports: [FormsModule, CommonModule],  
  templateUrl: './form-receta.html',
  styleUrl: './form-receta.css'
})
export class FormReceta implements OnInit {
  esEdicion = false;
  idEditando: number | null = null;

  receta: Omit<Receta, 'id'> = {
    titulo: '',
    descripcion: '',
    ingredientes: [],
    pasos: [],
    favorita: false
  };

  nuevoIngrediente = '';
  nuevoPaso = '';

  constructor(
    private recetasService: Recetas,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.esEdicion = true;
      this.idEditando = Number(idParam);
      const existente = this.recetasService.obtenerRecetaPorId(this.idEditando);
      if (existente) {
        this.receta = {
          titulo: existente.titulo,
          descripcion: existente.descripcion,
          ingredientes: [...existente.ingredientes],
          pasos: [...existente.pasos],
          favorita: existente.favorita
        };
      }
    }
  }

  agregarIngrediente() {
    if (this.nuevoIngrediente.trim() !== '') {
      this.receta.ingredientes.push(this.nuevoIngrediente.trim());
      this.nuevoIngrediente = '';
    }
  }

  agregarPaso() {
    if (this.nuevoPaso.trim() !== '') {
      this.receta.pasos.push(this.nuevoPaso.trim());
      this.nuevoPaso = '';
    }
  }

  eliminarIngrediente(index: number) {
    this.receta.ingredientes.splice(index, 1);
  }

  eliminarPaso(index: number) {
    this.receta.pasos.splice(index, 1);
  }

  guardarReceta() {
    if (this.esEdicion && this.idEditando !== null) {
      this.recetasService.actualizarReceta({
        id: this.idEditando,
        ...this.receta
      });
      alert('Receta actualizada correctamente');
    } else {
      this.recetasService.agregarReceta(this.receta);
      alert('Receta registrada correctamente');
    }
    this.router.navigate(['/']);
  }

  cancelar() {
    this.router.navigate(['/']);
  }
}
