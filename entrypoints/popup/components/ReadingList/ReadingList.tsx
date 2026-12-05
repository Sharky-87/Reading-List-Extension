import type { Article, Tab } from "@/utils/storage"
import { getArticles } from "@/utils/storage"
import { useState, useEffect } from "react"
import { storageItem } from "@/utils/storage"
import './ReadingList.css'
import { ReadingListItem } from "../ReadingListItem/ReadingListItem"
import { TabBar } from "../TabBar/TabBar"

export function ReadingList( { secretMode}: {secretMode: boolean} ) {
    const [articles, setArticles] = useState<Article[]>([])
    const [activeTab, setActiveTab] = useState<Tab>('backlog')
    const visibleArticles = articles.filter(a => a.status === activeTab)
    const count = visibleArticles.length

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
    
    return (
        <div>
            <TabBar activeTab={activeTab} onChange={setActiveTab}/>
            {activeTab === 'favourites' ? (
                <p>Favourites coming soon</p>
            ) : visibleArticles.length === 0 ? (
                <p>Nothing here yet</p>
            ): (
                <>
                    <p className="reading-list-count">
                        {/* Update for the different active tabs */}
                        You have {count} {count === 1 ? "article" : "articles"} to read!
                    </p>
                    <ul className="reading-list">
                        {visibleArticles.map((article) => (
                                <li className="reading-list-article" key={article.id}> 
                                    <ReadingListItem article={article}  secretMode={secretMode}/>
                                </li>
                        ))}
                    </ul>
                </>
            )}
        </div>
    )
}
