const MEDIA_PATH = '/media/'

const withVariant = (url: string, variant: string) => {
  const [host, path] = url.split(MEDIA_PATH)
  return path ? `${host}${MEDIA_PATH}${variant}/${path}` : url
}

/** The originals weigh several hundred KB. RAWG serves lighter versions under these paths. */
export const thumbnail = (url: string) => withVariant(url, 'crop/600/400')
export const largeImage = (url: string) => withVariant(url, 'resize/1280/-')
