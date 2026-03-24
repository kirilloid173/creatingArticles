import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-article',
  imports: [RouterLink],
  templateUrl: './create-article.html',
  styleUrl: './create-article.css',
})
export class CreateArticle {
  @ViewChild('editor', { static: true }) editor!: ElementRef<HTMLDivElement>;

  valueText = '';
  error = false;
  errorText = '';
  positionMouseX = 0;
  positionMouseY = 0;
  positionPickerX = 0;
  positionPickerY = 0;
  hideColorPicker = true;

  savedRange: Range | null = null;

  constructor(private router: Router) {}

  freezeColorPicker() {}

  startShowColorPicker() {
    if (this.valueText) {
      this.positionPickerX = this.positionMouseX;
      this.positionPickerY = this.positionMouseY;
      this.hideColorPicker = false;
    }
  }

  getMousePosition(event: MouseEvent): void {
    this.positionMouseX = event.clientX;
    this.positionMouseY = event.clientY;
  }

  watchText(event: Event): void {
    this.valueText = (event.target as HTMLDivElement).innerHTML;
  }

  saveSelection(): void {
    const selection = window.getSelection();

    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);

    if (this.editor.nativeElement.contains(range.commonAncestorContainer)) {
      this.savedRange = range.cloneRange();
    }
  }

  applyColor(event: MouseEvent, color: string): void {
    event.preventDefault();

    const selection = window.getSelection();
    if (!selection || !this.savedRange) return;

    selection.removeAllRanges();
    selection.addRange(this.savedRange);

    const range = selection.getRangeAt(0);
    if (range.collapsed) return;

    const span = document.createElement('span');
    span.style.color = color;

    const selectedContent = range.extractContents();
    span.appendChild(selectedContent);
    range.insertNode(span);

    this.valueText = this.editor.nativeElement.innerHTML;
    this.hideColorPicker = true;

    selection.removeAllRanges();
    this.savedRange = null;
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
