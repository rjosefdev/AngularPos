import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Sobre } from './sobre/sobre';
import { Contato } from './contato/contato';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'login', component: Login},
    {path: 'contato', component: Contato},
    {path: 'sobre', component: Sobre}
];
