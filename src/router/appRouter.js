import { createBrowserRouter } from "react-router";
import Home from "../Screens/Home";
import VideoPlayCard from "../Components/VideoPlayCard";
import VideoCardList from "../Components/VideoCardList";

  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      children: [
        {
        index: true,
          element: <VideoCardList />,
        },
        {
            path: '/watch',
            element: <VideoPlayCard/>
        }
      ],
    },
  ]);


  export default appRouter;