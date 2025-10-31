import { ChildrenPros } from "../types";
import { useAuthStore } from "../store/use-auth.store";
import { ForbiddenPage } from "../page/common/forbiddenPage";

export const PrivateRoute: React.FC<ChildrenPros> = ({ children }) => {
  const identity = useAuthStore((s) => s.identity);
  if (!identity) {
    return <ForbiddenPage />;
  }
  return children;
};
