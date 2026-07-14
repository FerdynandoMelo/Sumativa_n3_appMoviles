import { Component, OnInit } from '@angular/core';
import { NavController, AlertController, ToastController } from '@ionic/angular';
import { DBService } from './services/db.service';
import { StorageService } from './services/storage.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false
})
export class AppComponent implements OnInit {
  nombreUsuarioBarra: string = 'Invitado';

  constructor(
    private db: DBService,
    private storage: StorageService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.actualizarNombre();
  }

  async actualizarNombre() {
    const user = localStorage.getItem('user');
    if (user) {
      const data = await this.db.obtenerUsuario(user);
      this.nombreUsuarioBarra = data ? data.nombre : user;
    } else {
      this.nombreUsuarioBarra = 'Invitado';
    }
  }

  cerrarSesion() {
    localStorage.removeItem('user');
    this.nombreUsuarioBarra = 'Invitado';
    this.navCtrl.navigateRoot('/login');
  }

  async cerrarSesionYLimpiar() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar limpieza',
      message: '¿Estás seguro de que quieres borrar todos tus datos y cerrar sesión?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { 
          text: 'Borrar todo', 
          role: 'destructive',
          handler: async () => {
            localStorage.clear();
            await this.storage.clear();
            
            const toast = await this.toastCtrl.create({
              message: 'Sesión y datos eliminados correctamente.',
              duration: 2000,
              color: 'danger'
            });
            await toast.present();
            
            this.nombreUsuarioBarra = 'Invitado';
            this.navCtrl.navigateRoot('/login');
          }
        }
      ]
    });

    await alert.present();
  }
}