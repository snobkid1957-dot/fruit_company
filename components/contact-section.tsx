import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const contacts = [
  { icon: Phone, label: '대표 전화', value: '1588-0000', href: 'tel:15880000' },
  { icon: Mail, label: '이메일', value: 'hello@haetsal.co.kr', href: 'mailto:hello@haetsal.co.kr' },
  { icon: MapPin, label: '본사', value: '제주특별자치도 서귀포시 과원로 123' },
  { icon: Clock, label: '상담 시간', value: '평일 09:00 – 18:00 (점심 12–13시)' },
]

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div className="grid gap-10 overflow-hidden rounded-[2rem] bg-accent p-8 text-accent-foreground md:grid-cols-2 md:p-14">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium tracking-widest">CONTACT</p>
          <h2 className="font-serif text-3xl font-bold leading-snug text-balance md:text-4xl">
            신선한 과일이 필요하신가요?
            <br />
            편하게 문의해 주세요
          </h2>
          <p className="max-w-sm leading-relaxed text-accent-foreground/80">
            개인 주문부터 기업 단체 주문, 납품 상담까지 담당 매니저가 친절하게 안내해
            드립니다.
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          {contacts.map((c) => {
            const content = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-foreground text-accent">
                  <c.icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-xs text-accent-foreground/70">{c.label}</span>
                  <span className="font-medium">{c.value}</span>
                </span>
              </>
            )
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    className="flex items-center gap-4 rounded-2xl bg-background/30 p-4 transition-colors hover:bg-background/50"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl bg-background/30 p-4">
                    {content}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
