import type { Article } from "@/utils/storage";
import { removeArticle } from "@/utils/storage";
import React, { useState } from "react";
import './ReadingListItem.css'
import { incognitoTab, newTab } from "@/utils/action";

export function ReadingListItem({article, secretMode}: {article:Article, secretMode:boolean}) {
    const [failed, setFailed] = useState(false)

    const removeArticleFromList = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        removeArticle(article.id)
    }
    
    const readingMethod = secretMode ? incognitoTab : newTab;

    return (
        <div className="reading-list-item-row">
            <a className="reading-list-item" onClick={(e) => readingMethod(article, e)} href={article.url}>
                {article.favIconUrl && !failed 
                ? <img className="reading-list-item-icon" src={article.favIconUrl} alt="site logo" onError={() => setFailed(true)}></img>
                : <span className="reading-list-item-icon">📖</span>
            }
                <p className="reading-list-item-title">{article.title}</p>
            </a>
            <button type="button" className="reading-list-item-remove" onClick={removeArticleFromList} aria-label={`remove ${article.title}`}>✕</button>
        </div>
    )
}
