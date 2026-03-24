import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowArticles } from './show-articles';

describe('ShowArticles', () => {
  let component: ShowArticles;
  let fixture: ComponentFixture<ShowArticles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowArticles],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowArticles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
