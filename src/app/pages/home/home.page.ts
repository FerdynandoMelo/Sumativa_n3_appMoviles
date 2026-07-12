import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, FormsModule, IonicModule]
})
export class HomePage implements OnInit, OnDestroy {

  data: any = null;
  username: string = 'Invitado';

  constructor(
    private router: Router,
    private db: StorageService
  ) {}

  async ngOnInit() {
    this.db.dbState().subscribe(async (ready: boolean) => {
      if (ready) {
        await this.verificarSesion();
      }
    });
    window.addEventListener('user:login', this.escucharLogin.bind(this));
  }

  async ionViewWillEnter() {
    await this.verificarSesion();
  }

  async verificarSesion() {
    try {
      const usuarioActivo = localStorage.getItem('current_user_login');
      
      if (!usuarioActivo) {
        console.warn('Acceso denegado: No se encontró sesión activa.');
        this.router.navigate(['/login']);
        return;
      }

      const datosPerfil = await this.db.obtenerPerfil();
      if (datosPerfil) {
        this.data = datosPerfil;
        this.username = datosPerfil.nombre_perfil || usuarioActivo;
      } else {
        this.username = usuarioActivo;
      }
    } catch (error) {
      console.error('Error al verificar la sesión en el Storage:', error);
      this.router.navigate(['/login']);
    }
  }

  escucharLogin(evento: any) {
    if (evento && evento.detail) {
      this.username = evento.detail;
    }
  }

  ngOnDestroy() {
    window.removeEventListener('user:login', this.escucharLogin);
  }
}