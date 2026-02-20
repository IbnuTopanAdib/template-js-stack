import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_checkout')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_checkout"!</div>
}
