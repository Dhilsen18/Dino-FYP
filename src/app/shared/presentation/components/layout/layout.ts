import { AfterViewInit, Component, inject } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { TranslatePipe } from '@ngx-translate/core';
import { GlossaryStore } from '../../../../glossary/application/glossary.store';
import { GlossaryList } from '../../../../glossary/presentation/components/glossary-list/glossary-list';
import { DinoFYIBrandResource } from '../../../infrastracture/DinoFLY.resources';
import { Footer } from '../footer/footer';
import { LanguageSwitcher } from '../language-switcher/language-switcher';

@Component({
  selector: 'app-layout',
  imports: [MatToolbar, TranslatePipe, LanguageSwitcher, GlossaryList, Footer],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements AfterViewInit {
  /**
   * @summary Glossary store managing UI state.
   * @author Dhilsen Mallqui Vilca
   */
  private readonly store = inject(GlossaryStore);

  /** Reactive glossary terms projection. */
  protected readonly terms = this.store.terms;

  /** Reactive loading flag projection. */
  protected readonly loading = this.store.loading;

  /** Reactive error projection. */
  protected readonly error = this.store.error;

  /** Brand logo URL for toolbar. */
  protected readonly logoUrl = DinoFYIBrandResource.logoUrl;

  /**
   * Loads glossary terms after component view initialization.
   */
  ngAfterViewInit(): void {
    this.store.loadGlossary();
  }
}
