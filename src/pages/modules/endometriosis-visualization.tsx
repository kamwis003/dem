import { FC, useEffect, useMemo, useState } from 'react'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useAuth } from '@/hooks/use-auth'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { apiRequest } from '@/utils/api'

type DiaryEntryPoint = {
  date: string
  painLevel: number
}

type DiaryEntry = {
  id: string
  userId: string
  date: string
  painLevel: number
  painLocation: string
  symptoms: string
  hadSurgeryLast6Months: boolean
  hormonalTreatment: boolean
  recentImaging: boolean
  createdAt: string
}

type ListResponse = {
  success: true
  data: DiaryEntry[]
}

export const EndometriosisVisualization: FC = () => {
  useDocumentTitle('Wizualizacja')

  const { user } = useAuth()

  const [data, setData] = useState<DiaryEntryPoint[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    const fetchEntries = async () => {
      setError(null)

      // dokładnie jak w EndometriosisDiary
      if (!user) {
        setData([])
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      try {
        const res = await apiRequest<ListResponse>('/diary-entries', { method: 'GET' })

        const points: DiaryEntryPoint[] = (res.data ?? [])
          .map((e) => ({ date: e.date, painLevel: Number(e.painLevel ?? 0) }))
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

        if (!cancelled) setData(points)
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? 'Nie udało się pobrać danych.')
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void fetchEntries()

    return () => {
      cancelled = true
    }
  }, [user?.id])

  const chartData = useMemo(
    () =>
      data.map((d) => ({
        ...d,
        dateLabel: new Date(d.date).toISOString().split('T')[0],
      })),
    [data]
  )

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Wizualizacja natężenia bólu</h1>

      {!user && (
        <p className="text-gray-500 text-center mb-6">
          Zaloguj się, aby zobaczyć wizualizację.
        </p>
      )}

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-red-800">
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="text-center text-gray-500">Ładowanie danych...</p>
      ) : data.length === 0 ? (
        <p className="text-center text-gray-500">Brak danych do wyświetlenia.</p>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dateLabel" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Line type="monotone" dataKey="painLevel" stroke="#000" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}