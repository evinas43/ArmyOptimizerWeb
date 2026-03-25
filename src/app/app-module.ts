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


//primeng things
import { ToastModule } from 'primeng/toast';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MessageService } from 'primeng/api';

//primeng theme toasts
import { provideAnimations } from '@angular/platform-browser/animations';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';

@NgModule({
  declarations: [
    App,
    Logincomp,
    Login,
    Register,
    RegisterComp,
    
    
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    ToastModule,
    BrowserAnimationsModule,
    
    
  ],
  providers:[
    MessageService,
    provideAnimations(),
    providePrimeNG({
        theme:{
            preset:Aura
        }
    })

  ],
  bootstrap: [App]
})
export class AppModule {}