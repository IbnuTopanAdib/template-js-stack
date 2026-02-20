import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_booster/my-jobs')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_booster/my-jobs"!</div>
}
