import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PlatoAPI {
  id: number;
  nombre: string;
  categoria: string;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  constructor(private http: HttpClient) { }

  obtenerPlatosRecomendados(): Observable<PlatoAPI[]> {
    const startRandom = Math.floor(Math.random() * 10) + 1;
    const urlDinamica = `${this.apiUrl}?_start=${startRandom}&_limit=5`;

    return this.http.get<any[]>(urlDinamica).pipe(
      map(res => res.map((item, index) => {
        
        const platosGourmet = [
          'Platea al Disco de la Casa 🥩',
          'Pizza de Autor Funghi 🍕',
          'Pastel de Choclo Tradicional 🌽',
          'Costillar al Palo Gourmet 🍖',
          'Asado de Tira al Disco XL 🥩'
        ];

        const fotosGourmet = [
          'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', // Carne/Platea
          'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', // Pizza
          'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80', // Pastel/Plato Casero
          'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80', // Costillar/Cerdo
          'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80'  // Asado Parrilla
        ];

        return {
          id: item.id,
          nombre: platosGourmet[index] || 'Sugerencia del Chef 👨‍🍳',
          categoria: item.completed ? 'Plato Destacado 🔥' : 'Especialidad de la Casa',
          imagen: fotosGourmet[index] || 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&q=80'
        };
      }))
    );
  }
}