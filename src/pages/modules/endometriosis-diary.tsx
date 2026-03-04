import { FC, useEffect, useMemo, useState } from 'react'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useAuth } from '@/hooks/use-auth'
import { apiRequest } from '@/utils/api'

type DiaryEntry = {
  id: string
  userId: string
  date: string
  painLevel: number
  painLocation: string
  symptoms: string
  hadSurgeryLast6Months: boolean
  surgeryDescription?: string
  hormonalTreatment: boolean
  recentImaging: boolean
  cycleDay?: number
  createdAt: string
}

type DiaryEntryForm = {
  date: string
  painLevel: number
  painLocation: string
  symptoms: string
  hadSurgeryLast6Months: boolean
  surgeryDescription: string
  hormonalTreatment: boolean
  recentImaging: boolean
  cycleDay: number | ''
}

type ListResponse = {
  success: true
  data: DiaryEntry[]
}

type CreateResponse = {
  success: true
  data: DiaryEntry
}

export const EndometriosisDiary: FC = () => {
  useDocumentTitle('Dziennik bólu')

  const { user } = useAuth()

  const [entries, setEntries] = useState<DiaryEntry[]>([])
  const [isLoadingEntries, setIsLoadingEntries] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const initialForm = useMemo<DiaryEntryForm>(
    () => ({
      date: new Date().toISOString().split('T')[0],
      painLevel: 0,
      painLocation: '',
      symptoms: '',
      hadSurgeryLast6Months: false,
      surgeryDescription: '',
      hormonalTreatment: false,
      recentImaging: false,
      cycleDay: '',
    }),
    []
  )

  const [form, setForm] = useState<DiaryEntryForm>(initialForm)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, checked } = e.target

    if (name === 'hadSurgeryLast6Months' && !checked) {
      setForm((prev) => ({
        ...prev,
        [name]: false,
        surgeryDescription: '',
      }))
      return
    }

    setForm((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox'
          ? checked
          : name === 'painLevel' || name === 'cycleDay'
            ? value === '' ? '' : Number(value)
            : value,
    }))
  }

  const fetchEntries = async () => {
    setError(null)

    if (!user) {
      setEntries([])
      return
    }

    setIsLoadingEntries(true)
    try {
      const res = await apiRequest<ListResponse>('/diary-entries', {
        method: 'GET',
      })
      setEntries(res.data)
    } catch (e: any) {
      setError(e?.message ?? 'Nie udało się pobrać wpisów.')
    } finally {
      setIsLoadingEntries(false)
    }
  }

  useEffect(() => {
    void fetchEntries()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!user) {
      setError('Musisz być zalogowana/y, aby zapisać wpis.')
      return
    }

    setIsSaving(true)
    try {
      const payload = {
        ...form,
        surgeryDescription: form.hadSurgeryLast6Months ? form.surgeryDescription : '',
        cycleDay: form.cycleDay === '' ? undefined : form.cycleDay,
      }
      const res = await apiRequest<CreateResponse>('/diary-entries', {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      setEntries((prev) => [res.data, ...prev])
      setForm(initialForm)
    } catch (e: any) {
      setError(e?.message ?? 'Nie udało się zapisać wpisu.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-12">
      <h1 className="text-3xl font-bold mb-6 text-center">Dziennik bólu</h1>

      {!user && (
        <p className="text-gray-500 text-center mb-6">
          Zaloguj się, aby zapisywać i przeglądać swoje wpisy.
        </p>
      )}

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-red-800">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-2xl p-6 mb-8 space-y-6"
      >
        <div>
          <label className="block font-medium mb-1">Data</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            disabled={!user || isSaving}
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Dzień cyklu</label>
          <input
            type="number"
            name="cycleDay"
            min="1"
            max="40"
            value={form.cycleDay}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            disabled={isSaving}
          />
        </div>
        {/* Natężenie bólu */}
        <div>
          <label className="block font-medium mb-1">
            Natężenie bólu (0–10)
          </label>
          <input
            type="range"
            min="0"
            max="10"
            name="painLevel"
            value={form.painLevel}
            onChange={handleChange}
            className="w-full"
          />
          <div className="text-center mt-2 font-semibold text-lg">
            {form.painLevel}
          </div>
        </div>

        {/* Lokalizacja bólu */}
        <div>
          <label className="block font-medium mb-1">
            Lokalizacja bólu
          </label>
          <input
            type="text"
            name="painLocation"
            placeholder="np. podbrzusze, dolna część pleców"
            value={form.painLocation}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        {/* Objawy */}
        <div>
          <label className="block font-medium mb-1">
            Dodatkowe objawy
          </label>
          <textarea
            name="symptoms"
            placeholder="np. wzdęcia, nudności, zmęczenie..."
            value={form.symptoms}
            onChange={handleChange}
            rows={4}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Co przeszłaś w ostatnich 6 miesiącach?</h2>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="hadSurgeryLast6Months"
              checked={form.hadSurgeryLast6Months}
              onChange={handleChange}
            />
            Zabieg operacyjny
          </label>

          {form.hadSurgeryLast6Months && (
            <div className="ml-6 my-2">
              <label className="block text-sm mb-1">
                Jaką operację przeszłaś/przeszedłeś?
              </label>
              <input
                type="text"
                name="surgeryDescription"
                value={form.surgeryDescription}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                placeholder="Np. laparoskopia, usunięcie torbieli..."
                maxLength={256}
                disabled={isSaving}
              />
            </div>
          )}

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="hormonalTreatment"
              checked={form.hormonalTreatment}
              onChange={handleChange}
            />
            Leczenie hormonalne
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="recentImaging"
              checked={form.recentImaging}
              onChange={handleChange}
            />
            Badania obrazowe (USG/MRI)
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-xl hover:opacity-90 transition disabled:opacity-50"
          disabled={!user || isSaving}
        >
          {isSaving ? 'Zapisywanie…' : 'Zapisz wpis'}
        </button>
      </form>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Historia wpisów</h2>

        {isLoadingEntries && <p className="text-gray-500">Ładowanie…</p>}

        {!isLoadingEntries && entries.length === 0 && (
          <p className="text-gray-500">Brak zapisanych wpisów.</p>
        )}

        <div className="space-y-4">
          {entries.map((entry) => (
            <div key={entry.id} className="border rounded-xl p-4 shadow-sm bg-gray-50">
              <p className="font-semibold">
                Data: {new Date(entry.date).toISOString().split('T')[0]}
              </p>
              {typeof entry.cycleDay === 'number' && (
                <p>Dzień cyklu: {entry.cycleDay}</p>
              )}
              <p>Natężenie bólu: {entry.painLevel}/10</p>
              <p>Lokalizacja: {entry.painLocation}</p>
              <p>Objawy: {entry.symptoms}</p>

              <div className="mt-2 text-sm text-gray-600">
                {entry.hadSurgeryLast6Months && (
                  <p>
                    ✔ Zabieg operacyjny w ostatnich 6 mies.
                    {entry.surgeryDescription ? (
                      <> – {entry.surgeryDescription}</>
                    ) : null}
                  </p>
                )}
                {entry.hormonalTreatment && <p>✔ Leczenie hormonalne</p>}
                {entry.recentImaging && <p>✔ Badania obrazowe</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}