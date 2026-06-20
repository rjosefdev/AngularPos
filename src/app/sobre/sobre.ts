import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sobre',
  imports: [CommonModule, FormsModule],
  templateUrl: './sobre.html',
  styleUrl: './sobre.css',
})
export class Sobre {
  mostrar = false;
  contador: number = 0;

  frutas: string[] = ['Maçã', 'Banana', 'Laranja'];
  selecionada = '';

  cor: string = 'blue';

  ativo: boolean = true;

  incrementar() {
    this.contador++;
  }

  decrementar() {
    this.contador--;
  }
}
