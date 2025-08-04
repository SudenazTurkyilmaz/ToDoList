import { Routes } from '@angular/router';
import { Todo } from './todo/todo';

export const routes: Routes = [
  { path: 'todo', component: Todo },
  { path: '', redirectTo: 'todo', pathMatch: 'full' },
  { path: '**', redirectTo: 'todo' }
];
