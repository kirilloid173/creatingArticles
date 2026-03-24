import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Article {
  id: number;
  safeValue: string;
}

@Component({
  selector: 'app-show-articles',
  imports: [RouterLink],
  templateUrl: './show-articles.html',
  styleUrl: './show-articles.css',
})
export class ShowArticles {
  texts: Article[] = [];
  constructor(
    private router: Router,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
    const dataUser = localStorage.getItem('textsUser');
    const parsedData = dataUser ? JSON.parse(dataUser) : [];
    this.texts = parsedData.map((item: any) => ({
      ...item,
      safeValue: this.sanitizer.bypassSecurityTrustHtml(item.value),
    }));
  }

  deleteArticle(articleId: number) {
    this.texts = this.texts.filter((item: any) => item.id !== articleId);
    localStorage.setItem('textsUser', JSON.stringify(this.texts));
  }

  editArticle(articleId: number) {
    this.router.navigate(['/edit', articleId]);
  }
}
