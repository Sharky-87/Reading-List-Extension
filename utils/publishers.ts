import { getHostname } from "./urls"
import type { Action } from "./action"

export type Publisher = {
    id: string
    name: string
    hostnames: string[]
    defaultActions: Action[]
}

const newScientist: Publisher = {
    id: 'new-scientist',
    name: 'New Scientist',
    hostnames: ['newscientist.com'],
    defaultActions: [
        {type: 'block', patterns: ['||c2.newscientist.com^']},
        {type: 'open'}
    ]
}

const scientificAmerican: Publisher = {
    id: 'scientific-american',
    name: 'Scientific American',
    hostnames: ['scientificamerican.com'],
    defaultActions: [
        {type: 'clearCookie', name: ['article_meter']},
        {type: 'open'}
    ]
}

export const fallbackPublisher: Publisher = {
    id: 'fallback',
    name: 'Unknown',
    hostnames: [],
    defaultActions: [{type: 'open'}]
}

const publishers:Publisher[] = [newScientist]

export const hostMatches = (host: string, registered: string) =>
    host === registered || host.endsWith('.' + registered)

export const getPublisher = (url:string): Publisher => {
    const host = getHostname(url)
    return (
        publishers.find((p) => p.hostnames.some((h) => hostMatches(host, h))) ??
        fallbackPublisher
    )
}

