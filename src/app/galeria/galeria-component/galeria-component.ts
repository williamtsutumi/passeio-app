import { Component, OnInit, signal } from '@angular/core';
import { Lugar } from '../../lugares/lugar';
import { Categoria } from '../../categorias/categoria';
import { LugarService } from '../../lugares/lugar-service';
import { CategoriaService } from '../../categorias/categoria-service';

@Component({
  selector: 'app-galeria-component',
  standalone: false,
  styleUrl: './galeria-component.scss',
  templateUrl: './galeria-component.html',
})
export class GaleriaComponent implements OnInit {

  lugares = signal<Lugar[]>([]);
  categoriasFiltro: Categoria[] = [];

  constructor(
    private lugarService: LugarService,
    private categoriaService: CategoriaService
  ) {

  }

  ngOnInit(): void {
      this.categoriaService.obterTodas()
        .subscribe({
          next: cat => this.categoriasFiltro = cat
        });

      this.lugarService.obterTodos()
        .subscribe({
          next: l => this.lugares.set(l)
        })
  }


  getEstrela(lugar: Lugar) : string {
    return '&#9733;'.repeat(lugar.avaliacao || 0) + '&#9734;'.repeat(5 - (lugar.avaliacao || 0));
  }
}
