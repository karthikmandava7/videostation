import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout";
import Home from "./Screens/Home";
import { Provider } from "react-redux";
import appStore from "./store/appStore";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
      ],
    },
  ]);
  return (
    <Provider store={appStore}>
      <RouterProvider router={router} />
    </Provider>
  );
}

export default App;
