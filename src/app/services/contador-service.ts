import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContadorService {
  valor: number = 0;

  incrementar() {
    this.valor++;
  }

  decrementar() {
    this.valor--;
  }
}
