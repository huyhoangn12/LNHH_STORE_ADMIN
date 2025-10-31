export type TableType<T> = {
  objectList: Array<T>;
  OnEdit: (object: T) => void;
  OnDelete: (object: T) => void;
  OnActiveChange?: (id: string, is_active: boolean) => void;
  isLoading?: boolean;
};
