import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'about' },

  {
    path: 'about',
    loadComponent: () =>
      import('./components/about/about.component').then(m => m.AboutComponent),
  },
  {
    path: 'stack',
    loadComponent: () =>
      import('./components/stack/stack.component').then(m => m.StackComponent),
  },
  {
    path: 'experience',
    loadComponent: () =>
      import('./components/experience/experience.component').then(m => m.ExperienceComponent),
  },
  {
    path: 'learning',
    loadComponent: () =>
      import('./components/learning/learning.component').then(m => m.LearningComponent),
  },
  {
    path: 'feedbacks',
    loadComponent: () =>
      import('./components/feedbacks/feedbacks.component').then(m => m.FeedbacksComponent),
  },
  {
    path: 'goals',
    loadComponent: () =>
      import('./components/goals/goals.component').then(m => m.GoalsComponent),
  },

  { path: '**', redirectTo: 'about' },
];
