import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { ElementService } from '../../serveis/element.service';
import { ElementCardComponent } from '../../components/element-card/element-card.component';
import { FormulariCercaComponent } from '../../components/formulari-cerca/formulari-cerca.component';
import { ElementCataleg } from '../../models/element.model';

@Component({
  selector: 'app-cataleg-page',
  standalone: true,
  imports: [CommonModule, ElementCardComponent, FormulariCercaComponent, ScrollingModule],
  templateUrl: './cataleg-page.component.html',
  styleUrls: ['./cataleg-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CatalegPageComponent implements OnInit {
  elementsVirtualitzats: ElementCataleg[] = Array.from({ length: 50 }, (_, i) => ({
    id: `virtual-${i}`,
    titol: `Pel·lícula ${i + 1}`,
    descripcio: 'Descripció de prova',
    categoria: 'Drama',
    preu: 9.99,
    imatgeUrl: '',
    esPopular: false,
    unitats: 10,
    notes: []
  }));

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