import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_booster')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_booster"!</div>
}
