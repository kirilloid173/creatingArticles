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
  positionMouseX = 0;
  positionMouseY = 0;
  positionPickerX = 0;
  positionPickerY = 0;
  hideColorPicker = true;
  constructor(private router: Router) {}

  freezeColorPicker() {}

  startShowColorPicker() {
    if (this.valueText.length) {
      setTimeout(() => {
        this.positionPickerX = this.positionMouseX;
        this.positionPickerY = this.positionMouseY;
        this.hideColorPicker = false;
      }, 500);
    }
  }

  getMousePosition(event: MouseEvent): void {
    this.positionMouseX = event.clientX;
    this.positionMouseY = event.clientY;
  }

  watchText(event: Event): void {
    this.valueText = (event.target as HTMLInputElement).value;
  }

  showError(errorText: string): void {
    this.errorText = errorText;
    this.error = true;
  }

  saveTextData(newText: string): void {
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
