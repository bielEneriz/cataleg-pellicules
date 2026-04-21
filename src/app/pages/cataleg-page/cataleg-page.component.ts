import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ElementService } from '../../serveis/element.service';
import { ElementCardComponent } from '../../components/element-card/element-card.component';
import { FormulariCercaComponent } from '../../components/formulari-cerca/formulari-cerca.component';

@Component({
  selector: 'app-cataleg-page',
  standalone: true,
  imports: [CommonModule, ElementCardComponent, FormulariCercaComponent],
  templateUrl: './cataleg-page.component.html',
  styleUrls: ['./cataleg-page.component.scss']
})
export class CatalegPageComponent implements OnInit {

  constructor(public elementService: ElementService) {}

  ngOnInit(): void {
    this.elementService.obtenirPopulars();
  }

  onCerca(terme: string): void {
    this.elementService.cercar(terme);
  }

  reintentar(): void {
    this.elementService.obtenirPopulars();
  }
}
