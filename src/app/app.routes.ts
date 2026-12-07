import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProfileComponent } from './profile/profile.component';
import { QuestsComponent } from './quests/quests.component';
import { RoadmapsComponent } from './roadmaps/roadmaps.component';
import { RoadmapComponent } from './roadmap/roadmap.component';
import { TopicComponent } from './topic/topic.component';
import { ProgressComponent } from './progress/progress.component';
import { SubscribeComponent } from './subscribe/subscribe.component';
import { CourseComponent } from './course/course.component';
import { CoursesComponent } from './courses/courses.component';
import { LeaderboardComponent } from './leaderboard/leaderboard.component';
import { SupportComponent } from './support/support.component';
import { ProjectsComponent } from './projects/projects.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'quests', component: QuestsComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'progress', component: ProgressComponent },
  { path: 'roadmaps', component: RoadmapsComponent },
  { path: 'roadmaps/:id', component: RoadmapComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'courses/:id', component: CourseComponent },
  { path: 'courses/:id/view', component: TopicComponent},
  { path: 'courses/:id/explore', redirectTo: '/courses/:id/view'},
  { path: 'course/:id', component: RoadmapComponent },
  { path: 'subscribe', component: SubscribeComponent},
  { path: 'leaderboard', component: LeaderboardComponent},
  { path: 'support', component: SupportComponent },
  { path: '**', redirectTo: '' }
];
