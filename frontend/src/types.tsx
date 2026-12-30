export interface Article {
    id: number;
    title: string;
    author: string;
}

export type CreateArticle = Omit<Article, 'id'>;