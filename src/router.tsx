import { createBrowserRouter } from "react-router";
import RootLayout from "./components/layouts/RootLayout";
import {
  lazy,
  Suspense,
  type LazyExoticComponent,
  type ReactNode,
} from "react";

const Homepage = lazy(() => import("./views/Homepage"));

export function Suspend(Component: LazyExoticComponent<() => ReactNode>): ReactNode {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      {<Component />}
    </Suspense>
  )
}

export let router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        element: Suspend(Homepage),
      },
    ],
  },
]);
