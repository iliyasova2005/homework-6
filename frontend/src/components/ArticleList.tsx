import type { Article } from '../types';

interface ArticleListProps {
    articles: Article[];
}

export default function ArticleList({
    articles,
}: ArticleListProps) {
    if (articles.length === 0) {
    return (
        <p className="empty" role="status">
        Список пока пуст. Добавьте первую статью.
        </p>
    );
    }

    return (
    <ul className="articles">
        {articles.map((article) => (
        <li key={article.id} className="article">
            <div className="article-content">
            <h3>{article.title}</h3>
            <p>{article.author}</p>
            </div>

            <span className="article-id">
            #{article.id}
            </span>
        </li>
        ))}
    </ul>
    );
}