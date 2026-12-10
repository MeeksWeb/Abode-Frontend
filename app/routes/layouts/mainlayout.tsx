import { Outlet } from "react-router";

const mainlayout = () => {
  return (
    <section className="max-w-8xl mx-auto p-6 md:p-26 mt-8 ">
      <Outlet />
    </section>
  );
};

export default mainlayout;
