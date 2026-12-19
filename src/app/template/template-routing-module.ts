import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './layout/layout';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'categorias',
        loadChildren: () => import('../categorias/categorias-module').then(m => m.CategoriasModule),
        pathMatch: 'full',
        data: {
          titulo: 'Categorias',
          subtitulo: 'Cadastre uma nova categoria'
        }
      },
      {
        path: 'lugares',
        loadChildren: () => import('../lugares/lugares-module').then(m => m.LugaresModule),
        pathMatch: 'full',
        data: {
          titulo: 'Lugares',
          subtitulo: 'Cadastre um novo lugar'
        }
      },
      {
        path: 'galeria',
        loadChildren: () => import('../galeria/galeria-module').then(m => m.GaleriaModule),
        pathMatch: 'full',
        data: {
          titulo: 'Lista de Lugares legais',
          subtitulo: 'Descubra os melhores lugares para explorar'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [
    RouterModule
  ],
})
export class TemplateRoutingModule {}
