import { GlossaryTerm } from '../domain/model/glossary-term.entity';
import { GlossaryResponse, GlossaryTermResource } from './glossary-response';

/**
 * @summary Maps DinoFYI API resources (snake_case) to domain entities (camelCase).
 * @author Dhilsen Mallqui Vilca
 */
export class GlossaryAssembler {
  /**
   * Converts a single API resource into a domain entity.
   */
  static toEntity(resource: GlossaryTermResource): GlossaryTerm {
    const entity = new GlossaryTerm();
    entity.term = resource.term ?? '';
    entity.slug = resource.slug ?? '';
    entity.definition = resource.definition ?? '';
    entity.category = resource.category ?? '';
    entity.categoryName = resource.category_name ?? '';
    entity.relatedDinosaurs = resource.related_dinosaurs ?? [];
    entity.isPublished = resource.is_published ?? false;
    entity.metaDescription = resource.meta_description ?? '';
    entity.createdAt = resource.created_at ?? '';
    entity.updatedAt = resource.updated_at ?? '';
    return entity;
  }

  /**
   * Converts a paginated glossary response into entities.
   */
  static toEntitiesFromResponse(response: GlossaryResponse): GlossaryTerm[] {
    return (response.results ?? []).map((r) => GlossaryAssembler.toEntity(r));
  }
}

