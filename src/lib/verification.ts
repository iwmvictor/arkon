const token = (value: string | undefined) => value?.trim() || undefined
const google = [
  ...new Set(
    [token(process.env.SITE_VERIFICATION_ID), token(process.env.GSC_ID)].filter(
      (v): v is string => !!v,
    ),
  ),
]
const bing = token(process.env.BING_SITE_VERIFICATION_ID)
const ahrefs = token(process.env.AHREF_SITE_VERIFICATION_ID)
export const verification = {
  google: google.length ? google : undefined,
  other: {
    ...(bing && { 'msvalidate.01': bing }),
    ...(ahrefs && { 'ahrefs-site-verification': ahrefs }),
  },
}

export const gtm = token(process.env.GTM_ID)
if (gtm && !/^GTM-[A-Z0-9]+$/.test(gtm))
  throw new Error('Expected a GTM container ID in GTM_ID')
