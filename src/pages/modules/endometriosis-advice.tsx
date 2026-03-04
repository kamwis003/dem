import { FC } from 'react'
import { useDocumentTitle } from '@/hooks/use-document-title'

export const EndometriosisAdvice: FC = () => {
  useDocumentTitle('Kiedy skonsultować się z lekarzem – Endometrioza')

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-12">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Kiedy warto skonsultować się z lekarzem?
      </h1>

      {/* PILNA KONSULTACJA */}
      <section className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-red-700">
          Pilna konsultacja lekarska
        </h2>
        <ul className="space-y-2 text-gray-800">
          <li>☐ Nagły, bardzo silny ból brzucha lub miednicy</li>
          <li>☐ Ból nieustępujący mimo leków przeciwbólowych</li>
          <li>☐ Utrata przytomności lub zawroty głowy</li>
          <li>☐ Objawy infekcji (gorączka, dreszcze)</li>
          <li>☐ Silne krwawienie miesiączkowe wymagające częstej zmiany podpaski/tamponu</li>
        </ul>
      </section>

      {/* WIZYTA PLANOWA */}
      <section className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-700">
          Warto umówić wizytę, jeśli:
        </h2>
        <ul className="space-y-2 text-gray-800">
          <li>☐ Ból miesiączkowy utrudnia codzienne funkcjonowanie</li>
          <li>☐ Ból występuje również poza miesiączką</li>
          <li>☐ Występuje ból podczas współżycia</li>
          <li>☐ Pojawiają się problemy z zajściem w ciążę</li>
          <li>☐ Objawy nasilają się w czasie</li>
          <li>☐ Występują problemy jelitowe lub pęcherzowe podczas menstruacji</li>
        </ul>
      </section>

      {/* PO OPERACJI / LECZENIU */}
      <section className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-700">
          Po zabiegu lub podczas leczenia
        </h2>
        <ul className="space-y-2 text-gray-800">
          <li>☐ Nawrót bólu po operacji</li>
          <li>☐ Brak poprawy po leczeniu hormonalnym</li>
          <li>☐ Działania niepożądane leków</li>
          <li>☐ Planowanie ciąży</li>
        </ul>
      </section>

      {/* PRZYGOTOWANIE DO WIZYTY */}
      <section className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Jak przygotować się do wizyty?
        </h2>
        <ul className="space-y-2 text-gray-800">
          <li>✔ Zapisz daty i natężenie bólu (np. w dzienniku)</li>
          <li>✔ Zanotuj dodatkowe objawy</li>
          <li>✔ Zabierz wyniki badań (USG, MRI, wypisy ze szpitala)</li>
          <li>✔ Spisz przyjmowane leki</li>
          <li>✔ Przygotuj pytania do lekarza</li>
        </ul>
      </section>

      {/* INFORMACJA EDUKACYJNA */}
      
    </div>
  )
}
