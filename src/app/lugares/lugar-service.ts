import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Lugar } from './lugar';
import { Observable } from 'rxjs';

@Service()
export class LugarService {

    http = inject(HttpClient);

    constructor() {

    }

    salvar(lugar: Lugar) {
        return this.http.post<Lugar>('http://localhost:3000/lugares', lugar);
    }

    obterTodos() {
        return this.http.get<Lugar[]>('http://localhost:3000/lugares');
    }

    filtrar(nome: string, categoria: string) : Observable<Lugar[]> {
    let params = new HttpParams();

    if (nome) {
      params = params.set('nome_like', nome);
    }

    if (categoria && categoria != '-1') {
      params = params.set('categoria', categoria);
    }

    return this.http.get<Lugar[]>('http://localhost:3000/lugares', { params: params });
  }
}
