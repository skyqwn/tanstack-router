import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/setting_/password')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/setting_/password"!</div>
}
