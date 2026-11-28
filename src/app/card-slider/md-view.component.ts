  import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import type { MDX } from '../../types/mdx';

@Component({
  selector: 'app-md-view',
  standalone: true,
  template: `<div class="md-content" [innerHTML]="renderedContent"></div>`,
  styles: [`
    :host {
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
export class MdViewComponent implements OnChanges {
  @Input({ required: true }) data!: string;

  renderedContent = '';
  mdx: MDX | null = window.MDX;

  async ngOnChanges(changes: SimpleChanges): Promise<void> {
    
    if (changes['data']) {
       let mdjson = (await Firebase.read("markdowns", this.data)).data?.[0] || null;
      if(mdjson==null){
        this.renderedContent = "<p>Error: Content not found for id: " + this.data + "</p>";
        return;
      }
      if(this.mdx != null) {
        this.renderedContent = this.mdx.renderPreview(mdjson["content"], 'pdf', 'elevate');
      } else {
        this.renderedContent = "<p>Error: Content Loading for id: " + this.data + "</p>";
      }
    }
  }
}
