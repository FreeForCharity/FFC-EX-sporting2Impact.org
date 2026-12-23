/** The frame every policy page shares: one main landmark, one heading, one date. */
export default function PolicyPage({
  title,
  updated,
  children,
}: {
  title: string
  updated?: string
  children: React.ReactNode
}) {
  return (
    <main id="main-content" className="site-main">
      <article className="prose">
        <h1>{title}</h1>
        {updated && <p className="updated">Effective date: {updated}</p>}
        {children}
      </article>
    </main>
  )
}
