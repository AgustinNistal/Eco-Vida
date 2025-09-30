'use client'
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { routes } from './index';
import { useAuth } from '@/app/context/authcontext';

const useRoutesPrivacy = () => {
  const { isAuth } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  const publicRoutes = [routes.logIn, routes.register]
  const privateRoutes = [routes.profile, routes.cart]

  const routePrivacy =
    publicRoutes.includes(pathname) ? 'public'
    : privateRoutes.includes(pathname) ? 'private'
    : 'unknown';

  useEffect(() => {
    if (
      (routePrivacy === 'public' && isAuth) ||
      (routePrivacy === 'private' && !isAuth)
    ) {
      router.push(routes.home)
    }
  }, [isAuth, routePrivacy, router])
}
export default useRoutesPrivacy

