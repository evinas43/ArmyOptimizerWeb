import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArmyService } from '../../services/army-service';
import { TROOP_IMAGES, HERO_IMAGES, PET_IMAGES, SIEGE_IMAGES, SPELL_IMAGES } from '../../lib/game-images';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-army-detail-component',
  templateUrl: './army-detail-component.html',
  styleUrl: './army-detail-component.css',
  standalone: false,
})
export class ArmyDetailComponent implements OnInit {

  army: any = null;
  loading = true;

  constructor(private armyService: ArmyService, private route: ActivatedRoute,private router: Router, private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.loadArmy(Number(id));
    }
  }


  async loadArmy(id: number) {
    this.loading = true;

    try {
      this.army = await this.armyService.getArmyById(id);
      console.log('ARMY LOADED:', this.army);

      this.cdr.detectChanges(); 
    } finally {
      this.loading = false;
    }
  }

  getTroopImage(name: string) {
    return TROOP_IMAGES[name] || 'assets/default.png';
  }

  getHeroImage(name: string) {
    return HERO_IMAGES[name] || 'assets/default.png';
  }

  getPetImage(name: string) {
    return PET_IMAGES[name] || 'assets/default.png';
  }

  getSpellImage(name: string) {
    return SPELL_IMAGES[name] || 'assets/default.png';
  }

  getSiegeImage(name: string) {
    return SIEGE_IMAGES[name] || 'assets/default.png';
  }


  getTotalTroops() {
    return this.army?.troops?.reduce((a: number, t: any) => a + t.quantity, 0) || 0;
  }

  getTotalSpells() {
    return this.army?.spells?.reduce((a: number, s: any) => a + s.quantity, 0) || 0;
  }

  getTotalSiege() {
    return this.army?.siegeMachines?.reduce((a: number, s: any) => a + s.quantity, 0) || 0;
  }

  async goBack(){
    this.router.navigate(['/home']);
  }
}
