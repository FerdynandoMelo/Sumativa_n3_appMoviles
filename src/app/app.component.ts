import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from './services/storage.service';
import { NavController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false
})
export class AppComponent implements OnInit, OnDestroy {
  
  nombreUsuarioBarra: string = 'Invitado';

  constructor(
    private db: StorageService,
    private router: Router,
    private navCtrl: NavController,      
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.db.dbState().subscribe((ready: boolean) => {
      if (ready) {
        this.cargarNombreDesdeBaseDatos();
      }
    });

    this.db.fetchPerfil().subscribe((perfil: any) => {
      if (perfil && perfil.nombre_perfil) {
        this.nombreUsuarioBarra = perfil.nombre_perfil;
      } else if (perfil && perfil.usuario_login) {
        this.nombreUsuarioBarra = perfil.usuario_login;
      } else {
        const usuarioActivo = localStorage.getItem('current_user_login');
        this.nombreUsuarioBarra = usuarioActivo ? usuarioActivo : 'Invitado';
      }
      this.cdr.detectChanges();
    });

    window.addEventListener('user:login', this.escucharLogin.bind(this));
  }

  async cargarNombreDesdeBaseDatos() {
    try {
      const datosPerfil = await this.db.obtenerPerfil();
      if (datosPerfil && datosPerfil.nombre_perfil) {
        this.nombreUsuarioBarra = datosPerfil.nombre_perfil;
      } else {
        this.nombreUsuarioBarra = 'Invitado';
      }
      this.cdr.detectChanges();
    } catch (error) {
      console.error("Error al cargar datos iniciales en la barra:", error);
    }
  }

  escucharLogin(evento: any) {
    if (evento && evento.detail) {
      this.nombreUsuarioBarra = evento.detail;
      this.cdr.detectChanges();
    }
  }

  async cerrarSesion() {
    localStorage.removeItem('current_user_login');
    localStorage.removeItem('current_user_pass');
    
    this.db.resetearMemoriaPerfil();
    this.nombreUsuarioBarra = 'Invitado';
    this.cdr.detectChanges();

    const toast = await this.toastController.create({
      message: 'Sesión finalizada.',
      duration: 2000,
      color: 'warning'
    });
    await toast.present();
    this.navCtrl.navigateRoot('/login');
  }

  async cerrarSesionYLimpiar() {
    try {
      await this.db.limpiarRegistrosCompleto();
      this.nombreUsuarioBarra = 'Invitado';
      this.cdr.detectChanges();
      
      const toast = await this.toastController.create({
        message: 'Base de datos reseteada por completo.',
        duration: 2000,
        color: 'danger'
      });
      await toast.present();
      this.navCtrl.navigateRoot('/login');
    } catch (error) {
      console.error("Error al limpiar registros globales:", error);
    }
  }

  async menuCerrarSesion() {
    try {
      await this.db.limpiarRegistrosCompleto();
      this.nombreUsuarioBarra = 'Invitado';
      this.cdr.detectChanges();
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Error al desloguear desde el menú lateral:', error);
    }
  }

  ngOnDestroy() {
    window.removeEventListener('user:login', this.escucharLogin);
  }
}