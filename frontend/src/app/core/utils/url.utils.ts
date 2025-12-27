import { PaginationQuery } from '@pawdar/shared';

export function buildPaginatedUrl(base: string, query: PaginationQuery): string {
  const params = new URLSearchParams();
  if (query.page) params.set('page', String(query.page));
  if (query.limit) params.set('limit', String(query.limit));
  if (query.search) params.set('search', query.search);
  if (query.sortBy) params.set('sortBy', query.sortBy);
  if (query.sortOrder) params.set('sortOrder', query.sortOrder);
  const queryString = params.toString();
  return queryString ? `${base}?${queryString}` : base;
}
