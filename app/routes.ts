import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./routes/layouts/homelayout.tsx", [index("routes/home/index.tsx")]),
  layout("./routes/layouts/mainlayout.tsx", [
    route("properties", "routes/property/index.tsx"),
    route("properties/:id", "routes/property/details.tsx"),
    route("about", "routes/about/index.tsx"),
    route("agents", "routes/estateagents/index.tsx"),
    route("favorites", "routes/favorites/index.tsx"),
    route("cities", "routes/cities/index.tsx"),
    route("privacy", "routes/privacypolicy/index.tsx"),
    route("terms", "routes/termsofusage/index.tsx"),
  ]),
] satisfies RouteConfig;
