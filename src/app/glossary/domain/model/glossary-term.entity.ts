/**
 * @summary Glossary term domain entity for DinoFYI.
 * @author Dhilsen Mallqui Vilca
 */
export class GlossaryTerm {
  /** Visible title of the glossary entry. */
  term = '';

  /** URL slug used by DinoFYI website. */
  slug = '';

  /** Short definition shown as subtitle. */
  definition = '';

  /** Internal category slug from the API (kebab-case). */
  category = '';

  /** Human-friendly category label from the API. */
  categoryName = '';

  /** Related dinosaur slugs from the API. */
  relatedDinosaurs: string[] = [];

  /** Whether the term is published. */
  isPublished = false;

  /** SEO meta description. */
  metaDescription = '';

  /** ISO timestamp when term was created. */
  createdAt = '';

  /** ISO timestamp when term was last updated. */
  updatedAt = '';

  /**
   * Builds the public DinoFYI website URL for this glossary term.
   */
  get websiteUrl(): string {
    return `https://dinofyi.com/glossary/${encodeURIComponent(this.slug)}/`;
  }
}

