import { Route, Routes } from "react-router-dom";
import { RouteType } from "../types";
import { PrivateRoute } from "./PrivateRoute";
import {
  MainLayout,
  NotFoundPage,
  EmptyLayout,
  DashboardPage,
  RedirectPage,
  CategoryPage,
  AuthorPage,
  ProductPage,
  LoginPage,
  ChatPage,
} from "../page";
import { SupplierPage } from "../page/supplier";
import { PublisherPage } from "../page/publisher";
import { InventoryPage } from "../page/inventory";
import { AccountPage } from "../page/account";

const public_routes = [
  { path: "/", Page: RedirectPage, Layout: MainLayout },
  { path: "/login", Page: LoginPage, Layout: EmptyLayout },
];
function PublicRoutes(routes: Array<RouteType>) {
  return routes.map((route: RouteType, index) => {
    const { Page, Layout, path } = route;
    return (
      <Route
        key={index}
        path={path}
        element={
          <Layout>
            <Page />
          </Layout>
        }
      ></Route>
    );
  });
}

const private_routes = [
  { path: "/chat", Page: ChatPage, Layout: MainLayout },
  { path: "/dashboard", Page: DashboardPage, Layout: MainLayout },
  { path: "/account", Page: AccountPage, Layout: MainLayout },
  { path: "/category", Page: CategoryPage, Layout: MainLayout },
  { path: "/supplier", Page: SupplierPage, Layout: MainLayout },
  { path: "/publisher", Page: PublisherPage, Layout: MainLayout },
  { path: "/inventory", Page: InventoryPage, Layout: MainLayout },
  { path: "/author", Page: AuthorPage, Layout: MainLayout },
  { path: "/product", Page: ProductPage, Layout: MainLayout },
  { path: "/*", Page: NotFoundPage, Layout: EmptyLayout },
];

function PrivateRoutes(routes: Array<RouteType>) {
  return routes.map((route: RouteType, index) => {
    const { Page, Layout, path } = route;
    return (
      <Route
        key={index}
        path={path}
        element={
          <PrivateRoute>
            <Layout>
              <Page />
            </Layout>
          </PrivateRoute>
        }
      ></Route>
    );
  });
}

export default function LNHHStoreRouter() {
  return (
    <Routes>
      {PrivateRoutes(private_routes)}
      {PublicRoutes(public_routes)}
    </Routes>
  );
}
