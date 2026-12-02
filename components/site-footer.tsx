import { Citrus } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-foreground">
            <Citrus className="size-4 text-accent" aria-hidden="true" />
            <span className="font-serif font-bold">햇살과원</span>
          </div>
          <address className="not-italic leading-relaxed">
            (주)햇살과원 · 대표 김햇살 · 사업자등록번호 000-00-00000
            <br />
            제주특별자치도 서귀포시 과원로 123
          </address>
        </div>
        <p>© 2026 Haetsal Orchard. All rights reserved.</p>
      </div>
    </footer>
  )
}
