import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { ClubFilter } from '../components/ClubFilter'
import { EventList } from '../components/EventList'
import { PageContainer } from '../components/PageContainer'
import { SearchBar } from '../components/SearchBar'
import { clubs, events } from '../data'
import { filterEvents } from '../lib/events'

// TODO(ch4-T4):
//  1. Tạo components/SearchBar.tsx (label "Tìm theo tên") và components/ClubFilter.tsx
//     (label "Câu lạc bộ", option đầu "Tất cả CLB" có value="") — controlled input:
//     nhận value + onChange qua props.
//  2. Ở đây giữ state query, clubId, includePast (checkbox "Hiện cả sự kiện đã diễn ra").
//  3. visibleEvents là DỮ LIỆU SUY RA từ state: gọi filterEvents ngay lúc render.
//     Không useEffect, không useState thứ hai chứa danh sách đã lọc.
//  4. Hiện <p role="status">Tìm thấy N sự kiện</p> phía trên danh sách.

// TODO(ch4-T7) (challenge): đồng bộ bộ lọc với URL bằng useSearchParams thay useState:
//  /events?q=hien+mau&club=<id> mở ra đúng kết quả, bấm Back quay lại bộ lọc trước.
export function EventsPage() {
  // Bộ lọc lấy trực tiếp từ URL — không có state riêng cho query/clubId.
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const clubId = searchParams.get('club') ?? ''
  const [includePast, setIncludePast] = useState(false)
  const [now] = useState(() => new Date())

  // Dữ liệu suy ra: tính lại mỗi lần render từ state — KHÔNG useState, KHÔNG useEffect.
  // React Compiler tự nhớ kết quả nên không cần useMemo.
  const visibleEvents = filterEvents(events, { query, clubId, includePast }, now)

  // Ghi bộ lọc lên URL: mỗi thay đổi là một mục lịch sử → Back trả lại bộ lọc trước.
  function updateFilter(key: 'q' | 'club', value: string) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    })
  }

  return (
    <PageContainer>
      <h1>Lịch sự kiện</h1>
      <p className="mt-3 mb-8 max-w-[60ch] text-lg text-ink-muted">
        Học kỳ I, năm học 2026–2027. Sự kiện có nhãn <strong>Sắp hết chỗ</strong> chỉ còn dưới 20% số chỗ —
        đăng ký sớm nhé.
      </p>

      <search className="mb-6 grid gap-4 rounded-md border border-line bg-surface p-4 sm:grid-cols-[2fr_1fr]">
        <SearchBar value={query} onChange={(value) => updateFilter('q', value)} />
        <ClubFilter clubs={clubs} value={clubId} onChange={(value) => updateFilter('club', value)} />
        <label className="flex items-center gap-2 sm:col-span-2">
          <input
            type="checkbox"
            checked={includePast}
            onChange={(e) => setIncludePast(e.target.checked)}
            className="size-4.5 accent-primary"
          />
          Hiện cả sự kiện đã diễn ra
        </label>
      </search>

      <p role="status" className="mb-4 text-sm text-ink-muted">
        Tìm thấy {visibleEvents.length} sự kiện
      </p>
      <EventList events={visibleEvents} now={now} />
    </PageContainer>
  )
}
