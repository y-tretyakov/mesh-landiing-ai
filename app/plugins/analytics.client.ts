export default defineNuxtPlugin(() => {
  const { track } = useAnalytics()
  const router = useRouter()

  track('page_view', { path: router.currentRoute.value.path })

  router.afterEach((to) => {
    track('page_view', { path: to.path })
  })
})