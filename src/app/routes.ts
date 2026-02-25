import { createBrowserRouter } from 'react-router';
import { SignIn } from './pages/SignIn';
import { Home } from './pages/Home';
import { Tasks } from './pages/Tasks';
import { Messages } from './pages/Messages';
import { Profile } from './pages/Profile';
import { Rewards } from './pages/Rewards';
import { Resources } from './pages/Resources';
import { MainLayout } from './layouts/MainLayout';

export const router = createBrowserRouter([
  {
    path: '/signin',
    Component: SignIn,
  },
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'tasks',
        Component: Tasks,
      },
      {
        path: 'messages',
        Component: Messages,
      },
      {
        path: 'profile',
        Component: Profile,
      },
      {
        path: 'rewards',
        Component: Rewards,
      },
      {
        path: 'resources',
        Component: Resources,
      },
    ],
  },
]);