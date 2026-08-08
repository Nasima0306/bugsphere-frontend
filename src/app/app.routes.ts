import { Routes } from '@angular/router';
import { BugHistoryComponent } from './components/bug-history/bug-history';

import { Login } from './components/login/login';
import { Layout } from './components/layout/layout';
import { Dashboard } from './components/dashboard/dashboard';
import { Projects } from './components/projects/projects';
import { Bugs } from './components/bugs/bugs';
import { Comments } from './components/comments/comments';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'projects',
        component: Projects
      },
      {
        path: 'bugs',
        component: Bugs
      },
      {
        path: 'comments',
        component: Comments
      }
      ,{
  path: 'history/:id',
  component: BugHistoryComponent
}
    ]
  },


  {
    path: '**',
    redirectTo: 'login'
  }

];