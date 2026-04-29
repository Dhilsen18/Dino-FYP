import { computed, inject, Injectable, signal } from '@angular/core';
import { GlossaryTerm } from '../domain/model/glossary-term.entity';
import { GlossaryApi } from '../infrastructure/glossary-api';

/**
 * @summary Signal-based state management for glossary terms view.
 * @author Dhilsen Mallqui Vilca
 */
@Injectable({ providedIn: 'root' })
export class GlossaryStore {
  /** Mutable signal containing loaded glossary entities. */
  private readonly termsSignal = signal<GlossaryTerm[]>([]);

  /** Mutable signal indicating load state. */
  private readonly loadingSignal = signal(false);

  /** Translation key for an error message (empty string means no error). */
  private readonly errorSignal = signal('');

  /** API gateway dependency. */
  private readonly glossaryApi = inject(GlossaryApi);

  /** Read-only reactive glossary collection. */
  readonly terms = computed(() => this.termsSignal());

  /** Read-only loading state. */
  readonly loading = computed(() => this.loadingSignal());

  /** Read-only error key. */
  readonly error = computed(() => this.errorSignal());

  /**
   * Loads glossary terms from the API (first page).
   */
  loadGlossary(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set('');

    this.glossaryApi.getGlossaryTerms().subscribe({
      next: (terms) => {
        this.termsSignal.set(terms);
        this.loadingSignal.set(false);
      },
      error: (err) => {
        // Minimal diagnostic for development; UI still shows a friendly message.
        // eslint-disable-next-line no-console
        console.error('Glossary API error', err);
        this.errorSignal.set('glossary.error');
        this.loadingSignal.set(false);
      },
    });
  }
}

