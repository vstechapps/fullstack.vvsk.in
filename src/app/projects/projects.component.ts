import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../app.models';
import { ExplorePremiumComponent } from '../explore-premium/explore-premium.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgIf, NgFor, NgClass, RouterLink, ExplorePremiumComponent],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  projects: Project[] = [];
  errorMessage = '';
  hasLoaded = false;

  constructor() {
    void this.load();
  }

  async load(): Promise<void> {
    Loader.show();
    try {
      const docs = await Firebase.read('projects');
      this.projects = docs.data.map((doc) => Object.assign(new Project(), doc));
    } catch (error) {
      console.error('Failed to load projects', error);
      this.errorMessage = 'Unable to load projects right now. Please try again later.';
    } finally {
      this.hasLoaded = true;
      Loader.hide();
    }
  }
}
