import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private route: ActivatedRoute) {}
  nome: string | null = '';
  ngOnInit() {
    this.nome = this.route.snapshot.paramMap.get('nome');
  }

  // Exemplos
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
