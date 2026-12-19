import {createBrowserRouter, RouterProvider} from 'react-router';
import AuthLayout from './Layouts/AuthLayout';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import MainLayout from './Layouts/MainLayout';
import Feed from './pages/Feed/Feed';
import AppProtectedRoutes from './components/ProtectedRoutes/AppProtectedRoutes';
import AuthProtectedRoutes from './components/ProtectedRoutes/AuthProtectedRouts';
import PostDetails from './pages/PostDetails/PostDetails';
import Profile from './pages/Profile/Profile';
import Settings from './pages/Settings/Settings';
import Community from './pages/Community/Community';
import SavedPosts from './pages/SavedPosts/SavedPosts';
import Help from './pages/Help/Help';
import NotFound from './pages/NotFound/NotFound';
import Notifications from './pages/Notifications/Notifications';

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/auth",
      element: ( <AuthProtectedRoutes> <AuthLayout /> </AuthProtectedRoutes>
      ),
      children: [ 
        { index: true, element: <Login /> },
         { path: "login", element: <Login /> }, 
         { path: "register", element: <Register /> },
      ],
    },
    {
      path: "", element: ( <AppProtectedRoutes><MainLayout/></AppProtectedRoutes>),children: [
        { path:"/feed", element: <Feed /> }, 
        { index: true, element: <Feed />} ,
        { path:"/profile", element: <Profile /> }, 
        { path:"/profile/:id", element: <Profile /> },
        { path:"/settings", element: <Settings /> },
        { path:"/community", element: <Community /> },
        { path:"/saved", element: <SavedPosts /> },
        { path:"/help", element: <Help /> },
        { path:"/notifications", element: <Notifications /> },
        { path: "/postDetails/:id", element: <PostDetails />} ,
      ],
    },
    { path: "*", element: <NotFound /> },
  ]);
  return (
    <>
    <RouterProvider router={router}/>
  
    </>
  );
}
