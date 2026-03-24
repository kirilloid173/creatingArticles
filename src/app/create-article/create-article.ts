import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-article',
  imports: [RouterLink],
  templateUrl: './create-article.html',
  styleUrl: './create-article.css',
})
export class CreateArticle {
  valueText = '';
  error = false;
  errorText = '';
  constructor(private router: Router) {}

  watchText(event: Event): void {
    this.valueText = (event.target as HTMLInputElement).value;
  }

  showError(errorText: string): void {
    this.errorText = errorText;
    this.error = true;
  }

  saveTextData(newText: string) {
    const localData = localStorage.getItem('textsUser');
    let texts = localData ? JSON.parse(localData) : [];

    const newItem = {
      id: Date.now(),
      value: newText,
    };

    texts.push(newItem);

    localStorage.setItem('textsUser', JSON.stringify(texts));

    this.router.navigate(['/']);
  }

  validateData(): void {
    if (!this.valueText || this.valueText.length === 0) {
      this.showError('Текст не может быть пустым!');
      return;
    } else if (this.valueText && this.valueText.length !== 0) {
      this.errorText = '';
      this.error = false;

      this.saveTextData(this.valueText);
    }
  }
}
