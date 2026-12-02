import { Sprout, ScanSearch, Snowflake, Truck } from 'lucide-react'

const steps = [
  {
    icon: Sprout,
    title: '계약 재배',
    desc: '토양과 재배 이력을 확인한 농가와만 계약하고, 재배 과정을 함께 관리합니다.',
  },
  {
    icon: ScanSearch,
    title: '3단계 선별',
    desc: '비파괴 당도 측정기와 숙련된 검수원의 눈으로 맛과 외관을 꼼꼼히 확인합니다.',
  },
  {
    icon: Snowflake,
    title: '콜드체인 보관',
    desc: '수확 직후 예냉 처리 후 품목별 최적 온도의 저온 창고에서 보관합니다.',
  },
  {
    icon: Truck,
    title: '익일 신선 배송',
    desc: '주문 후 출고해 다음 날 받아보실 수 있도록, 전국 신선 배송망을 운영합니다.',
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="mx-auto mb-14 flex max-w-xl flex-col gap-3 text-center">
          <p className="text-sm font-medium tracking-widest text-accent-ink">OUR PROMISE</p>
          <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">
            산지에서 식탁까지, 품질을 지키는 4가지 약속
          </h2>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-4 rounded-3xl bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-serif text-2xl font-bold text-foreground/15" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
