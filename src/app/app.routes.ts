import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Sobre } from './sobre/sobre';
import { Contato } from './contato/contato';
import { Postagens } from './postagens/postagens';
import { Produtos } from './produtos/produtos';
import { ContadorA } from './contador-a/contador-a';
import { ContadorB } from './contador-b/contador-b';
import { Alunos } from './alunos/alunos';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'login/:nome', component: Login },
  { path: 'contato', component: Contato },
  { path: 'sobre', component: Sobre },
  { path: 'postagens', component: Postagens },
  { path: 'produtos', component: Produtos },
  { path: 'conta', component: ContadorA },
  { path: 'contb', component: ContadorB },
  { path: 'alunos', component: Alunos },
];
