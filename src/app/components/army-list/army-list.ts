import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ArmyService } from '../../services/army-service';

@Component({
  selector: 'app-army-list-component',
  templateUrl: './army-list.html',
  styleUrl: './army-list.css',
  standalone: false,
})

export class ArmyList implements OnInit {

  armies: any[] = [];

  constructor(private armyService: ArmyService,private cdr: ChangeDetectorRef) { }

  async ngOnInit(){
    await this.loadArmies();
  }

  async loadArmies() {
  try {
    const res = await this.armyService.getArmies();

    this.armies = res
      .sort((a: any, b: any) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 4);
       this.cdr.detectChanges();

  } catch (err) {
    console.error(err);
  }
  }
}

