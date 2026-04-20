import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { Logincomp } from './components/login/login';
import { Login } from './pages/login/login';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './modules/app-routing-module';
import { Register } from './pages/register/register';
import { RegisterComp } from './components/register/register';
import { HttpClientModule } from '@angular/common/http';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './services/auth-interceptor';

//primeng things
import { ToastModule } from 'primeng/toast';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MessageService } from 'primeng/api';
import { GalleriaModule } from 'primeng/galleria';
import { MenuModule } from 'primeng/menu';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';



//primeng theme toasts
import { provideAnimations } from '@angular/platform-browser/animations';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';

//import components and pages
import { CreateArmyOptimizationCard } from './components/create-army-optimization-card/create-army-optimization-card';
import { ArmyList } from './components/army-list/army-list';
import { Home } from './pages/home/home';
import { HomeHeader } from './components/home-header/home-header';
import { WelcomeMessage } from './components/welcome-message/welcome-message';
import { NavbarComponent } from './components/landingpage/navbar/navbar';
import { LandingPage } from './pages/landing-page/landing-page';
import { OptimizerPreview } from "./components/landingpage/optimizer-preview/optimizer-preview";
import { Features } from './components/landingpage/features/features';
import { HowItWorks } from './components/landingpage/how-it-works/how-it-works';
import { AnalyticsPreview } from './components/landingpage/analytics-preview/analytics-preview';
import { Pricing } from './components/landingpage/pricing/pricing';
import { ReadyToDominate } from './components/landingpage/ready-to-dominate/ready-to-dominate';
import { LandingFooter } from './components/landingpage/footer/footer';
import { SuccesPayment } from './pages/succes-payment/succes-payment';
import { SuccesPaymentComponent } from './components/succes-payment-component/succes-payment-component';
import { CancelPayment } from './pages/cancel-payment/cancel-payment';
import { CancelPaymentComponent } from './components/cancel-payment-component/cancel-payment-component';
import { DesktopApp } from './components/landingpage/desktop-app/desktop-app';
import { Download } from './pages/download/download';
import { DownloadSelection } from './components/download-selection/download-selection';
import { ArmyDetailComponent } from './components/army-detail-component/army-detail-component';
import { ArmyDetail } from './pages/army-detail/army-detail';
import { ViewAllArmies } from './pages/view-all-armies/view-all-armies';
import { ViewAllArmiesComponent } from './components/view-all-armies-component/view-all-armies-component';
import { UserBalanceComponent } from "./components/user-balance-component/user-balance-component";
import { UserPaymentHistory } from './components/user-payment-history/user-payment-history';


@NgModule({
  declarations: [
    App,
    Logincomp,
    Login,
    Register,
    RegisterComp,
    Home,
    CreateArmyOptimizationCard,
    ArmyList,
    HomeHeader,
    WelcomeMessage,
    LandingPage,
    NavbarComponent,
    OptimizerPreview,
    Features,
    HowItWorks,
    AnalyticsPreview,
    Pricing,
    ReadyToDominate,
    LandingFooter,
    SuccesPayment,
    SuccesPaymentComponent,
    CancelPayment,
    CancelPaymentComponent,
    DesktopApp,
    Download,
    DownloadSelection,
    ArmyDetail,
    ArmyDetailComponent,
    ViewAllArmies,
    ViewAllArmiesComponent,
    UserBalanceComponent,
    UserPaymentHistory
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    ToastModule,
    BrowserAnimationsModule,
    GalleriaModule,
    MenuModule,
    ButtonModule,
    DialogModule,
],
  providers: [
    MessageService,
    provideAnimations(),
    providePrimeNG({
      theme: {
        preset: Aura
      }
    }),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },


  ],
  bootstrap: [App]
})
export class AppModule { }