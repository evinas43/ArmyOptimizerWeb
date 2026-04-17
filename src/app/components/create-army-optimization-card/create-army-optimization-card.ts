import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-army-optimization-card',
  templateUrl: './create-army-optimization-card.html',
  styleUrl: './create-army-optimization-card.css',
  standalone: false,
})
export class CreateArmyOptimizationCard {

  constructor(private router:Router) { }
  
   async DownloadPage(){
    this.router.navigate(['/download']);
  }
}
