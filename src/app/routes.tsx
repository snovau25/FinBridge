import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Education } from "./pages/Education";
import { Simulation } from "./pages/Simulation";
import { Security } from "./pages/Security";
import { Programs } from "./pages/Programs";
import { Institutions } from "./pages/Institutions";
import { Settings } from "./pages/Settings";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "education", Component: Education },
      { path: "simulation", Component: Simulation },
      { path: "security", Component: Security },
      { path: "programs", Component: Programs },
      { path: "institutions", Component: Institutions },
      { path: "settings", Component: Settings },
    ],
  },
]);
