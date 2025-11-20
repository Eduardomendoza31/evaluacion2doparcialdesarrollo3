export interface Receta {
  id: number;
  titulo: string;
  descripcion: string;
  ingredientes: string[];   // lista de ingredientes
  pasos: string[];          // pasos de preparación
  favorita: boolean;        // si es favorita o no
}
