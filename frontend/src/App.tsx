import { useEffect, useState } from 'react'

import ArticleForm from './components/ArticleForm'
import ArticleList from './components/ArticleList'

import { createArticle, getArticles } from './api'
import type { Article, CreateArticle } from './types'

export default function App() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [isListOpen, setIsListOpen] = useState(false)

  function listOpen(){
    setIsListOpen(value => !value)
  }

  useEffect(() => {
    const controller = new AbortController()

    getArticles(controller.signal)
      .then(setArticles)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setLoadError(
            error instanceof Error
              ? error.message
              : 'Ошибка загрузки.'
          )
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  async function handleCreate(input: CreateArticle) {
    const created = await createArticle(input)

    setArticles((previous) => [
      ...previous,
      created,
    ])
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Каталог научных статей</h1>
        <p>Scientific Article Manager</p>
      </header>

      <ArticleForm
        onCreate={handleCreate}
        disabled={loading || Boolean(loadError)}
      />

      <section className="panel">
        <h2>Список статей</h2>
        <button type='button' onClick={listOpen}>
          {isListOpen ? 'Свернуть список статей' : 'Развернуть список статей'}
        </button>

        {loading && (
          <p className="empty" role="status">
            Загрузка статей…
          </p>
        )}

        {loadError && (
          <p className="error" role="alert">
            Не удалось загрузить список. {loadError}
            {' '}Обновите страницу после запуска сервера.
          </p>
        )}

        {!loading && !loadError && isListOpen && (
          <ArticleList articles={articles} />
        )}
      </section>
    </main>
  )
}
