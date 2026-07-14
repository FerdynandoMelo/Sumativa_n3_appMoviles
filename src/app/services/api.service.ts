import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  obtenerPlatos() {
    return [
      { id: 1, nombre: 'Bistec a lo Pobre', precio: 8500, categoria: 'Tradicional', imagen: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=200' },
      { id: 2, nombre: 'Posta Negra', precio: 9200, categoria: 'Especialidad', imagen: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=200' },
      { id: 3, nombre: 'Cazuela de Vacuno', precio: 7500, categoria: 'Tradicional', imagen: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=200' },
      { id: 4, nombre: 'Empanadas de Pino', precio: 2500, categoria: 'Tradicional', imagen: 'https://cdn0.recetasgratis.net/es/posts/3/3/0/empanadas_de_pino_chilenas_7033_600_square.jpg' }
    ];
  }
}