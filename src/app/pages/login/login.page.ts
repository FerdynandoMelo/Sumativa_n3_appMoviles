import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { ToastController, MenuController } from '@ionic/angular'; 

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'], 
  standalone: false
})
export class LoginPage implements OnInit {

  userModel: string = '';
  passModel: string = '';
  errorMessage: string = '';
  private isDbReady: boolean = false;

  constructor(
    private router: Router,
    private db: StorageService,
    private toastController: ToastController,
    private menuCtrl: MenuController 
  ) { }

  ngOnInit() {
    this.db.dbState().subscribe((ready: boolean) => {
      this.isDbReady = ready;
    });
  }

  ionViewWillEnter() {
    this.menuCtrl.enable(true, 'main-content');
    this.menuCtrl.swipeGesture(true, 'main-content');
  }

  async onLogin() {
    this.errorMessage = '';
    const userTrimmed = this.userModel ? this.userModel.trim() : '';
    const passTrimmed = this.passModel ? this.passModel.trim() : '';
    const esNumero = /^\d+$/.test(passTrimmed);

    if (!userTrimmed || !passTrimmed) {
      this.errorMessage = 'Por favor, completa todos los campos.';
      return;
    }

    if (passTrimmed.length !== 4 || !esNumero) {
      this.errorMessage = 'La contraseña debe tener exactamente 4 números.';
      return;
    }

    if (!this.isDbReady) {
      this.errorMessage = 'La base de datos se está inicializando, intenta de nuevo...';
      return;
    }

    try {
      const resultado = await this.db.verificarOUbicarseUsuario(userTrimmed, passTrimmed);
      
      if (resultado === 'CLAVE_INCORRECTA') {
        this.errorMessage = 'Contraseña incorrecta para este usuario.';
        return;
      }

      if (resultado) {
        window.dispatchEvent(new CustomEvent('user:login', { detail: resultado.nombre_perfil }));
        
        const toast = await this.toastController.create({
          message: '¡Sesión Iniciada con Éxito!',
          duration: 1000,
          position: 'bottom',
          color: 'success'
        });
        await toast.present();
        await toast.onDidDismiss();

        this.userModel = '';
        this.passModel = '';
        
        this.router.navigate(['/home']);
      } else {
        this.errorMessage = 'Usuario o contraseña incorrectos.';
      }
    } catch (error) {
      console.error(error);
      this.errorMessage = 'Error al conectar con la base de datos.';
    }
  }
}