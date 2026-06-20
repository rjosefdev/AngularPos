import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  nome: string = '';
  logado: boolean = false;
  lista: string[] = ['Fabricio', 'Maria', 'João'];
  status: string = 'ativo';
  tamanho: number = 15;

  logar() {
    this.logado = true;
  }

  deslogar() {
    this.logado = false;
  }
}
