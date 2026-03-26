import { inject, NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import { Login } from '../pages/login/login';
import { Register } from '../pages/register/register';
import { Home } from '../pages/home/home';
import { AuthService } from '../services/auth.service';
import { authGuard } from '../authGuard/auth-guard';

const redirectIfLogged = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoggedIn()
    ? router.createUrlTree(['/home'])
    : true;
};

const routes: Routes = [
  { path: 'login', component: Login, canActivate: [redirectIfLogged] },
  { path: 'register', component: Register, canActivate: [redirectIfLogged] },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }