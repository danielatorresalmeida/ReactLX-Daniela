import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FrontOffice from "./components/layouts/FrontOffice";
import Homepage from "./pages/Homepage";
import ContentPage from "./pages/ContentPage";
import ContactsPage from "./pages/ContactsPage";
import ExercisesPage from "./pages/ExercisesPage";
import IndexShopping from "./pages/IndexShopping";
import LoginPage from "./pages/LoginPage";
import UserPage from "./pages/UserPage";
import ErrorPage from "./pages/ErrorPage";
import CoursesList from "./pages/CoursesList";
import CourseDetail from "./pages/CourseDetail";
import ChristmasGifts from "./pages/ChristmasGifts";
import GiftDetail from "./pages/GiftDetail";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <FrontOffice />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/content", element: <ContentPage /> },
      { path: "/contacts", element: <ContactsPage /> },
      { path: "/exercises", element: <ExercisesPage /> },
      { path: "/shopping-list", element: <IndexShopping /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/dashboard", element: <Homepage /> },
      { path: "/user/:name", element: <UserPage /> },
      { path: "/courses", element: <CoursesList /> },
      { path: "/course-detail/:name", element: <CourseDetail /> },
      { path: "/christmas-gifts", element: <ChristmasGifts /> },
      { path: "/christmas-gifts/:name", element: <GiftDetail /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={routes} />;
}
