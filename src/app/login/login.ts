import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  lista: string[] = [];

  email: string = '';

  like: boolean = false;

  enviar() {
    alert('E-mail enviado para:' + this.email);
  }

  adicionarItem(event: any) {
    this.lista.push(event.target.value);
    event.target.value = '';
  }
}
