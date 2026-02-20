import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/games/$slug')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_public/games/$slug"!</div>
}
