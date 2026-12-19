import { Component, inject, OnInit, signal } from '@angular/core';
import { Lugar } from '../../lugares/lugar';
import { Categoria } from '../../categorias/categoria';
import { LugarService } from '../../lugares/lugar-service';
import { CategoriaService } from '../../categorias/categoria-service';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-galeria-component',
  standalone: false,
  styleUrl: './galeria-component.scss',
  templateUrl: './galeria-component.html',
})
export class GaleriaComponent implements OnInit {

  http = inject(HttpClient);

  lugares = signal<Lugar[]>([]);
  categoriasFiltro = signal<Categoria[]>([]);
  categoriaFiltro: string = '-1';
  nomeFiltro: string = '';

  constructor(
    private lugarService: LugarService,
    private categoriaService: CategoriaService
  ) {

  }

  ngOnInit(): void {
      this.categoriaService.obterTodas()
        .subscribe({
          next: cat => this.categoriasFiltro.set(cat)
        });

      this.lugarService.obterTodos()
        .subscribe({
          next: l => this.lugares.set(l)
        })
  }

  filtrar() {
    this.lugarService.filtrar(this.nomeFiltro, this.categoriaFiltro).subscribe(r => this.lugares.set(r));
  }

  getEstrela(lugar: Lugar) : string {
    return '&#9733;'.repeat(lugar.avaliacao || 0) + '&#9734;'.repeat(5 - (lugar.avaliacao || 0));
  }
}
