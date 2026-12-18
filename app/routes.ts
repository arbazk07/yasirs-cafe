import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("menu", "routes/menu.tsx"),
  route("about", "routes/about.tsx"),
  route("gallery", "routes/gallery.tsx"),
  route("reviews", "routes/reviews.tsx"),
  route("locations", "routes/locations.tsx"),
  route("order", "routes/order.tsx"),
  route("contact", "routes/contact.tsx"),
] satisfies RouteConfig;
