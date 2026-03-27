import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { Toaster } from "@openapply/ui";

import { appRoutes } from "./routes";

const router = createBrowserRouter(appRoutes);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </>
  );
}

export { App };
