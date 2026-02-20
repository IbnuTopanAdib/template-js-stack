import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/wallet/$orderId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_app/wallet/$orderId"!</div>
}
