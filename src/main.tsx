import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { startTelemetry } from "./lib/telemetry/start-telemetry";
import "./tokens/index.css";

/* Home ships in the first bundle; the other pages load when first visited, keeping the first paint light. */
const WorkIndex = lazy(() => import("./pages/WorkIndex").then((m) => ({ default: m.WorkIndex })));
const WorkDetail = lazy(() => import("./pages/WorkDetail").then((m) => ({ default: m.WorkDetail })));
const Enquire = lazy(() => import("./pages/Enquire").then((m) => ({ default: m.Enquire })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));
/* The redesign concepts (redesign-v2): their own frame, no site chrome. */
const ConceptsLayout = lazy(() => import("./pages/concepts/ConceptsLayout").then((m) => ({ default: m.ConceptsLayout })));
const ConceptsIndex = lazy(() => import("./pages/concepts/ConceptsIndex").then((m) => ({ default: m.ConceptsIndex })));
const Studio = lazy(() => import("./pages/concepts/Studio").then((m) => ({ default: m.Studio })));
const Manifesto = lazy(() => import("./pages/concepts/Manifesto").then((m) => ({ default: m.Manifesto })));
const Darkroom = lazy(() => import("./pages/concepts/Darkroom").then((m) => ({ default: m.Darkroom })));

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/work", element: <WorkIndex /> },
      { path: "/work/:slug", element: <WorkDetail /> },
      { path: "/enquire", element: <Enquire /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/concepts",
    element: <ConceptsLayout />,
    children: [
      { index: true, element: <ConceptsIndex /> },
      { path: "studio", element: <Studio /> },
      { path: "manifesto", element: <Manifesto /> },
      { path: "darkroom", element: <Darkroom /> },
    ],
  },
]);

startTelemetry();

const root = document.getElementById("root");
if (!root) throw new Error("main: #root is missing from index.html");

createRoot(root).render(
  <StrictMode>
    <Suspense fallback={null}>
      <RouterProvider router={router} />
    </Suspense>
  </StrictMode>,
);
