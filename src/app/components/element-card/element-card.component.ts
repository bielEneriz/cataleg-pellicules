import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ElementCataleg } from '../../models/element.model';
import { PreferitsService } from '../../serveis/preferits.service';

@Component({
  selector: 'app-element-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './element-card.component.html',
  styleUrls: ['./element-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ElementCardComponent {
  @Input({ required: true }) element!: ElementCataleg;

  constructor(public preferitsService: PreferitsService) {}

  togglePreferit(): void {
    if (this.preferitsService.esPreferit(this.element.id)) {
      this.preferitsService.eliminarPreferit(this.element.id);
    } else {
      this.preferitsService.afegirPreferit(this.element);
    }
  }

  get esPreferit(): boolean {
    return this.preferitsService.esPreferit(this.element.id);
  }
}