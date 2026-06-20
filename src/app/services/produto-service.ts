import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  private produtos: string[] = ['Mouse', 'Teclado', 'Monitor'];

  getProdutos(): string[] {
    return this.produtos;
  }
}
