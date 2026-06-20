import { Component } from '@angular/core';

interface Post {
  id: number;
  titulo: string;
  conteudo: string;
  autor: string;
  data: Date;
}

@Component({
  selector: 'app-postagens',
  imports: [],
  templateUrl: './postagens.html',
  styleUrl: './postagens.css',
})
export class Postagens {
  posts: Post[] = [
    {
      id: 1,
      titulo: 'Aprendizados com Angular',
      conteudo: 'Hoje explorei componentes, rotas e organização de pastas no projeto.',
      autor: 'Ana Costa',
      data: new Date(),
    },
    {
      id: 2,
      titulo: 'Boas práticas no frontend',
      conteudo: 'Pequenos ajustes em estrutura e legibilidade fazem diferença no dia a dia.',
      autor: 'Bruno Almeida',
      data: new Date(),
    },
    {
      id: 3,
      titulo: 'Dicas de produtividade',
      conteudo:
        'Separar responsabilidades e manter exemplos consistentes acelera o desenvolvimento.',
      autor: 'Carla Mendes',
      data: new Date(),
    },
  ];
}
