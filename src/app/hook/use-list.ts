import { useEffect, useState } from "react";
import axios from "../api/my-axios";
import { host } from "../constant";
import { StatusCodes } from "http-status-codes";
import { MetaData } from "../types";

type ListOptions<T> = {
  initials?: T[];
  queryString?: string;
  resource_path: string;
};
export const useList = <T>({
  initials = [],
  queryString = "",
  resource_path,
}: ListOptions<T>) => {
  const [resrcPath, setResrcPath] = useState<string>(resource_path);
  const [lists, setLists] = useState<T[]>(initials);
  const [metaData, setMetaData] = useState<MetaData | undefined>();

  const add = (field: T) =>
    setLists((prev) => {
      return [field, ...prev];
    });
  const push = (field: T) =>
    setLists((prev) => {
      return [...prev, field];
    });
  const remove = (predicate: (item: T) => boolean) =>
    setLists((prev) => prev.filter((item) => !predicate(item)));
  const find = (predicate: (item: T) => boolean) => {
    return lists.find((item) => predicate(item));
  };
  const findAndRemove = (predicate: (item: T) => boolean) =>
    setLists((prev) => prev.filter((item) => !predicate(item)));
  const findAndUpdate = (predicate: (item: T) => boolean, update_item: T) =>
    setLists((prev) =>
      prev.map((item) => (predicate(item) ? update_item : item))
    );

  const clear = () => setLists([]);

  useEffect(() => {
    if (!resrcPath) return;

    axios.get(`${host.BASE_URL}/${resrcPath}?${queryString}`).then((res) => {
      const data = res?.data;
      if (data?.status == StatusCodes.OK && data?.data?.items) {
        const { items, ...meta_data } = data?.data;
        setLists(items);
        setMetaData(meta_data);
      }
    });
  }, [queryString, resrcPath]);

  return {
    push,
    setResrcPath,
    lists,
    metaData,
    setLists,
    add,
    remove,
    find,
    findAndRemove,
    findAndUpdate,
    clear,
  };
};
