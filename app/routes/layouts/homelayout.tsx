import { Outlet } from "react-router";
import type { Route } from "../about/+types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Abode | Welcome" },
    { name: "description", content: "Welcome to Abode Real Estate" },
  ];
}

const HomeLayout = () => {
  return (
    <section className="w-full mx-auto px  ">
      <Outlet />
    </section>
  );
};

export default HomeLayout;
