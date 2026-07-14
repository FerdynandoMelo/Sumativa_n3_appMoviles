import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class DBService {
  constructor(private storage: StorageService) { }

  async obtenerUsuario(key: string) {
    return await this.storage.get(key);
  }

async guardarUsuario(username: string, pass: string, nombre: string, tel: string) {
  const usuarioCompleto = {
    password: pass,
    nombre: nombre,
    telefono: tel
  };
  await this.storage.set(username, usuarioCompleto);
}

  dbState() {
    return {
      subscribe: (callback: any) => callback(true)
    };
  }
}