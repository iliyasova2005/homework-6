import type { Article, CreateArticle } from './types';

const API_URL = '/api/articles';

async function request<T>(init?: RequestInit): Promise<T> {
    let response: Response;

    try {
    response = await fetch(API_URL, init);
    } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
        throw error;
    }

    throw new Error(
        'Сервер недоступен. Проверьте, запущен ли NestJS.'
    );
    }

    if (!response.ok) {
    let details: string | undefined;

    try {
        const body = await response.json();

        if (typeof body.message === 'string') {
        details = body.message;
        }
    } catch {
    }

    const message = details ?? (
        response.status >= 500
        ? 'Сервер недоступен или произошла серверная ошибка.'
        : 'Не удалось выполнить запрос.'
    );

    throw new Error(`${message} (HTTP ${response.status})`);
    }

    return await response.json() as T;
}

export function getArticles(
    signal?: AbortSignal
): Promise<Article[]> {
    return request<Article[]>({ signal });
}

export function createArticle(
    article: CreateArticle
): Promise<Article> {
    return request<Article>({
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(article),
    });
}