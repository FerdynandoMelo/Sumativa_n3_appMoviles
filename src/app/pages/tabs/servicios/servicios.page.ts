import { Component } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { DBService } from '../../../services/db.service';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.page.html',
  styleUrls: ['./servicios.page.scss'],
  standalone: false
})
export class ServiciosPage {
  pedidosRealizados: any[] = [];

  constructor(
    private db: DBService,
    private toastController: ToastController
  ) { }

  ionViewWillEnter() { 
    this.cargarPedidos(); 
  }

  cargarPedidos() {
    const pedidos = localStorage.getItem('lista_pedidos');
    this.pedidosRealizados = pedidos ? JSON.parse(pedidos) : [];
  }

  async eliminarPlato(index: number) {
    this.pedidosRealizados.splice(index, 1);
    localStorage.setItem('lista_pedidos', JSON.stringify(this.pedidosRealizados));
    
    const toast = await this.toastController.create({
      message: 'Plato eliminado.',
      duration: 1000,
      color: 'warning'
    });
    await toast.present();
  }

  async vaciarCarrito() {
    localStorage.removeItem('lista_pedidos');
    this.pedidosRealizados = [];
    const toast = await this.toastController.create({
      message: '¡Pedido enviado a cocina!',
      duration: 2000,
      color: 'success'
    });
    await toast.present();
  }
}