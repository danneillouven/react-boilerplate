import { createRoute, lazyRouteComponent } from '@tanstack/react-router'

import { appLayoutRoute } from '@/app/routes/app.route'

export const sampleRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/',
  component: lazyRouteComponent(() => import('@/features/sample/sample-screen')),
  pendingComponent: () => <p role="status">Loading...</p>,
})
