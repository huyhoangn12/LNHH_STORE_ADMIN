import { useCallback, useMemo, useState } from "react";
type FilterOperator = "=" | "!=" | ">=" | "<=" | ">" | "<";
type LogicalOperator = "$or" | "$and";
type FilterCondition = Record<string, any>;
type FilterValue = string | number | Array<string | number> | boolean;

type FilterItem = {
  key: string;
  operator: FilterOperator;
  value: FilterValue;
};

type PageQuery = {
  sort?: string[] | string;
  limit?: number;
  page?: number;
};

export type QueryOptions = {
  filters: FilterItem[];
  pageQuery: PageQuery;
};

export const useQuery = (options: QueryOptions) => {
  const [query, setQuery] = useState<PageQuery>(options.pageQuery);
  const [filters, setFilters] = useState<FilterItem[]>(options.filters);
  const [_, setReloadKey] = useState(0);
  const refresh = useCallback(() => {
    setReloadKey((prev) => prev + 1); // tăng key => re-render
  }, []);
  const addFilter = useCallback(
    (key: string, operator: FilterOperator, value: FilterValue) => {
      setFilters((prev) => {
        // Remove old filter with the same key + operator
        const filtered = prev.filter(
          (f) => !(f.key === key && f.operator === operator)
        );
        return [...filtered, { key, operator, value }];
      });
    },
    []
  );

  const addLogicalFilter = useCallback(
    (operator: LogicalOperator, conditions: FilterCondition[]) => {
      setFilters((prev) => ({
        ...prev,
        [operator]: conditions,
      }));
    },
    []
  );

  const removeFilter = useCallback((key: string) => {
    setFilters((prev) => prev.filter((f) => f.key !== key));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters([]);
  }, []);

  const toQueryString = useCallback(() => {
    return filters
      .map((f) => {
        const val = Array.isArray(f.value) ? f.value.join(",") : f.value;
        return `${f.key}${f.operator}${val}`;
      })
      .join("&");
  }, [filters]);

  //Update toàn bộ query
  const updateQuery = useCallback((newQuery: Partial<QueryOptions>) => {
    setQuery((prev) => ({ ...prev, ...newQuery }));
  }, []);

  const updateSort = useCallback((newSort: string[] | string) => {
    setQuery((prev) => ({ ...prev, sort: newSort }));
  }, []);

  const updatePage = useCallback((newPage: number) => {
    setQuery((prev) => ({ ...prev, page: newPage }));
  }, []);

  const updateLimit = useCallback((newLimit: number) => {
    setQuery((prev) => ({ ...prev, limit: newLimit }));
  }, []);

  const resetQuery = useCallback(() => {
    setQuery(options.pageQuery);
    setFilters(options.filters);
  }, [options]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    // Thêm sort
    if (query.sort) {
      params.append(
        "sort",
        Array.isArray(query.sort) ? query.sort.join(",") : query.sort
      );
    }

    // Thêm page & limit
    if (query.page) {
      params.append("page", String(query.page));
    }

    if (query.limit) {
      params.append("limit", String(query.limit));
    }

    const filter_string = toQueryString();
    if (filter_string) {
      return params.toString() + "&" + filter_string;
    }
    return params.toString();
  }, [options]);

  return {
    refresh,
    query,
    queryString,
    setQuery,
    updateQuery,
    updateSort,
    updatePage,
    updateLimit,
    resetQuery,
    filters,
    addFilter,
    addLogicalFilter,
    removeFilter,
    clearFilters,
    toQueryString,
  };
};
