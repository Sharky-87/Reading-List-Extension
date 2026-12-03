import type React from "react"
import type { Article } from "./storage"

export type Action = 
    | {type: "open"} 
    | {type: "incognito"}
    | {type: "block"; patterns:string[]}
    | {type: "clearCookie"; name: string[]}

export type ActionResult = { error: string | null }

const incognitoTab = async(article:Article): Promise<ActionResult> => {
    const incognitoAvailable = await browser.extension.isAllowedIncognitoAccess()

    if (!incognitoAvailable) {
        return {error: "Enable 'Allow in Incognito' for this extension."}
    }
    await browser.windows.create({ url: article.url, incognito:true });
    return {error: null}
}

const newTab = async (article: Article): Promise<ActionResult> =>  {
    await browser.tabs.create({ url: article.url })
    return {error: null}
}

const blockRequests = async (patterns:string[], initiatorDomains: string[]): Promise<ActionResult> => {
    const rules = patterns.map((urlFilter, i) => ({
        id: i + 1,
        priority: 1,
        action: {type: 'block' as const},
        condition: { urlFilter, initiatorDomains }
    }))
    await browser.declarativeNetRequest.updateSessionRules({
        removeRuleIds: rules.map((r) => r.id),
        addRules: rules,
    })
    return { error: null }
}

const clearCookie = async (names: string[], article: Article): Promise<ActionResult> => {
    try {
        await Promise.all(
            names.map((name) => browser.cookies.remove({ url: article.url, name }))
        )
        return { error: null }
    } catch {
        return { error: "Couldn't clear coookie."}
    }
}

const executeAction = async (
    action: Action,
    article: Article,
    hostnames: string[]
): Promise<ActionResult> => {
    switch (action.type) {
        case "open":
            return newTab(article)
        case "incognito":
            return incognitoTab(article)
        case "block":
            return blockRequests(action.patterns, hostnames)
        case "clearCookie":
            return clearCookie(action.name, article)
    }
}

export const runActions = async (
    actions: Action[],
    article: Article,
    hostnames: string[],
    e: React.MouseEvent<HTMLElement>,
): Promise<ActionResult> => {
    e.preventDefault()
    for (const action of actions) {
        const result = await executeAction(action, article, hostnames)
        if (result.error) return result
    }
    return { error: null}
}
