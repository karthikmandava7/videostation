import {  RouterProvider } from "react-router";
import { Provider } from "react-redux";
import appStore from "./store/appStore";
import appRouter from "./router/appRouter";

function App() {
  return (
    <Provider store={appStore}>
      <RouterProvider router={appRouter}/>
    </Provider>
  );
}

export default App;
