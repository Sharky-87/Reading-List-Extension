const TRACKING_PARAMS = new Set([
    'fbclid',
    'gclid',
    'msclkid',
    'mc_cid',
    'mc_eid',
    'igshid',
    '_ga',
    'ref',
    'ref_src',
    'cmpid',
    'ito',
])

export function normaliseUrl(rawUrl: string) {
    const url = new URL(rawUrl)

    url.hash = ''

    if (url.pathname.length > 1) {
        url.pathname = url.pathname.replace(/\/+$/, '')
    }

    const trackingKeys = [...url.searchParams.keys()].filter(
        (key) => key.toLowerCase().startsWith('utm_') || TRACKING_PARAMS.has(key.toLowerCase())
    )
    trackingKeys.forEach((key) => url.searchParams.delete(key))
    url.searchParams.sort()

    return url.toString()
}

export function getHostname(url: string) {
    return new URL(url).hostname.replace(/^www\./, '')
}
