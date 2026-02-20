import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/$orderId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_app/orders/$orderId"!</div>
}
