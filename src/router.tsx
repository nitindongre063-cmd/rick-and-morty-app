import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import CharacterList from './components/CharacterList';
import CharacterDetails from './components/CharacterDetails';

export const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CharacterList,
});

export const characterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/character/$id',
  component: CharacterDetails,
});

export const routeTree = rootRoute.addChildren([indexRoute, characterRoute]);