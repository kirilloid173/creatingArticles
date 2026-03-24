import { Routes } from '@angular/router';
import { CreateArticle } from './create-article/create-article';
import { ShowArticles } from './show-articles/show-articles';

export const routes: Routes = [
  { path: 'create', component: CreateArticle },
  { path: '', component: ShowArticles },
];
