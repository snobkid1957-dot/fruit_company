import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:pb-24 md:pt-20">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-primary">
            Since 2008 · 제철 과일 유통 전문
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
            가장 맛있는 순간을
            <br />
            <span className="text-accent-ink">식탁</span>까지 전합니다
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
            햇살과원은 전국 계약 농가와 함께 당도와 신선도를 직접 확인한 제철 과일만을
            선별해, 가정과 기업 고객에게 산지의 맛 그대로 전달합니다.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              제철 과일 보기
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              회사 소개
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[4/4.6]">
            <Image
              src="/images/hero.png"
              alt="과수원 햇살 아래 나무 상자에 가득 담긴 귤, 사과, 배, 포도, 딸기"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 rounded-2xl bg-card px-5 py-4 shadow-lg md:-left-8">
            <p className="text-xs text-muted-foreground">오늘 아침 수확</p>
            <p className="font-serif text-xl font-bold">제주 노지 감귤</p>
            <p className="text-xs text-primary">평균 당도 12.5 Brix</p>
          </div>
        </div>
      </div>
    </section>
  )
}
