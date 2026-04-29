import { Component, Input } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { GlossaryTerm } from '../../../domain/model/glossary-term.entity';
import { GlossaryItem } from '../glossary-item/glossary-item';

/**
 * @summary Displays glossary cards in a responsive two-column grid.
 * @author Dhilsen Mallqui Vilca
 */
@Component({
  selector: 'app-glossary-list',
  imports: [MatProgressSpinner, TranslatePipe, GlossaryItem],
  templateUrl: './glossary-list.html',
  styleUrl: './glossary-list.css',
})
export class GlossaryList {
  /** Terms to render. */
  @Input({ required: true }) terms: GlossaryTerm[] = [];

  /** Indicates whether data is loading. */
  @Input({ required: true }) loading = false;

  /** Error translation key. */
  @Input({ required: true }) error = '';
}

