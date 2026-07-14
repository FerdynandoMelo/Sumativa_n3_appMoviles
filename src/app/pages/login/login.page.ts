import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DBService } from '../../services/db.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  userModel: string = '';
  passModel: string = '';
  dbReady: boolean = false;
  
  errorMessage: string = ''; 

  constructor(private db: DBService, private router: Router, private toast: ToastController) {}
  
  ngOnInit() {
    this.db.dbState().subscribe((ready: boolean) => {
      this.dbReady = ready;
    });
  }

async onLogin() {
  if (!this.dbReady) {
    this.showToast('La base de datos aún no está lista.', 'warning');
    return;
  }

  const usuarioData = await this.db.obtenerUsuario(this.userModel);
  
  if (usuarioData && usuarioData.password === this.passModel) {
    this.errorMessage = '';
    localStorage.setItem('user', this.userModel);
    this.router.navigate(['/home']); 
  } else {
    if (this.userModel.trim() === 'user' && this.passModel.trim() === '1234') {
      localStorage.setItem('user', this.userModel);
      this.router.navigate(['/home']);
    } else {
      this.errorMessage = 'Credenciales incorrectas.';
    }
  }
}

  async showToast(msg: string, color: string) {
    const toast = await this.toast.create({
      message: msg,
      duration: 2000,
      color: color
    });
    await toast.present();
  }
}