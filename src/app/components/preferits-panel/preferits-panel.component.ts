import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { PreferitsService } from '../../serveis/preferits.service';
import { ElementCataleg } from '../../models/element.model';

@Component({
  selector: 'app-preferits-panel',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './preferits-panel.component.html',
  styleUrls: ['./preferits-panel.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PreferitsPanelComponent implements OnInit {
  formularis: { [id: string]: FormGroup } = {};

  constructor(private fb: FormBuilder, public preferitsService: PreferitsService) {}

  ngOnInit(): void {
    this.preferitsService.preferits().forEach(element => {
      this.inicialitzarFormulari(element);
    });
  }

  private inicialitzarFormulari(element: ElementCataleg): void {
    const notesControls = (element.notes ?? []).map(nota =>
      this.fb.control(nota, [Validators.required, Validators.minLength(3)])
    );
    this.formularis[element.id] = this.fb.group({
      notes: this.fb.array(notesControls)
    });
  }

  getNotes(id: string): FormArray {
    return this.formularis[id]?.get('notes') as FormArray;
  }

  assegurarFormulari(element: ElementCataleg): void {
    if (!this.formularis[element.id]) {
      this.inicialitzarFormulari(element);
    }
  }

  afegirNota(element: ElementCataleg): void {
    this.assegurarFormulari(element);
    this.getNotes(element.id).push(
      this.fb.control('', [Validators.required, Validators.minLength(3)])
    );
  }

  eliminarNota(elementId: string, index: number): void {
    this.getNotes(elementId).removeAt(index);
    this.guardarNotes(elementId);
  }

  guardarNotes(elementId: string): void {
    const notes = this.getNotes(elementId).value as string[];
    this.preferitsService.actualitzarNotes(elementId, notes);
  }

  eliminarPreferit(id: string): void {
    delete this.formularis[id];
    this.preferitsService.eliminarPreferit(id);
  }
}