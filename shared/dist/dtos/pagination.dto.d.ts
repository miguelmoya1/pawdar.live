export type PaginationMeta = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};
export type PaginatedResponse<T> = {
    data: T[];
    meta: PaginationMeta;
};
export type PaginationQuery = {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
};
//# sourceMappingURL=pagination.dto.d.ts.map