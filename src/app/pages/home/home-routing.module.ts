import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomePage } from './home.page';

const routes: Routes = [
  {
    path: '',
    component: HomePage,
    children: [
      {
        path: 'resumen',
        loadChildren: () => import('../tabs/resumen/resumen.module').then(m => m.ResumenPageModule)
      },
      {
        path: 'servicios',
        loadChildren: () => import('../tabs/servicios/servicios.module').then(m => m.ServiciosPageModule)
      },
      {
        path: 'perfil',
        loadChildren: () => import('../tabs/perfil/perfil.module').then(m => m.PerfilPageModule)
      },
      {
        path: '',
        redirectTo: 'resumen',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomePageRoutingModule {}