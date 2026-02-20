import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
  beforeLoad: ({ context, location }) => {
    // Cek apakah user sudah login (dari Zustand)
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: '/login',
        search: {
          // Simpan URL asal agar setelah login bisa balik ke '/'
          redirect: location.href,
        },
      });
    }
  },
})

function RouteComponent() {
  return <div>Hello "/_app"!</div>
}
