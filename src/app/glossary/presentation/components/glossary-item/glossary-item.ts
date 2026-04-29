import { DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { GlossaryTerm } from '../../../domain/model/glossary-term.entity';

/**
 * @summary Card component that renders one DinoFYI glossary term.
 * @author Dhilsen Mallqui Vilca
 */
@Component({
  selector: 'app-glossary-item',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatIcon,
    TranslatePipe,
    DatePipe,
  ],
  templateUrl: './glossary-item.html',
  styleUrl: './glossary-item.css',
})
export class GlossaryItem {
  /** Glossary term data to render. */
  @Input({ required: true }) term!: GlossaryTerm;

  constructor(private readonly translate: TranslateService) {}

  /**
   * Opens the glossary term page on DinoFYI in a new tab.
   */
  openExploreMore(): void {
    window.open(this.term.websiteUrl, '_blank', 'noopener,noreferrer');
  }

  /**
   * Shares the glossary term URL using Web Share API or clipboard fallback.
   */
  async shareTerm(): Promise<void> {
    const url = this.term.websiteUrl;
    const title = this.term.term;

    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        return;
      }
    } finally {
      // Intentionally no UI toast; requirements only mandate share/copy capability.
    }
  }

  /**
   * Builds an accessible label for the card container.
   */
  get ariaLabel(): string {
    const lang = (this.translate.currentLang || this.translate.defaultLang || 'en').toUpperCase();
    return `${this.term.term} (${lang})`;
  }
}

