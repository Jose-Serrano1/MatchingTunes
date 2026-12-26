import { ArrowDownToLine, ArrowRight, Check, FileJson, ListMusic, LockKeyhole, Music2, ShieldCheck } from 'lucide-react'

export function BackupWorkspace({ configured, connected }: { configured: boolean; connected: boolean }) {
  return (
    <main id="inicio" className="min-w-0 flex-1">
      <header className="flex h-20 items-center justify-between border-b border-border px-6 sm:px-10 lg:px-14">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span>Tu espacio</span><span className="text-border">/</span><span className="font-medium text-foreground">Inicio</span>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground"><span className={`size-2 rounded-full ${connected ? 'bg-accent' : 'bg-muted-foreground'}`} /> {connected ? 'Conectado' : 'Sin conectar'}</span>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
        <section className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-accent">TU BIBLIOTECA, A SALVO</p>
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">Tu música merece<br className="hidden sm:block" /> un lugar seguro<span className="text-accent">.</span></h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">Todas esas canciones que fuiste guardando, en una copia que siempre será tuya.</p>
        </section>

        <section aria-labelledby="connect-heading" className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex flex-col lg:flex-row">
            <div className="flex flex-1 flex-col items-start gap-5 p-7 sm:p-10 lg:py-12">
              <span className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-accent"><span className="size-2 rounded-full bg-accent" /> EMPIEZA AQUÍ</span>
              <div className="flex flex-col gap-3">
                <h2 id="connect-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Conecta con Spotify</h2>
                <p className="max-w-md text-sm leading-6 text-muted-foreground">Conecta tu cuenta para reunir tus playlists y preparar una copia de seguridad de tus canciones.</p>
              </div>
              <div className="flex flex-col items-start gap-3">
                {configured ? (
                  <a href="/api/auth/login/spotify" aria-describedby="connect-status" className="flex h-12 items-center gap-3 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    {connected ? 'Reconectar Spotify' : 'Conectar Spotify'} <ArrowRight aria-hidden="true" className="size-4" />
                  </a>
                ) : (
                  <button type="button" disabled aria-describedby="connect-status" className="flex h-12 items-center gap-3 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground opacity-75 disabled:cursor-not-allowed">
                    Conectar Spotify <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                )}
                <p id="connect-status" className="max-w-sm text-xs leading-5 text-muted-foreground">
                  {!configured ? 'Conexión temporalmente no disponible. La integración con Spotify aún necesita configurarse.' : connected ? 'Tu cuenta de Spotify está conectada.' : 'Te llevaremos a Spotify para autorizar el acceso de lectura.'}
                </p>
              </div>
              <p className="flex items-center gap-2 text-xs text-muted-foreground"><LockKeyhole aria-hidden="true" className="size-3.5" /> Tus credenciales nunca se muestran aquí.</p>
            </div>
            <div aria-hidden="true" className="flex min-h-56 items-center justify-center border-t border-border bg-secondary p-10 lg:w-[38%] lg:border-l lg:border-t-0">
              <div className="relative flex size-44 items-center justify-center">
                <div className="absolute h-32 w-32 -translate-x-8 -rotate-12 rounded-xl border border-border bg-card shadow-sm" />
                <div className="absolute h-32 w-32 translate-x-8 rotate-12 rounded-xl border border-border bg-card shadow-sm" />
                <div className="relative flex h-36 w-36 flex-col justify-between rounded-xl bg-primary p-5 text-primary-foreground shadow-lg">
                  <ListMusic className="size-8" strokeWidth={1.5} />
                  <div className="flex flex-col gap-1"><span className="text-sm font-semibold">tu música</span><span className="text-[10px] uppercase tracking-[0.18em] opacity-60">guardada contigo</span></div>
                </div>
                <span className="absolute -bottom-1 -right-1 flex size-11 items-center justify-center rounded-full border-4 border-secondary bg-accent text-accent-foreground"><Check className="size-5" /></span>
              </div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4"><div className="flex flex-col gap-1"><h2 className="text-xl font-semibold tracking-tight">Así de sencillo</h2><p className="text-sm text-muted-foreground">Tu colección, lista para acompañarte.</p></div><span className="hidden text-xs font-medium text-muted-foreground sm:block">HECHO PARA TU MÚSICA</span></div>
          <div className="grid gap-4 md:grid-cols-3">
            <Step icon={Music2} title="Conecta tu cuenta" description="Autoriza el acceso de lectura a tus playlists de Spotify." />
            <Step icon={ListMusic} title="Reúne tus playlists" description="Encuentra tus listas y las canciones que has guardado en ellas." />
            <Step icon={ArrowDownToLine} title="Guarda una copia" description="Descarga los datos de tu biblioteca para conservarlos contigo." />
          </div>
        </section>

        <section id="tu-copia" className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-4"><div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-accent"><FileJson className="size-5" /></div><div className="flex flex-col gap-1"><h2 className="font-semibold">Una copia que es realmente tuya</h2><p className="max-w-xl text-sm leading-6 text-muted-foreground">La copia incluirá información de tus canciones, no los archivos de audio.</p></div></div>
          <span className="flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground"><ShieldCheck className="size-4 text-accent" /> Tú tienes el control</span>
        </section>
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground"><span>Hecho para los recuerdos que suenan.</span><span>No afiliado con Spotify.</span></footer>
      </div>
    </main>
  )
}

function Step({ icon: Icon, title, description }: { icon: typeof Music2; title: string; description: string }) {
  return <article className="flex min-h-44 flex-col items-start gap-4 rounded-xl border border-border bg-card p-6"><div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent"><Icon aria-hidden="true" className="size-5" strokeWidth={1.7} /></div><div className="flex flex-col gap-1.5"><h3 className="text-sm font-semibold">{title}</h3><p className="text-sm leading-6 text-muted-foreground">{description}</p></div></article>
}
