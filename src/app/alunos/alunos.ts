import { Component, inject } from '@angular/core';
import { Aluno, AlunosService } from '../services/alunos-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-alunos',
  imports: [FormsModule],
  templateUrl: './alunos.html',
  styleUrl: './alunos.css',
})
export class Alunos {
  private api = inject(AlunosService);

  alunos: Aluno[] = [];
  carregando = false;
  salvando = false;
  editando = false;
  erro = '';

  // formulário
  nome = '';
  idade: number | null = null;
  curso = '';
  notasCsv = ''; // ex: "7,8,9"
  alunoEditando: Aluno | null = null;
  cursoEdicao = '';
  notasCsvEdicao = '';

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando = true;
    this.api.listar().subscribe({
      next: (xs) => {
        console.log(`Carreguei alunos:`, xs);
        this.alunos = xs;
      },
      error: (e) => {
        this.erro = e.message || 'Erro desconhecido';
        this.carregando = false;
      },
      complete: () => (this.carregando = false),
    });
  }

  criar() {
    if (!this.nome || this.idade === null || !this.curso) return;

    const notas = this.notasCsv
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !isNaN(n));

    const aluno: Aluno = {
      nome: this.nome,
      idade: Number(this.idade),
      curso: this.curso,
      notas,
    };

    this.salvando = true;
    this.api.criar(aluno).subscribe({
      next: (_) => {
        this.nome = '';
        this.idade = null;
        this.curso = '';
        this.notasCsv = '';
        this.carregar();
      },
      error: (e) => {
        this.erro = e.message || 'Erro desconhecido';
        this.salvando = false;
      },
      complete: () => (this.salvando = false),
    });
  }

  excluir(id: string) {
    if (!id) return;

    this.api.excluir(id).subscribe({
      next: () => this.carregar(),
      error: (e) => (this.erro = e.message || 'Erro desconhecido'),
    });
  }

  abrirEdicao(aluno: Aluno) {
    this.erro = '';
    this.editando = true;
    this.alunoEditando = aluno;
    this.cursoEdicao = aluno.curso;
    this.notasCsvEdicao = aluno.notas.join(', ');
  }

  cancelarEdicao() {
    this.editando = false;
    this.alunoEditando = null;
    this.cursoEdicao = '';
    this.notasCsvEdicao = '';
  }

  salvarEdicao() {
    if (!this.alunoEditando?._id) return;

    const curso = this.cursoEdicao.trim();
    if (!curso) {
      this.erro = 'Informe o curso';
      return;
    }

    const notas = this.notasCsvEdicao
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !isNaN(n));

    this.salvando = true;
    this.api
      .atualizar(this.alunoEditando._id, {
        curso,
        notas,
      })
      .subscribe({
        next: (alunoAtualizado) => {
          this.alunos = this.alunos.map((a) =>
            a._id === alunoAtualizado._id ? alunoAtualizado : a,
          );
          this.salvando = false;
          this.cancelarEdicao();
        },
        error: (e) => {
          this.erro = e.message || 'Erro desconhecido';
          this.salvando = false;
        },
      });
  }
}
