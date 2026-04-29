/**
 * @summary API request/response resources for DinoFYI Glossary endpoint.
 * @author Dhilsen Mallqui Vilca
 */

/**
 * @summary Raw glossary term payload as returned by DinoFYI API (snake_case fields).
 * @author Dhilsen Mallqui Vilca
 */
export interface GlossaryTermResource {
  term: string;
  slug: string;
  definition: string;
  category: string;
  category_name: string;
  related_dinosaurs: string[];
  is_published: boolean;
  meta_description: string;
  created_at: string;
  updated_at: string;
}

/**
 * @summary Paginated glossary response wrapper from the DinoFYI API.
 * @author Dhilsen Mallqui Vilca
 */
export interface GlossaryResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: GlossaryTermResource[];
}

