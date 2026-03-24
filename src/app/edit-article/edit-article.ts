import { Router, RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-edit-article',
  imports: [RouterLink],
  templateUrl: './edit-article.html',
  styleUrl: './edit-article.css',
})
export class EditArticle {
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

  articleId: number = 0;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.articleId = Number(this.route.snapshot.paramMap.get('id'));
    const localData = localStorage.getItem('textsUser');

    const texts = localData ? JSON.parse(localData) : [];

    const item = texts.find((item: any) => item.id === this.articleId);

    this.valueText = item ? item.value : '';
    this.editor.nativeElement.innerHTML = this.valueText;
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
}
