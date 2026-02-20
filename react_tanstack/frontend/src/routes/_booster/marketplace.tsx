import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_booster/marketplace')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_booster/marketplace"!</div>
}
