import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../Layouts/MainLayout/MainLayout';
import AuthLayout from '../Layouts/AuthLayout/AuthLayout';
import ProtectedRoutes from './ProtectedRoutes';
import ProtectedAuthRoutes from './ProtectedAuthRoutes';
import PostListing from '../components/Posts/PostListing';
import { lazy, Suspense } from 'react';
import Loader from '../components/Shared/Loader/Loader';

const Home = lazy(() => import('../pages/Home/Home'));
const Profile = lazy(() => import('../pages/Profile/Profile'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));
const Login = lazy(() => import('../pages/Auth/Login/Login'));
const Register = lazy(() => import('../pages/Auth/Register/Register'));
const PostDetails = lazy(() => import('../pages/PostDetails/PostDetails'));
const ChangePassword = lazy(() => import('../pages/ChangePassword/ChangePassword'));
const Notifications = lazy(() => import('../pages/Notifications/Notifications'));

export const router = createBrowserRouter([
  {
    path: '',
    element: <MainLayout />,

    children: [
      {
        path: '',
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<Loader />}>
              <Home />
            </Suspense>
          </ProtectedRoutes>
        ),
        children: [
          {
            index: true,
            element: <PostListing view="feed" />,
          },
          {
            path: 'feed',
            element: <PostListing view="feed" />,
          },
          {
            path: 'community',
            element: <PostListing view="community" />,
          },
          {
            path: 'saved',
            element: <PostListing view="saved" />,
          },
        ],
      },
      {
        path: 'profile/:userId',
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<Loader />}>
              <Profile />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: 'settings',
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<Loader />}>
              <ChangePassword />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: 'notifications',
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<Loader />}>
              <Notifications />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: 'post-details/:postId',
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<Loader />}>
              <PostDetails />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: '*',
        element: (
          <Suspense fallback={<Loader />}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },

  {
    path: '',
    element: <AuthLayout />,

    children: [
      // {
      //     path: "",
      //     element: <NotFound />
      // },
      {
        path: 'login',
        element: (
          <ProtectedAuthRoutes>
            <Suspense fallback={<Loader />}>
              <Login />
            </Suspense>
          </ProtectedAuthRoutes>
        ),
      },
      {
        path: 'register',
        element: (
          <ProtectedAuthRoutes>
            <Suspense fallback={<Loader />}>
              <Register />
            </Suspense>
          </ProtectedAuthRoutes>
        ),
      },
    ],
  },
]);
