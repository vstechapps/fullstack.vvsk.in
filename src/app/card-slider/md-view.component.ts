import { AfterViewChecked, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import type { MDX } from '../../types/mdx';

@Component({
  selector: 'app-md-view',
  standalone: true,
  template: `<div #content class="md-content" [innerHTML]="renderedContent" (scroll)="onContentScroll()"></div>`,
  styles: [`
    :host {
      display: block;
      height: 100%;
      min-height: 0;
    }

    .md-content {
      height: 100%;
      max-height: 100%;
      overflow: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
    }
  `]
})
export class MdViewComponent implements OnChanges, AfterViewChecked {
  @Input({ required: true }) data!: string;
  @Output() validated = new EventEmitter<boolean>();
  @ViewChild('content') private contentElement?: ElementRef<HTMLDivElement>;

  renderedContent = '';
  mdx: MDX | null = window.MDX;
  private contentReady = false;
  private hasValidated = false;

  async ngOnChanges(changes: SimpleChanges): Promise<void> {
    if (changes['data']) {
      this.contentReady = false;
      this.hasValidated = false;

      const mdjson = (await Firebase.read("markdowns", this.data)).data?.[0] || null;
      if (mdjson == null) {
        this.renderedContent = "<p>Error: Content not found for id: " + this.data + "</p>";
        this.contentReady = true;
        return;
      }
      if (this.mdx != null) {
        this.renderedContent = this.mdx.renderPreview(mdjson["content"], 'pdf', 'elevate');
      } else {
        this.renderedContent = "<p>Error: Content Loading for id: " + this.data + "</p>";
      }
      this.contentReady = true;
    }
  }

  ngAfterViewChecked(): void {
    this.checkIfAtBottom();
  }

  onContentScroll(): void {
    this.checkIfAtBottom();
  }

  private checkIfAtBottom(): void {
    const content = this.contentElement?.nativeElement;
    if (!this.contentReady || this.hasValidated || !content) {
      return;
    }

    if (content.scrollTop + content.clientHeight >= content.scrollHeight - 1) {
      this.hasValidated = true;
      this.validated.emit(true);
    }
  }
}
