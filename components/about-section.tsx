import Image from 'next/image'

const stats = [
  { value: '18년', label: '과일 유통 경력' },
  { value: '120+', label: '전국 계약 농가' },
  { value: '35만', label: '누적 고객' },
  { value: '98%', label: '재구매 만족도' },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-auto">
          <Image
            src="/images/farm.png"
            alt="농부가 과수원에서 잘 익은 감귤을 직접 수확하는 모습"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-6">
          <p className="text-sm font-medium tracking-widest text-accent">ABOUT US</p>
          <h2 className="font-serif text-3xl font-bold leading-snug text-balance md:text-4xl">
            농부의 정성과 소비자의 식탁을
            <br className="hidden md:block" /> 정직하게 잇습니다
          </h2>
          <div className="flex flex-col gap-4 leading-relaxed text-primary-foreground/80">
            <p>
              2008년 제주의 작은 감귤 농가에서 시작한 햇살과원은, &ldquo;과일은 가장 맛있을 때
              먹어야 한다&rdquo;는 단순한 믿음으로 지금까지 걸어왔습니다.
            </p>
            <p>
              중간 유통 단계를 줄이고 농가와 직접 계약해 공정한 가격을 지급하며, 수확부터
              배송까지 모든 과정을 직접 관리합니다. 그래서 농가는 더 좋은 과일에 집중하고,
              고객은 더 신선한 과일을 만날 수 있습니다.
            </p>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-primary-foreground/15 pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 text-sm text-primary-foreground/70">{stat.label}</dt>
                <dd className="order-1 font-serif text-3xl font-bold md:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
