import { ChildrenPros } from "../../types";

export const EmptyLayout: React.FC<ChildrenPros> = ({
  children,
}: ChildrenPros) => {
  return <div>{children}</div>;
};
