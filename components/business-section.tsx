import { Gift, Building2, Store, Check } from 'lucide-react'

const services = [
  {
    icon: Gift,
    title: '명절·기념일 선물세트',
    desc: '설·추석 임직원 및 거래처 선물을 맞춤 구성과 개별 배송으로 준비해 드립니다.',
    points: ['로고 각인 패키지', '수령인별 개별 배송', '대량 주문 할인'],
  },
  {
    icon: Building2,
    title: '사내 과일 정기 구독',
    desc: '탕비실과 회의실에 매주 신선한 제철 과일을 정기적으로 공급합니다.',
    points: ['주 1~3회 배송', '인원 맞춤 수량', '월 단위 정산'],
  },
  {
    icon: Store,
    title: '카페·레스토랑 납품',
    desc: '디저트와 음료에 쓰이는 과일을 규격과 숙도에 맞춰 안정적으로 납품합니다.',
    points: ['규격·숙도 맞춤', '연간 단가 계약', '전담 매니저 배정'],
  },
]

export function BusinessSection() {
  return (
    <section id="business" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="mb-12 flex max-w-xl flex-col gap-3">
        <p className="text-sm font-medium tracking-widest text-accent-ink">FOR BUSINESS</p>
        <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">
          기업 고객을 위한 맞춤 과일 서비스
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          500여 개 기업과 매장이 햇살과원과 함께하고 있습니다.
        </p>
      </div>

      <ul className="grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <li
            key={s.title}
            className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-7"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent-ink">
              <s.icon className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
            <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-5">
              {s.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
