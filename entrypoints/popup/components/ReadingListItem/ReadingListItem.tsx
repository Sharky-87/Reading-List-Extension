import type { Article } from "@/utils/storage";
import { removeArticle } from "@/utils/storage";
import { useState } from "react";
import type React from "react";
import './ReadingListItem.css';
import { runActions, type Action} from "@/utils/action";
import { getPublisher } from "@/utils/publishers";

export function ReadingListItem({article, secretMode}: {article:Article, secretMode:boolean}) {
    const [failed, setFailed] = useState(false)
    const [error, setError] = useState<string|null>(null)

    const publisher = getPublisher(article.url)

    const handleClick = async(e: React.MouseEvent<HTMLAnchorElement>) => {
        const actions: Action[] = secretMode ? publisher.defaultActions : [{type: 'open'}]
        const result = await runActions(actions, article, publisher.hostnames, e)
        setError(result.error)
    }

    const removeArticleFromList = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        removeArticle(article.id)
    }

    return (
        <>
            <div className="reading-list-item-row">
                <a className="reading-list-item" onClick={handleClick} href={article.url}>
                    {article.favIconUrl && !failed 
                    ? <img className="reading-list-item-icon" src={article.favIconUrl} alt="site logo" onError={() => setFailed(true)}></img>
                    : <span className="reading-list-item-icon">📖</span>
                }
                    <p className="reading-list-item-title">{article.title}</p>
                </a>
                <button type="button" className="reading-list-item-remove" onClick={removeArticleFromList} aria-label={`remove ${article.title}`}>✕</button>
            </div>
            {error && (
                <div role="alert">
                    <p>{error}</p>
                </div>
            )}
        </>
    )
}
