import { inject, NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import { Login } from '../pages/login/login';
import { Register } from '../pages/register/register';
import { Home } from '../pages/home/home';
import { AuthService } from '../services/auth.service';
import { authGuard } from '../authGuard/auth-guard';
import { LandingPage } from '../pages/landing-page/landing-page';
import { SuccesPayment } from '../pages/succes-payment/succes-payment';
import { CancelPayment } from '../pages/cancel-payment/cancel-payment';
import { Download } from '../pages/download/download';
import { ArmyDetail } from '../pages/army-detail/army-detail';
import { ViewAllArmies } from '../pages/view-all-armies/view-all-armies';


const redirectIfLogged = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoggedIn()
    ? router.createUrlTree(['/home'])
    : true;
};

const routes: Routes = [
  { path: 'landingPage', component: LandingPage },
  { path: 'login', component: Login, canActivate: [redirectIfLogged] },
  { path: 'register', component: Register, canActivate: [redirectIfLogged] },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'success-payment', component: SuccesPayment },
  { path: 'cancel-payment', component: CancelPayment },
  { path: 'download', component: Download },
  { path: 'army-details/:id', component: ArmyDetail, canActivate: [authGuard] },
  { path: 'view-all-armies', component: ViewAllArmies, canActivate: [authGuard] },
  { path: '', redirectTo: 'landingPage', pathMatch: 'full' },
  { path: '**', redirectTo: 'landingPage' }
];

RouterModule.forRoot(routes, {
  anchorScrolling: 'enabled',
  scrollPositionRestoration: 'enabled'
})

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})



export class AppRoutingModule {

}