import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy } from 'react';
import App from '../App';

const Marketplace = lazy(() => import('../../pages/Marketplace'));
const Rankings = lazy(() => import('../../pages/Rankings'));
const ConnectWallet = lazy(() => import('../../pages/ConnectWallet'));
const AuthorCollection = lazy(() => import('../../pages/AuthorCollection'));
const Gallery = lazy(() => import('../../pages/Gallery'));
const Dashboard = lazy(() => import('../../pages/Dashboard'));

// import Dashboard from '../../pages/Dashboard';
import AuthorPage from '../../pages/AuthorPage/AuthorPage';
import { ProtectedRoute } from '../../shared/routes';
import AuthorizationPage from '../../pages/AuthorizationPage/AuthorizationPage';
import { NotFoundPage } from '../../pages/NotFoundPage';
import { CreateNftPage } from '../../pages/CreateNftPage';
import { EditProfile } from '../../pages/EditProfile/ui';
import { CreateNewGsllery } from '../../pages/CreateNewGsllery';

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Marketplace },
      // { path: 'marketplace', Component: Marketplace },
      { path: 'rankings', Component: Rankings },
      {
        path: 'dashboard',
        element: <ProtectedRoute />,
        children: [
          { index: true, Component: Dashboard },
          { path: 'createNftPage', Component: CreateNftPage },
          { path: 'editProfile', Component: EditProfile },
          { path: 'createNewGsllery', Component: CreateNewGsllery },
        ],
      },

      { path: 'collection/:galleryId', Component: AuthorCollection },
      { path: 'gallery', Component: Gallery },
      { path: 'authorPage/:authorId', Component: AuthorPage },
      { path: 'auth', Component: AuthorizationPage },
      { path: 'connectWallet', Component: ConnectWallet },
      // { path: 'dashboard/createNftPage', Component: CreateNftPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
