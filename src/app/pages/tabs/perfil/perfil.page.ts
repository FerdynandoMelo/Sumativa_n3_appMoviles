import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { DBService } from '../../../services/db.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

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
  fotoPerfil: string = '';
  direccionEntrega: string = 'Plaza de Armas, Buin';
  mostrarPassword: boolean = false;

  constructor(
    private db: DBService,
    private navCtrl: NavController,
    private toastCtrl: ToastController,
    private cdr: ChangeDetectorRef 
  ) {}

  async ngOnInit() {
    const user = localStorage.getItem('user');
    if (user) {
      const data = await this.db.obtenerUsuario(user);
      
      if (data) {
        this.nombreUsuario = data.nombre || '';
        this.telefonoUsuario = data.telefono || '';
        
        const pass = data.password || '1234';
        this.passwordUsuario = pass;
        
        this.cdr.detectChanges();
      }
    }
  }

  toggleMostrarPassword() {
    this.mostrarPassword = !this.mostrarPassword;
  }

  async tomarFoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      this.fotoPerfil = image.dataUrl!;
      this.cdr.detectChanges();
    } catch (error) {
      console.error("Error al tomar foto", error);
    }
  }

  abrirMapaNativo() { 
    window.open('https://www.google.com/maps', '_system'); 
  }

  async guardarAjustes() {
    const user = localStorage.getItem('user');
    if (user) {
      await this.db.guardarUsuario(user, this.passwordUsuario, this.nombreUsuario, this.telefonoUsuario);
      const toast = await this.toastCtrl.create({ 
        message: 'Perfil guardado con éxito', 
        duration: 2000, 
        color: 'success' 
      });
      toast.present();
    }
  }

  cerrarSesion() {
    localStorage.removeItem('user');
    this.navCtrl.navigateRoot('/login');
  }
}