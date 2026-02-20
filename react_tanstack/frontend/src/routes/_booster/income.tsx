import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_booster/income')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_booster/income"!</div>
}
