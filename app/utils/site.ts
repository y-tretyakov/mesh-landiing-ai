export interface SocialLink {
  id: 'telegram' | 'facebook' | 'youtube'
  label: string
  href: string
}

export const defaultSocialLinks: SocialLink[] = [
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/mesh_chuguev' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/mesh.chuguev' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@meshchuguev' },
]

export function useSocialLinks() {
  const config = useRuntimeConfig()
  return computed<SocialLink[]>(() => [
    {
      id: 'telegram',
      label: 'Telegram',
      href: config.public.socialTelegram || defaultSocialLinks[0].href,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: config.public.socialFacebook || defaultSocialLinks[1].href,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: config.public.socialYoutube || defaultSocialLinks[2].href,
    },
  ])
}