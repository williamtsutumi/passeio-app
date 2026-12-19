import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Categoria } from '../../categorias/categoria';
import { CategoriaService } from '../../categorias/categoria-service';

@Component({
  selector: 'app-lugar-component',
  standalone: false,
  styleUrl: './lugar-component.scss',
  templateUrl: './lugar-component.html',
})
export class LugarComponent implements OnInit {

  camposForm: FormGroup;
  categorias = signal<Categoria[]>([]);

  constructor(private categoriaService: CategoriaService) {
    this.camposForm = new FormGroup({
      nome: new FormControl('', Validators.required),
      categoria: new FormControl('', Validators.required),
      localizacao: new FormControl('', Validators.required),
      urlFoto: new FormControl('', Validators.required),
      avaliacao: new FormControl('', Validators.required)
    });
  }

  salvar() {

  }

  isCampoInvalido(nomeCampo: string) : boolean {
    const campo = this.camposForm.get(nomeCampo);
    return (campo?.invalid && campo?.touched && campo?.errors?.['required']) || false;
  }

  ngOnInit(): void {
      this.categoriaService.obterTodas().subscribe({
        next: cat => this.categorias.set(cat),
        error: erro => console.log(erro)
      });
  }
}
