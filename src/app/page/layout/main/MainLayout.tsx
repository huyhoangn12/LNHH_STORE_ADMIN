import { ChildrenPros } from "../../../types";
import { Header } from "./header";
import { NavBar } from "./NavBar";

export const MainLayout: React.FC<ChildrenPros> = ({ children }) => {
  return (
    <>
      <NavBar />
      <section className="main_content dashboard_part large_header_bg">
        <Header />
        <div className="main_content_iner overly_inner ">
          <div className="container-fluid p-0 ">{children}</div>
        </div>
      </section>
    </>
  );
};
