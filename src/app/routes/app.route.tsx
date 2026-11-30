import { createRoute, Outlet } from '@tanstack/react-router'

import { rootRoute } from '@/app/routes/root.route'

export const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app',
  component: Outlet,
})
