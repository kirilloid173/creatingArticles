import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

interface Article {
  id: number;
  value: string;
}

@Component({
  selector: 'app-show-articles',
  imports: [RouterLink],
  templateUrl: './show-articles.html',
  styleUrl: './show-articles.css',
})
export class ShowArticles {
  texts: Article[] = [];
  constructor(private router: Router) {}

  ngOnInit() {
    const dataUser = localStorage.getItem('textsUser');
    this.texts = dataUser ? JSON.parse(dataUser) : [];
  }

  deleteArticle(articleId: number) {
    this.texts = this.texts.filter((item: any) => item.id !== articleId);
    localStorage.setItem('textsUser', JSON.stringify(this.texts));
  }

  editArticle(articleId: number) {
    this.router.navigate(['/edit', articleId]);
  }
}
