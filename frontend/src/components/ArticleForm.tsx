import { useState } from 'react';
import type { FormEvent } from 'react';
import type { CreateArticle } from '../types';

interface ArticleFormProps {
    onCreate: (article: CreateArticle) => Promise<void>;
    disabled: boolean;
}

export default function ArticleForm({
    onCreate,
    disabled,
}: ArticleFormProps) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(
    event: FormEvent<HTMLFormElement>
    ) {
    event.preventDefault();

    if (submitting || disabled) return;

    setError('');

    if (!title.trim()) {
        setError('Введите название статьи.');
        return;
    }

    if (!author.trim()) {
        setError('Введите имя автора.');
        return;
    }

    setSubmitting(true);

    try {
        await onCreate({
        title: title.trim(),
        author: author.trim(),
        });

        setTitle('');
        setAuthor('');
    } catch (err) {
        setError(
        err instanceof Error
            ? err.message
            : 'Не удалось добавить статью.'
        );
    } finally {
        setSubmitting(false);
    }
    }

    return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
        <h2>Добавить статью</h2>

        <label htmlFor="title">Название статьи</label>

        <input
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Введите название"
        disabled={submitting}
        />

        <label htmlFor="author">Автор</label>

        <input
        id="author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Введите имя автора"
        disabled={submitting}
        />

        {error && (
        <p className="error" role="alert">
            {error}
        </p>
        )}

        <button
        type="submit"
        disabled={disabled || submitting}
        >
        {submitting ? 'Добавление…' : 'Добавить статью'}
        </button>
    </form>
    );
}