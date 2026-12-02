import Image from 'next/image'

const products = [
  {
    name: '제주 노지 감귤',
    origin: '제주 서귀포',
    season: '11월 – 2월',
    desc: '해풍과 햇살을 머금어 새콤달콤한 맛의 균형이 뛰어납니다.',
    image: '/images/tangerine.png',
    alt: '초록 잎이 달린 제주 감귤',
  },
  {
    name: '청송 부사 사과',
    origin: '경북 청송',
    season: '10월 – 3월',
    desc: '큰 일교차 속에서 자라 아삭한 식감과 꿀처럼 진한 단맛을 냅니다.',
    image: '/images/apple.png',
    alt: '잎이 함께 놓인 붉은 사과',
  },
  {
    name: '논산 설향 딸기',
    origin: '충남 논산',
    season: '12월 – 4월',
    desc: '향이 진하고 과즙이 풍부해 그대로 먹어도, 디저트로도 좋습니다.',
    image: '/images/strawberry.png',
    alt: '도자기 그릇에 담긴 신선한 딸기',
  },
  {
    name: '김천 샤인머스캣',
    origin: '경북 김천',
    season: '8월 – 11월',
    desc: '씨 없이 껍질째 먹는 청포도로, 은은한 망고 향이 특징입니다.',
    image: '/images/grape.png',
    alt: '샤인머스캣 청포도 한 송이',
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium tracking-widest text-accent-ink">SEASONAL FRUITS</p>
          <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">
            지금, 가장 맛있는 제철 과일
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground">
          계절마다 산지를 직접 찾아 당도·크기·외관을 검수한 과일만 선보입니다.
        </p>
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <li key={p.name} className="group flex flex-col overflow-hidden rounded-3xl bg-card">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={p.image}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium">
                {p.season}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <p className="text-xs text-muted-foreground">{p.origin}</p>
              <h3 className="font-serif text-xl font-bold">{p.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
