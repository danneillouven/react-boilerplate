import { createRouter } from '@tanstack/react-router'

import { appLayoutRoute } from '@/app/routes/app.route'
import { rootRoute } from '@/app/routes/root.route'
import { sampleRoute } from '@/app/routes/sample.route'

const routeTree = rootRoute.addChildren([
  appLayoutRoute.addChildren([sampleRoute]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
