// Utilitas tampilan agar komponen tidak menyimpan logika format.

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatDate(isoDate: string | null | undefined): string {
  if (!isoDate) return 'Tanggal belum tersedia'

  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return 'Tanggal belum tersedia'

  return dateFormatter.format(date)
}

export function formatRuntime(minutes: number | null | undefined): string {
  if (!minutes || minutes <= 0) return 'Durasi belum tersedia'

  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60

  if (hours === 0) return `${remaining} menit`
  if (remaining === 0) return `${hours} jam`

  return `${hours} jam ${remaining} menit`
}

export function formatRating(rating: number | null | undefined): string {
  if (rating === null || rating === undefined || Number.isNaN(rating)) return '-'
  return rating.toFixed(1)
}

export function formatCount(count: number): string {
  if (count < 1000) return String(count)
  return `${(count / 1000).toFixed(count < 10_000 ? 1 : 0)} rb`
}

export function truncate(text: string, maxLength = 160): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength).trimEnd()}…`
}
