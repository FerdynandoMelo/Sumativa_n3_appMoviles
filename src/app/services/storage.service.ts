import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private _storage: Storage | null = null;
  private dbLista: BehaviorSubject<boolean> = new BehaviorSubject(false);
  private perfilData: BehaviorSubject<any> = new BehaviorSubject(null);

  public usuarioMemoria: any = null;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    const storage = await this.storage.create();
    this._storage = storage;
    this.dbLista.next(true);
    console.log("Motor de persistencia oficial Ionic Storage inicializado.");
  }

  dbState(): Observable<boolean> {
    return this.dbLista.asObservable();
  }

  fetchPerfil(): Observable<any> {
    return this.perfilData.asObservable();
  }

  public async set(key: string, value: any): Promise<any> {
    return await this._storage?.set(key, value);
  }

  public async get(key: string): Promise<any> {
    return await this._storage?.get(key);
  }

  async verificarOUbicarseUsuario(usuario: string, clave: string): Promise<any> {
    const userClean = usuario.trim();
    const passClean = clave.trim();

    if (!this._storage) return null;

    localStorage.setItem('current_user_login', userClean);
    localStorage.setItem('current_user_pass', passClean);

    const registroExistente = await this._storage.get('perfil_' + userClean);

    if (registroExistente) {
      if (String(registroExistente.password).trim() === passClean) {
        this.usuarioMemoria = registroExistente;
        this.perfilData.next(registroExistente);
        return registroExistente;
      } else {
        return 'CLAVE_INCORRECTA';
      }
    } else {
      const nuevoUsuario = {
        usuario_login: userClean,
        nombre_perfil: userClean,
        telefono: '',
        password: passClean
      };

      await this._storage.set('perfil_' + userClean, nuevoUsuario);
      this.usuarioMemoria = nuevoUsuario;
      this.perfilData.next(nuevoUsuario);
      return nuevoUsuario;
    }
  }

  async obtenerPerfil(): Promise<any> {
    const usuarioActivo = localStorage.getItem('current_user_login');
    if (!usuarioActivo || !this._storage) return null;

    if (this.usuarioMemoria && this.usuarioMemoria.usuario_login === usuarioActivo) {
      return this.usuarioMemoria;
    }

    const registro = await this._storage.get('perfil_' + usuarioActivo);
    if (registro) {
      this.usuarioMemoria = registro;
      this.perfilData.next(registro);
      return registro;
    }
    return null;
  }

  async guardarPerfil(nombrePerfil: string, telefono: string): Promise<any> {
    const usuarioActivo = localStorage.getItem('current_user_login');
    if (!usuarioActivo || !this._storage) return Promise.reject("No hay sesión");

    const registroActual = await this.obtenerPerfil();
    if (registroActual) {
      registroActual.nombre_perfil = nombrePerfil.trim();
      registroActual.telefono = telefono.trim();

      await this._storage.set('perfil_' + usuarioActivo, registroActual);
      this.usuarioMemoria = registroActual;
      this.perfilData.next(registroActual);
      return registroActual;
    }
  }

  async limpiarRegistrosCompleto(): Promise<void> {
    localStorage.removeItem('current_user_login');
    localStorage.removeItem('current_user_pass');
    this.usuarioMemoria = null;
    this.perfilData.next(null);

    if (!this._storage) return;
    await this._storage.clear();
  }

  resetearMemoriaPerfil() {
    this.usuarioMemoria = null;
    this.perfilData.next(null);
  }
}