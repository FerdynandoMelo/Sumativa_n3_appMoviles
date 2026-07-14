import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.page.html',
  styleUrls: ['./resumen.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ResumenPage implements OnInit {
  nombreUsuario: string = 'Usuario';
  platosRecomendados: any[] = [];

  constructor(
    private storage: StorageService,
    private toastCtrl: ToastController
  ) { }

  async ngOnInit() {
    const user = localStorage.getItem('user');
    if (user) {
      this.nombreUsuario = user;
    }
    
    this.platosRecomendados = [
      { id: 1, nombre: 'Bistec a lo Pobre', precio: 8500, categoria: 'Tradicional', imagen: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=200' },
      { id: 2, nombre: 'Posta Negra', precio: 9200, categoria: 'Especialidad', imagen: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=200' },
      { id: 3, nombre: 'Cazuela de Vacuno', precio: 7500, categoria: 'Tradicional', imagen: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=200' },
    ];
  }

  async agregarAlPedido(plato: any) {
    let pedidos = JSON.parse(localStorage.getItem('lista_pedidos') || '[]');
    
    const nuevoPlato = {
      ...plato,
      fecha: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    pedidos.push(nuevoPlato);
    localStorage.setItem('lista_pedidos', JSON.stringify(pedidos));
    
    const toast = await this.toastCtrl.create({
      message: `${plato.nombre} agregado al pedido`,
      duration: 1500,
      color: 'success'
    });
    toast.present();
  }
}