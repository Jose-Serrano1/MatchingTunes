import { Disc3, Heart, House, ListMusic, ShieldCheck } from 'lucide-react'

export function AppSidebar() {
  return (
    <aside className="flex shrink-0 flex-col border-b border-border bg-card lg:min-h-screen lg:w-60 lg:border-b-0 lg:border-r">
      <div className="flex h-20 items-center justify-between gap-4 px-6 lg:px-7">
        <a href="#inicio" className="flex items-center gap-2.5 text-lg font-bold tracking-tight"><span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Disc3 className="size-5" /></span>MatchingTunes<span className="text-accent">.</span></a>
        <span className="text-xs text-muted-foreground lg:hidden">Tu música, a salvo</span>
      </div>
      <div className="hidden flex-1 flex-col justify-between px-4 pb-6 lg:flex">
        <div className="flex flex-col gap-7 pt-7">
          <div className="flex flex-col gap-2"><p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Tu espacio</p><nav aria-label="Navegación principal" className="flex flex-col gap-1"><a href="#inicio" aria-current="page" className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-3 text-sm font-semibold text-foreground"><House className="size-4 text-accent" /> Inicio</a><a href="#como-funciona" className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"><ListMusic className="size-4" /> Cómo funciona</a><a href="#tu-copia" className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"><ShieldCheck className="size-4" /> Tu copia</a></nav></div>
        </div>
        <div className="flex flex-col gap-3 rounded-xl bg-secondary p-4"><Heart className="size-4 text-accent" /><p className="text-sm font-semibold leading-5">Tus canciones cuentan tu historia.</p><p className="text-xs leading-5 text-muted-foreground">Que nunca se pierda la banda sonora.</p></div>
      </div>
    </aside>
  )
}
