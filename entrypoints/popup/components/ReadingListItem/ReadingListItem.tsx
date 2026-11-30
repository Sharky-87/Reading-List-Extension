// Step 5: Remove with ✕
// 1. Add a small ✕ button on each row.
// 2. Call removeArticle(id) on click.
// 3. Call event.stopPropagation() so the click doesn't also open the article.
// 4. Give the button an aria-label, such as "Remove {title}".
// Done when: pressing ✕ removes only that item, and it stays gone after reopening the popup.

import type { Article } from "@/utils/storage";
import { removeArticle } from "@/utils/storage";
import React, { useState } from "react";
import './ReadingListItem.css'

export function ReadingListItem({article}: {article:Article}) {
    const [failed, setFailed] = useState(false)

    const newTab = (e: React.MouseEvent<HTMLAnchorElement>) =>  {
        e.preventDefault() 
        browser.tabs.create({ url: article.url })
    }

    const removeArticleFromList = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        removeArticle(article.id)
    }
    
    return (
        <div className="reading-list-item-row">
            <a className="reading-list-item" onClick={newTab} href={article.url}>
                {article.favIconUrl && !failed 
                ? <img className="reading-list-item-icon" src={article.favIconUrl} alt="site logo" onError={() => setFailed(true)}></img>
                : <span className="reading-list-item-icon">📖</span>
            }
                <p className="reading-list-item-title">{article.title}</p>
            </a>
            <button type="button" className="reading-list-item-remove" onClick={removeArticleFromList} aria-label={`remove ${article.url}`}>✕</button>
        </div>
    )
}
