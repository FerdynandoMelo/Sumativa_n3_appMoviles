import { Component, OnInit } from '@angular/core';
import { StorageService } from '../../../services/storage.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.page.html',
  styleUrls: ['./servicios.page.scss'],
  standalone: false
})
export class ServiciosPage implements OnInit {

  pedidosRealizados: any[] = [];

  constructor(
    private storage: StorageService,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    this.cargarPedidos();
  }

  async ionViewWillEnter() {
    await this.cargarPedidos();
  }

  async cargarPedidos() {
    try {
      this.pedidosRealizados = await this.storage.get('lista_pedidos') || [];
      console.log('Pedidos actuales en el carrito:', this.pedidosRealizados);
    } catch (error) {
      console.error('Error al recuperar los pedidos del almacenamiento:', error);
    }
  }

  async eliminarPlato(index: number) {
    try {
      const nombrePlatoEliminado = this.pedidosRealizados[index].nombre;
      this.pedidosRealizados.splice(index, 1);

      await this.storage.set('lista_pedidos', this.pedidosRealizados);

      await this.presentToast(`Se quitó "${nombrePlatoEliminado}" del carrito. 🗑️`, 'warning');
    } catch (error) {
      console.error('Error al eliminar el plato del Storage:', error);
    }
  }

  async vaciarCarrito() {
    try {
      await this.storage.set('lista_pedidos', []);
      this.pedidosRealizados = [];
      await this.presentToast('¡Tu orden ha sido enviada a la cocina! 🍳🔥', 'success');
    } catch (error) {
      console.error('Error al vaciar el carrito:', error);
    }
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