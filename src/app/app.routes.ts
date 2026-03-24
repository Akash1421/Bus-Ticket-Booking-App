import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { Header } from './pages/header/header';


export const routes: Routes = [
   {
    path:'',
    redirectTo:'header',
    pathMatch: 'full'
   },
   {
    path:'home-page',
    component: HomePage
   },
   {
    path: 'header',
    component: Header
   }
];
