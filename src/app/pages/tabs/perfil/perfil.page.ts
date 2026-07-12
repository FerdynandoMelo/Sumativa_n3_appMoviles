import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../../../services/storage.service';
import { ToastController, NavController } from '@ionic/angular';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: false
})
export class PerfilPage implements OnInit {

  nombreUsuario: string = '';
  telefonoUsuario: string = '';
  passwordUsuario: string = ''; 
  direccionEntrega: string = 'Plaza de Armas, Buin';
  mapaUrl!: SafeResourceUrl; 
  dbReady: boolean = false; 
  mostrarPassword: boolean = false;

  constructor(
    private db: StorageService,
    private router: Router,
    private navCtrl: NavController,
    private toastController: ToastController,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit() {
    this.actualizarMapa();
    
    this.db.dbState().subscribe({
      next: (ready: boolean) => {
        this.dbReady = ready;
        if (ready) {
          this.cargarDatosVisualesInmediatos();
        }
      }
    });
  }

  async ionViewWillEnter() {
    this.actualizarMapa();
    this.cargarDatosVisualesInmediatos();
    
    if (this.dbReady) {
      try {
        await this.db.obtenerPerfil();
        this.cargarDatosVisualesInmediatos(); 
      } catch (e) {
        console.error("Error controlado en vista", e);
      }
    }
  }

  cargarDatosVisualesInmediatos() {
    const usuarioLogueado = localStorage.getItem('current_user_login') || '';
    const claveLogueada = localStorage.getItem('current_user_pass') || '';

    const localEspejo = localStorage.getItem('cache_perfil_' + usuarioLogueado);
    let datosUser = this.db.usuarioMemoria;
    
    if (!datosUser && localEspejo) {
      datosUser = JSON.parse(localEspejo);
      this.db.usuarioMemoria = datosUser;
    }

    if (datosUser) {
      this.nombreUsuario = datosUser.nombre_perfil || usuarioLogueado;
      this.telefonoUsuario = datosUser.telefono || '';
      this.passwordUsuario = datosUser.password ? datosUser.password.toString().trim() : claveLogueada;
    } else {
      this.nombreUsuario = usuarioLogueado;
      this.passwordUsuario = claveLogueada;
      this.telefonoUsuario = '';
    }
  }

  actualizarMapa() {
    const param = encodeURIComponent(this.direccionEntrega + ', Buin, Chile');
    const urlCorrecta = 'https://maps.google.com/maps?q=' + param + '&t=&z=15&ie=UTF8&iwloc=&output=embed';
    this.mapaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(urlCorrecta);
  }

  toggleMostrarPassword() {
    this.mostrarPassword = !this.mostrarPassword;
  }

  async guardarAjustes() {
    const nuevoNombre = this.nombreUsuario ? this.nombreUsuario.trim() : '';
    const nuevoTelefono = this.telefonoUsuario ? this.telefonoUsuario.trim() : '';

    if (!nuevoNombre) {
      await this.presentToast('El nombre de perfil no puede estar vacío. ❌', 'danger');
      return;
    }

    const numClean = nuevoTelefono.replace(/\s+/g, '');
    const esSoloDigitos = /^\+?\d+$/.test(numClean);

    if (!nuevoTelefono) {
      await this.presentToast('Debe ingresar un número de teléfono.', 'danger');
      return;
    }
    
    if (!esSoloDigitos) {
      await this.presentToast('El teléfono solo debe contener números.', 'danger');
      return;
    }

    const nombreBackup = nuevoNombre;
    const telefonoBackup = nuevoTelefono;
    const claveLogueada = localStorage.getItem('current_user_pass') || '';
    const usuarioLogueado = localStorage.getItem('current_user_login') || '';

    try {
      await this.db.guardarPerfil(nombreBackup, telefonoBackup);

      const objetoClon = {
        usuario_login: usuarioLogueado,
        nombre_perfil: nombreBackup,
        telefono: telefonoBackup,
        password: claveLogueada
      };

      this.db.usuarioMemoria = objetoClon;
      localStorage.setItem('cache_perfil_' + usuarioLogueado, JSON.stringify(objetoClon));

      this.nombreUsuario = nombreBackup;
      this.telefonoUsuario = telefonoBackup;

      window.dispatchEvent(new CustomEvent('user:login', { detail: nombreBackup }));
      await this.presentToast('¡Perfil actualizado con éxito!', 'success');

    } catch (error) {
      console.error("Error al guardar perfil:", error);
      await this.presentToast('Error al persistir.', 'danger');
    }
  }

  async cerrarSesionYLimpiar() {
    try {
      await this.db.limpiarRegistrosCompleto();
      this.db.resetearMemoriaPerfil();
      
      window.dispatchEvent(new CustomEvent('user:login', { detail: 'Invitado' }));
      
      this.nombreUsuario = '';
      this.telefonoUsuario = '';
      this.passwordUsuario = '';
      
      await this.presentToast('Registros borrados por completo.', 'medium');
      this.navCtrl.navigateRoot('/login');
    } catch (error) {
      console.error(error);
    }
  }

  async cerrarSesion() {
    localStorage.removeItem('current_user_login');
    localStorage.removeItem('current_user_pass');
    
    this.db.resetearMemoriaPerfil();
    window.dispatchEvent(new CustomEvent('user:login', { detail: 'Invitado' }));
    
    this.nombreUsuario = '';
    this.telefonoUsuario = '';
    this.passwordUsuario = '';

    await this.presentToast('Sesión finalizada.', 'warning');
    this.navCtrl.navigateRoot('/login'); 
  }

  async presentToast(mensaje: string, color: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color: color
    });
    await toast.present();
  }
}