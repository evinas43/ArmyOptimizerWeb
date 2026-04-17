import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-army-detail',
  templateUrl: './army-detail.html',
  styleUrl: './army-detail.css',
  standalone: false,
})
export class ArmyDetail implements OnInit {

  armyId!: number;

  constructor(private route: ActivatedRoute) { }

  async ngOnInit() {
  }
}
