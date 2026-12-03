import { Outlet } from "react-router";

const mainlayout = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-8 ">
      <Outlet />
    </section>
  );
};

export default mainlayout;
