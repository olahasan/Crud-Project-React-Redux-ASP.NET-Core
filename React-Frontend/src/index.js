import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./pages/RootLayout";
// import Add from "./pages/Add";
// import Edit from "./pages/Edit";
import Details from "./pages/Details";
import Index from "./pages/Index";
// import ErrorPage from "./pages/ErrorPage";
import { Provider } from "react-redux";
import { store } from "./store";

import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

//lazy loading
const Add = lazy(() => import("./pages/Add"));
const Edit = lazy(() => import("./pages/Edit"));
const ErrorPage = lazy(() => import("./pages/ErrorPage"));

const postParamHandler = ({ params }) => {
  // console.log(params);
  // console.log(new Response());
  if (isNaN(params.id)) {
    throw new Response("Bad Request", {
      statusText: "pleade add a correct post ID",
      status: 400,
    });
  }
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: (
      <Suspense fallback={<div>Loading...</div>}>
        <ErrorPage />
      </Suspense>
    ),
    children: [
      // { index: true, element: <PostList /> },//delete Index.jsx
      { index: true, element: <Index /> },
      { path: "post", element: <Index /> },
      {
        path: "post/add",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Add />
          </Suspense>
        ),
      },
      {
        path: "post/:id",
        element: <Details />,
        loader: postParamHandler,
      },
      {
        path: "post/:id/edit",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Edit />
          </Suspense>
        ),
        loader: postParamHandler,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
