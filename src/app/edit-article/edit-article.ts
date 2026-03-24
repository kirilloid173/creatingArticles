import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-edit-article',
  imports: [RouterLink],
  templateUrl: './edit-article.html',
  styleUrl: './edit-article.css',
})
export class EditArticle {
  valueText = '';
  error = false;
  errorText = '';
  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  articleId: number = 0;
  ngOnInit() {
    this.articleId = Number(this.route.snapshot.paramMap.get('id'));
    const localData = localStorage.getItem('textsUser');

    const texts = localData ? JSON.parse(localData) : [];

    const item = texts.find((item: any) => item.id === this.articleId);

    this.valueText = item ? item.value : '';
  }

  watchText(event: Event): void {
    this.valueText = (event.target as HTMLInputElement).value;
  }

  showError(errorText: string): void {
    this.errorText = errorText;
    this.error = true;
  }

  rewriteData(newText: string) {
    const localData = localStorage.getItem('textsUser');
    let texts = localData ? JSON.parse(localData) : [];
    const item = texts.find((item: any) => item.id === this.articleId);

    if (item) {
      item.value = newText;
    } else {
      return;
    }

    localStorage.setItem('textsUser', JSON.stringify(texts));

    this.router.navigate(['/']);
  }

  validateRewriteData(): void {
    if (!this.valueText || this.valueText.length === 0) {
      this.showError('Текст не может быть пустым!');
      return;
    } else if (this.valueText && this.valueText.length !== 0) {
      this.errorText = '';
      this.error = false;

      this.rewriteData(this.valueText);
    }
  }
}
