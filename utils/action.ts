import type React from "react"
import type { Article } from "./storage"

type ActionID = "open" | "incognito" | "storage"

export const incognitoTab = async(article:Article, e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault()
    const incognitoAvailable = await browser.extension.isAllowedIncognitoAccess()

    if (!incognitoAvailable) {
        return {error: "Enable incognito mode in the extension."}
    }
    await browser.windows.create({ url: article.url, incognito:true });
    return {error: null}
}

export const newTab = (article: Article, e: React.MouseEvent<HTMLAnchorElement>) =>  {
        e.preventDefault() 
        browser.tabs.create({ url: article.url })
    }

