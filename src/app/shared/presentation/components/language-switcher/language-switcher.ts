import { Component } from '@angular/core';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

/**
 * @summary EN/ES language toggle for the UI using ngx-translate.
 * @author Dhilsen Mallqui Vilca
 */
@Component({
  selector: 'app-language-switcher',
  imports: [MatButtonToggleGroup, MatButtonToggle, TranslatePipe],
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css',
})
export class LanguageSwitcher {
  /** Current selected language code. */
  currentLang = 'en';

  /** Supported language options. */
  languages = ['en', 'es'];

  constructor(private readonly translate: TranslateService) {
    this.translate.setDefaultLang('en');
    this.currentLang = this.translate.currentLang || this.translate.defaultLang || 'en';
    this.translate.use(this.currentLang);
  }

  useLanguage(language: string): void {
    this.currentLang = language;
    this.translate.use(language);
  }
}
