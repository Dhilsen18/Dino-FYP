import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { GlossaryTerm } from '../domain/model/glossary-term.entity';
import { GlossaryAssembler } from './glossary-assembler';
import { GlossaryResponse } from './glossary-response';

/**
 * @summary HTTP gateway for DinoFYI glossary terms.
 * @author Dhilsen Mallqui Vilca
 */
@Injectable({ providedIn: 'root' })
export class GlossaryApi {
  /** Base endpoint for glossary listing. */
  private readonly endpoint = 'https://dinofyi.com/api/v1/glossary/';

  /** HTTP client instance for remote requests. */
  private readonly http = inject(HttpClient);

  /**
   * Fetches a single page of glossary terms.
   */
  getGlossaryPage(url: string = this.endpoint): Observable<GlossaryResponse> {
    return this.http.get<GlossaryResponse>(url);
  }

  /**
   * Fetches the first page of glossary terms.
   *
   * Note: Loading all pages at once may trigger rate-limits in some networks.
   */
  getGlossaryTerms(): Observable<GlossaryTerm[]> {
    return this.getGlossaryPage(this.endpoint).pipe(
      map((response) => GlossaryAssembler.toEntitiesFromResponse(response)),
      map((terms) => terms.filter((t) => t.slug && t.term)),
    );
  }
}

