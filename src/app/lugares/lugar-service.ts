import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Lugar } from './lugar';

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
}
