import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Categoria } from './categoria';
import { Observable } from 'rxjs';

@Service()
export class CategoriaService {

    http: HttpClient = inject(HttpClient);

    constructor() {

    }

    salvar(categoria: Categoria) : Observable<Categoria>{
        return this.http.post<Categoria>('http://localhost:3000/categorias', categoria);
    }

    obterTodas() : Observable<Categoria[]>{
        return this.http.get<Categoria[]>('http://localhost:3000/categorias');
    }
}
