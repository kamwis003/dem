import { FC, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useAuth } from '@/hooks/use-auth'
import { apiRequest } from '@/utils/api'
import { ROUTES } from '@/routes/paths'

type CreateResponse = {
  success: true
  data: { id: string }
}

type FormState = { title: string; content: string }

export const EndometriosisArticleEditor: FC = () => {
  useDocumentTitle('Dodaj artykuł')

  const navigate = useNavigate()
  const { user } = useAuth()

  const initial = useMemo<FormState>(() => ({ title: '', content: '' }), [])
  const [form, setForm] = useState<FormState>(initial)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!user) {
      setError('Musisz być zalogowana/y, aby dodać artykuł.')
      return
    }

    setIsSaving(true)
    try {
      await apiRequest<CreateResponse>('/endometriosis-articles', {
        method: 'POST',
        body: JSON.stringify(form),
      })

      navigate(ROUTES.ENDOMETRIOSIS.INFO)
    } catch (e: any) {
      setError(e?.message ?? 'Nie udało się dodać artykułu.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-12">
      <h1 className="text-3xl font-bold mb-6 text-center">Dodaj nowy artykuł</h1>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-red-800">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="bg-white shadow-md rounded-2xl p-6 space-y-5">
        <div>
          <label className="block font-medium mb-1">Tytuł</label>
          <input
            name="title"
            value={form.title}
            onChange={onChange}
            className="w-full border rounded-lg p-2"
            disabled={isSaving}
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Treść</label>
          <textarea
            name="content"
            value={form.content}
            onChange={onChange}
            rows={10}
            className="w-full border rounded-lg p-2"
            disabled={isSaving}
            required
          />
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            className="w-1/3 border py-2 rounded-xl hover:bg-gray-50 transition"
            onClick={() => navigate(ROUTES.ENDOMETRIOSIS.INFO)}
            disabled={isSaving}
          >
            Anuluj
          </button>

          <button
            type="submit"
            className="w-2/3 bg-black text-white py-2 rounded-xl hover:opacity-90 transition disabled:opacity-50"
            disabled={isSaving}
          >
            {isSaving ? 'Zapisywanie…' : 'Opublikuj'}
          </button>
        </div>
      </form>
    </div>
  )
}