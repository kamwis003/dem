import { FC, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useAuth } from '@/hooks/use-auth'
import { apiRequest } from '@/utils/api'
import { ROUTES } from '@/routes/paths'

type Article = {
  id: string
  userId: string
  title: string
  content: string
  createdAt: string
  author?: { id: string; name?: string } | null
}

type ListResponse = {
  success: true
  data: Article[]
}

export const EndometriosisInfo: FC = () => {
  useDocumentTitle('Endometrioza — informacje')

  const navigate = useNavigate()
  const { user } = useAuth()

  const [articles, setArticles] = useState<Article[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const fetchArticles = async () => {
      setError(null)
      setIsLoading(true)
      try {
        const res = await apiRequest<ListResponse>('/endometriosis-articles', { method: 'GET' })
        if (!cancelled) setArticles(res.data ?? [])
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? 'Nie udało się pobrać artykułów.')
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void fetchArticles()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-12">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold">Artykuły</h1>

        <button
          type="button"
          className="bg-black text-white px-4 py-2 rounded-xl hover:opacity-90 transition disabled:opacity-50"
          disabled={!user}
          onClick={() => navigate(ROUTES.ENDOMETRIOSIS.INFOEDITOR)}
          title={!user ? 'Zaloguj się, aby dodać artykuł' : 'Dodaj artykuł'}
        >
          Dodaj artykuł
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-red-800">
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="text-gray-500">Ładowanie…</p>
      ) : articles.length === 0 ? (
        <p className="text-gray-500">Brak artykułów.</p>
      ) : (
        <div className="space-y-4">
          {articles.map((a) => (
            <article key={a.id} className="bg-white shadow-sm rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-2">{a.title}</h2>
              <div className="text-sm text-gray-500 mb-4">
                {new Date(a.createdAt).toISOString().split('T')[0]}
              </div>
              <p className="text-gray-800 whitespace-pre-wrap">{a.content}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}