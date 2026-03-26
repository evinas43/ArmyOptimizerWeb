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


//primeng theme toasts
import { provideAnimations } from '@angular/platform-browser/animations';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { CreateArmyOptimizationCard } from './components/create-army-optimization-card/create-army-optimization-card';
import { ArmyList } from './components/army-list/army-list';
import { Home } from './pages/home/home';
import { HomeHeader } from './components/home-header/home-header';
import { WelcomeMessage } from './components/welcome-message/welcome-message';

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
    WelcomeMessage


  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    ToastModule,
    BrowserAnimationsModule,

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
    }

  ],
  bootstrap: [App]
})
export class AppModule { }