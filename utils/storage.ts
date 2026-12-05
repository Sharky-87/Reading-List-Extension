// TODO: Later consideration, look at storing hostname alongside favicon const hostname = new URL(article.url).hostname;

export type Article = {
    id: number,
    url: string,
    title: string,
    favIconUrl: string,
    addedAt: number
    status: 'backlog' | 'in-progress' | 'completed'
}
export type Tab = Article['status'] | 'favourites'

export const storageItem = storage.defineItem<Article[]>('local:readingList', { fallback: [] })
export const secretModeCheck = storage.defineItem('local:secretMode', { fallback: false })

export const getArticles = async () => 
    ((await storageItem.getValue()).map(a => ({ ...a, status: a.status ?? 'backlog' })))

export const addArticle = async(article: Article) => {
    const articles = await getArticles()
    if (articles.some(a => a.url === article.url )) {
        return {error: "Article already in reading list."}
    }
    await storageItem.setValue([...articles, article]);
    return { error: null }
}

export const removeArticle = async(id: number) => {
    const articles = await getArticles()
    await storageItem.setValue(articles.filter(a => a.id !== id))
}

export const setStatus = async(id: number, status:Article['status']) => {
    const articles = await getArticles()
    await storageItem.setValue(
        articles.map(a => (a.id === id ? {...a, status } : a ))
    )
}
