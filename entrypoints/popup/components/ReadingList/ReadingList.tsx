import type { Article } from "@/utils/storage"
import { getArticles } from "@/utils/storage"
import { useState, useEffect } from "react"
import { storageItem } from "@/utils/storage"
import './ReadingList.css'
import { ReadingListItem } from "../ReadingListItem/ReadingListItem"

export function ReadingList( { secretMode}: {secretMode: boolean} ) {
    const [articles, setArticles] = useState<Article[]>([])
    const count = articles.length

    useEffect(() => {
        const loadArticles = async () => {
            setArticles(await getArticles())
        }
        loadArticles()

        const unwatch = storageItem.watch((newValue) => {
            setArticles(newValue ?? [])
        })

        return unwatch
    }, [])

    if (articles.length === 0) {
        return <p>No articles saved yet</p>
    }
    
    return (
        <div>
            <p className="reading-list-count">
                You have {count} {count === 1 ? "article" : "articles"} to read!
            </p>
            <ul className="reading-list">
                {articles.map((article) => (
                        <li className="reading-list-article" key={article.id}> 
                            <ReadingListItem article={article}  secretMode={secretMode}/>
                        </li>
                ))}
            </ul>
        </div>
    )
}
