import { Component, OnInit } from '@angular/core';
import { StorageService } from '../../../services/storage.service';
import { ApiService, PlatoAPI } from '../../../services/api.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.page.html',
  styleUrls: ['./resumen.page.scss'],
  standalone: false
})
export class ResumenPage implements OnInit {

  nombreUsuario: string = 'Invitado';
  platosRecomendados: PlatoAPI[] = [];

  constructor(
    private db: StorageService,
    private apiService: ApiService,
    private toastController: ToastController
  ) { }

  async ionViewWillEnter() {
    if (this.db.usuarioMemoria) {
      this.nombreUsuario = this.db.usuarioMemoria.nombre_perfil || this.db.usuarioMemoria.usuario_login;
    } else {
      const usuarioLogueado = localStorage.getItem('current_user_login');
      const localEspejo = usuarioLogueado ? localStorage.getItem('cache_perfil_' + usuarioLogueado) : null;
      
      if (localEspejo) {
        const datos = JSON.parse(localEspejo);
        this.nombreUsuario = datos.nombre_perfil || datos.usuario_login;
      } else {
        this.nombreUsuario = usuarioLogueado ? usuarioLogueado : 'Invitado';
      }
    }
    
    this.cargarMenuAPI();
  }

  ngOnInit() {
    this.cargarMenuAPI();

    window.addEventListener('user:login', (evento: any) => {
      if (evento && evento.detail) {
        this.nombreUsuario = evento.detail;
      }
    });
  }

  cargarMenuAPI() {
    this.apiService.obtenerPlatosRecomendados().subscribe({
      next: (data) => {
        this.platosRecomendados = data;
      },
      error: (err) => console.error('Error en llamada asíncrona:', err)
    });
  }

  async agregarAlPedido(plato: PlatoAPI) {
    try {
      const pedidosActuales = await this.db.get('lista_pedidos') || [];
      
      pedidosActuales.push({
        id: plato.id,
        nombre: plato.nombre,
        categoria: plato.categoria,
        fecha: new Date().toLocaleTimeString()
      });

      await this.db.set('lista_pedidos', pedidosActuales);
      await this.presentToast(`¡${plato.nombre} agregado al pedido! 🛒`);
    } catch (error) {
      console.error('Error al guardar el pedido:', error);
    }
  }

  async presentToast(mensaje: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });
    await toast.present();
  }
}