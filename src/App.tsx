import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { asset, banknotes, eras, original } from './archive'
import type { Banknote, Era, Issue } from './archive'
import { publication } from './publication'
import type { PrintSection } from './publication'

type IconName = 'close' | 'zoom'
const iconPaths: Record<IconName, ReactNode> = {
  close: <path d="m6 6 12 12M18 6 6 18" />,
  zoom: <><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5M7 10h6m-3-3v6" /></>,
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>{iconPaths[name]}</svg>
}

const mono = 'font-mono text-sm font-medium tracking-[.065em]'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 border border-ink/35 px-4 hover:bg-ink hover:text-paper'
const solid = 'inline-flex min-h-12 items-center justify-center gap-4 bg-ink px-5 text-paper shadow-[3px_3px_0_#a64c68] hover:bg-rose'
const storageKey = 'wallet-issue-v2'

function Scan({ file, alt, className = '', lazy = false }: { file: string; alt: string; className?: string; lazy?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span role={alt ? 'img' : undefined} aria-label={alt ? `${alt}: scan unavailable` : undefined} className={`${className} grid place-items-center bg-paper p-3 text-center font-mono text-sm text-ink`}>Scan unavailable</span>
    : <img src={asset(`${file}.webp`)} alt={alt} className={className} loading={lazy ? 'lazy' : 'eager'} onError={() => setFailed(true)} />
}

function Wordmark({ name, className = '' }: { name: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return name === 'WALLET' && !failed
    ? <img className={className} src={asset('wallet.svg')} alt={name} onError={() => setFailed(true)} />
    : <span className={`${className} block break-words font-display font-bold leading-[.88] text-rose`}>{name}</span>
}

function MagazineCover({ issue, onRead, onFeatured, featuredTitle }: { issue: Issue; onRead: (era: Era) => void; onFeatured: () => void; featuredTitle: string }) {
  return <section aria-labelledby="cover-title" className="grid grid-cols-[76px_minmax(0,1fr)] overflow-hidden border-b border-rose/65 bg-[#fff8e6] shadow-[0_5px_0_#29372a29] sm:grid-cols-[minmax(158px,25%)_minmax(0,1fr)]">
    <div className="letterpress-paper relative flex min-h-[470px] flex-col items-center justify-between gap-4 bg-[#dc259d] py-5 text-[#241326] sm:min-h-[612px] sm:items-start sm:px-5 sm:py-6 lg:px-8">
      <Scan file="cover-vi" alt="VÍ" className="w-[54px] object-contain sm:w-[106px] lg:w-[140px]" />
      <div className={`${mono} hidden space-y-3 bg-[#fff8e6] px-2.5 py-2 uppercase sm:block lg:px-3`}>
        <p lang="vi">Tiền Việt Nam<br />1880 đến nay</p>
        <p className="[overflow-wrap:anywhere]">{issue.subtitle}</p>
      </div>
      <p className={`${mono} bg-[#fff8e6] px-2 py-1 text-center uppercase sm:self-center`}>Issue 01</p>
      <h1 id="cover-title" className="flex h-[238px] w-full shrink-0 items-center justify-center sm:h-[294px]">
        <span className="block w-[178px] shrink-0 -rotate-90 sm:w-[271px]"><Wordmark name={issue.masthead} className="w-full text-center text-2xl brightness-0 invert sm:text-4xl" /></span>
      </h1>
    </div>
    <div className="guilloche relative isolate ml-1.5 flex min-w-0 flex-col items-end justify-end overflow-hidden px-3 pt-36 pb-3 sm:ml-2 sm:px-5 sm:pt-40 sm:pb-5 lg:px-8 lg:pb-7">
      <Scan file="cover-engraving" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_43%]" />
      <Scan file="cover-overprint" alt="" className="absolute right-0 bottom-0 -z-10 h-[35%] w-[85%] object-cover object-right-bottom mix-blend-multiply sm:w-[74%]" />
      <button type="button" onClick={onFeatured} className={`${mono} absolute top-3 right-3 inline-flex min-h-11 max-w-[calc(100%-1.5rem)] items-center border border-[#662048] bg-[#fff8e6] px-3 py-2 text-left text-[#4a1839] hover:bg-ink hover:text-paper sm:top-5 sm:right-5`}>View {featuredTitle}</button>
      <div className="w-full max-w-[470px] border border-[#662048] bg-[#fff3df] px-3 py-3 text-[#411332] shadow-[4px_4px_0_#592449] sm:px-5 sm:py-4">
        <p lang="vi" className={`${mono} sm:hidden`}>Tiền Việt Nam, 1880 đến nay</p>
        <p className="mb-3 font-display text-2xl font-bold leading-tight sm:hidden">{issue.subtitle}</p>
        <div role="group" aria-label="Chapters in this issue" className="divide-y divide-[#98275f]/35 border-y border-[#98275f]/65">
          {eras.map(era => <button type="button" key={era.id} onClick={() => onRead(era)} className="block min-h-11 w-full px-1 py-2 text-left font-mono text-sm leading-snug hover:bg-[#eed0df] sm:text-right">
            <span lang="vi" className="hidden text-[#76224e] sm:block">{era.vi}</span>
            <span>{issue.chapters[era.id].title} ({era.years})</span>
          </button>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <p className="max-w-[29ch] font-serif text-sm leading-snug">{issue.intro}</p>
          <a href="#contents" className={`${solid} ${mono} px-3`}>Explore the issue</a>
        </div>
      </div>
    </div>
  </section>
}

type View = { kind: 'editor-note' } | { kind: 'edit' } | { kind: 'note'; note: Banknote }

function Paragraphs({ text, className = '' }: { text: string; className?: string }) {
  return <div className={className}>{text.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
}

function PrintedText({ part, text }: { part: PrintSection; text: string }) {
  if (part.kind === 'rate') {
    const [old, current] = text.split(/\n\s*\n/)
    return <div className="border-y-4 border-double border-rose/50 py-4 text-right font-display text-4xl leading-none text-rose sm:text-6xl"><p><s>{old}</s></p>{current && <p>{current}</p>}</div>
  }
  if (part.kind === 'quote') return <figure className="my-1 border-l-4 border-rose bg-[#dfd5bc] py-5 pr-5 pl-6">
    <blockquote className="font-display text-3xl font-semibold leading-tight text-rose sm:text-5xl">{text}</blockquote>
    {part.caption && <figcaption className={`${mono} mt-4`}>{part.caption}</figcaption>}
  </figure>
  if (part.kind === 'plate') return <figure className="guilloche grid justify-items-center gap-3 border-4 border-double border-rose px-4 py-5 sm:py-7">
    {part.art && <Scan file={part.art} alt={text.replace(/\s+/g, ' ')} lazy className="max-h-52 max-w-full border-4 border-paper shadow-[3px_3px_0_#972450]" />}
    <figcaption className="w-fit bg-paper px-4 py-2"><Paragraphs text={text} className="text-center font-display text-2xl font-semibold leading-tight text-rose sm:text-3xl" /></figcaption>
  </figure>
  return <div>
    {part.art && <Scan file={part.art} alt="" lazy className="mx-auto mb-5 max-h-55 max-w-full border-[5px] border-rose/70 bg-paper object-contain p-1 sm:float-right sm:mb-3 sm:ml-5 sm:max-w-[43%]" />}
    {part.title && <h4 className="mb-3 font-display text-3xl font-bold leading-tight sm:text-[2.15rem]">{part.title}</h4>}
    <Paragraphs text={text} className={`space-y-3 font-serif leading-[1.65] ${part.kind === 'lede' ? 'border-y border-rose/35 py-4 text-xl italic text-rose sm:text-2xl' : 'text-lg'}`} />
    <div className="clear-both" />
  </div>
}

function ChapterReader({ era, issue, onArchive }: { era: Era; issue: Issue; onArchive: () => void }) {
  const chapter = issue.chapters[era.id]
  return <article id="chapter-reader" tabIndex={-1} aria-labelledby="chapter-title" className="letterpress-paper min-w-0 scroll-mt-6 border border-ink/65 bg-[#f7efde] shadow-[4px_4px_0_#29372a24]">
    <div className={`${era.color} border-b-4 border-double border-ink/65 px-5 py-5 sm:px-8`}>
      <p className={`${mono} text-rose`}>{era.number} / {era.years}</p>
      <h3 id="chapter-title" className="mt-2 break-words font-display text-4xl font-bold leading-[.95] sm:text-6xl">{chapter.title}</h3>
      <p lang="vi" className="mt-3 font-mono text-sm">{era.vi}</p>
    </div>
    <div className="mx-auto grid max-w-[78ch] gap-7 px-5 py-6 sm:px-8 sm:py-8">
      {publication.chapters[era.id].map((part, i) => <PrintedText key={`${era.id}-${i}`} part={part} text={chapter.stories[i]} />)}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/35 pt-4">
        <a href="#contents" className={`${outline} ${mono}`}>Back to contents</a>
        <button className={`${solid} ${mono}`} type="button" onClick={onArchive}>Browse notes from this era</button>
      </div>
    </div>
  </article>
}

function Modal({ title, label, onClose, children }: { title: string; label: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const node = dialog.current
    if (node && !node.open) node.showModal()
    return () => { if (node?.open) node.close() }
  }, [])
  useEffect(() => {
    if (dialog.current) dialog.current.scrollTop = 0
    heading.current?.focus()
  }, [title, label])
  return <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(94vw,760px)] max-w-none overflow-y-auto border border-ink bg-paper text-ink shadow-2xl backdrop:bg-ink/65">
    <div className="px-5 py-6 sm:px-9 sm:py-8">
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-ink/30 pb-5">
        <div><p className={`${mono} mb-1 uppercase text-rose`}>{label}</p><h2 ref={heading} tabIndex={-1} id="dialog-title" className="font-display text-4xl font-bold leading-[.95] sm:text-6xl">{title}</h2></div>
        <button className={`${outline} min-w-11 shrink-0 px-0`} type="button" onClick={onClose} aria-label="Close dialog"><Icon name="close" className="size-5" /></button>
      </div>
      {children}
    </div>
  </dialog>
}

function NoteDetail({ note, issue, onNavigate, visible }: { note: Banknote; issue: Issue; onNavigate: (note: Banknote) => void; visible: Banknote[] }) {
  const [reverse, setReverse] = useState(false)
  const [zoom, setZoom] = useState(false)
  const notes = visible.some(item => item.id === note.id) ? visible : banknotes
  const position = notes.findIndex(item => item.id === note.id)
  const side = reverse && note.back ? note.back : note.id
  const sideLabel = reverse ? 'reverse' : note.side ?? 'front'
  return <>
    <div tabIndex={zoom ? 0 : undefined} aria-label={zoom ? 'Zoomed scan; scroll to pan' : undefined} className={`guilloche border border-rose/35 ${zoom ? 'max-h-[55vh] overflow-auto p-3' : 'grid min-h-40 place-items-center p-5 sm:p-9'}`}>
      <Scan key={side} file={side} alt={`${issue.notes[note.id].title}, ${sideLabel}`} className={zoom ? 'w-[155%] max-w-none shadow-md' : 'max-h-[46vh] w-full object-contain drop-shadow-md'} />
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {note.back && <button type="button" className={outline} onClick={() => setReverse(!reverse)}>{reverse ? 'Show front' : 'Show reverse'}</button>}
      <button type="button" className={outline} aria-pressed={zoom} onClick={() => setZoom(!zoom)}><Icon name="zoom" />{zoom ? 'Reset zoom' : 'Zoom in'}</button>
      <span className={`${mono} ml-auto uppercase text-rose`}>{sideLabel}</span>
    </div>
    <p className="my-6 font-serif text-lg leading-relaxed">{issue.notes[note.id].desc}</p>
    {notes.length > 1 && <div className="flex justify-between gap-3 border-t border-ink/25 pt-3">
      <button type="button" className={outline} onClick={() => onNavigate(notes[(position + notes.length - 1) % notes.length])}>Previous</button>
      <button type="button" className={outline} onClick={() => onNavigate(notes[(position + 1) % notes.length])}>Next</button>
    </div>}
  </>
}

const fieldClass = 'mt-1 w-full min-h-11 rounded-none border border-ink/40 bg-white/50 px-3 py-2 text-base text-ink'
function EditIssue({ issue, onSave }: { issue: Issue; onSave: (issue: Issue) => void }) {
  const [draft, setDraft] = useState(issue)
  const [section, setSection] = useState('cover')
  const chapter = eras.find(era => era.id === section)
  const note = banknotes.find(item => item.id === section)
  const changeChapter = (id: string, change: Partial<Issue['chapters'][string]>) => setDraft(d => ({ ...d, chapters: { ...d.chapters, [id]: { ...d.chapters[id], ...change } } }))
  const changeNote = (id: string, change: Partial<Issue['notes'][string]>) => setDraft(d => ({ ...d, notes: { ...d.notes, [id]: { ...d.notes[id], ...change } } }))
  function submit(event: FormEvent) { event.preventDefault(); onSave(draft) }
  return <form onSubmit={submit} className="grid gap-5">
    <p className="text-base leading-relaxed">Edit the web edition’s copy. Saving updates this browser tab, including after a refresh. It does not publish changes for other readers.</p>
    <label className="font-semibold">Section to edit
      <select className={fieldClass} value={section} onChange={e => setSection(e.target.value)}>
        <option value="cover">Cover</option><option value="editor">Editor’s notes</option><option value="back-matter">Bibliography and closing quote</option>
        <optgroup label="Chapters">{eras.map(era => <option key={era.id} value={era.id}>{draft.chapters[era.id].title}</option>)}</optgroup>
        <optgroup label="Banknotes">{banknotes.map(item => <option key={item.id} value={item.id}>{draft.notes[item.id].title} · {item.date}</option>)}</optgroup>
      </select>
    </label>
    {section === 'cover' && <>
      <label className="font-semibold">Masthead<input required maxLength={36} className={fieldClass} value={draft.masthead} onChange={e => setDraft({ ...draft, masthead: e.target.value })} /></label>
      <label className="font-semibold">Subtitle<input required maxLength={100} className={fieldClass} value={draft.subtitle} onChange={e => setDraft({ ...draft, subtitle: e.target.value })} /></label>
      <label className="font-semibold">Introduction<textarea required maxLength={350} rows={3} className={fieldClass} value={draft.intro} onChange={e => setDraft({ ...draft, intro: e.target.value })} /></label>
    </>}
    {section === 'editor' && <label className="font-semibold">Editor’s notes<textarea required rows={10} className={fieldClass} value={draft.editor} onChange={e => setDraft({ ...draft, editor: e.target.value })} /></label>}
    {section === 'back-matter' && <>
      <label className="font-semibold">Bibliography<textarea required rows={10} className={fieldClass} value={draft.bibliography} onChange={e => setDraft({ ...draft, bibliography: e.target.value })} /></label>
      <label className="font-semibold">Closing quote<textarea required rows={4} className={fieldClass} value={draft.closing} onChange={e => setDraft({ ...draft, closing: e.target.value })} /></label>
    </>}
    {chapter && <>
      <label className="font-semibold">Chapter title<input required maxLength={80} className={fieldClass} value={draft.chapters[chapter.id].title} onChange={e => changeChapter(chapter.id, { title: e.target.value })} /></label>
      {publication.chapters[chapter.id].map((story, index) => <label key={index} className="font-semibold">{story.title ?? `${story.kind ? story.kind[0].toUpperCase() + story.kind.slice(1) : 'Text'} · ${index + 1}`}<textarea required rows={story.text.length > 500 ? 8 : 4} className={fieldClass} value={draft.chapters[chapter.id].stories[index]} onChange={e => changeChapter(chapter.id, { stories: draft.chapters[chapter.id].stories.map((text, i) => i === index ? e.target.value : text) })} /></label>)}
    </>}
    {note && <>
      <label className="font-semibold">Banknote title<input required maxLength={80} className={fieldClass} value={draft.notes[note.id].title} onChange={e => changeNote(note.id, { title: e.target.value })} /></label>
      <label className="font-semibold">Description<textarea required rows={5} className={fieldClass} value={draft.notes[note.id].desc} onChange={e => changeNote(note.id, { desc: e.target.value })} /></label>
    </>}
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button type="button" className={outline} onClick={() => setDraft(original)}>Restore original copy</button>
      <button type="submit" className={solid}>Save session draft</button>
    </div>
  </form>
}

function loadIssue(): Issue {
  try {
    const saved = sessionStorage.getItem(storageKey)
    if (saved) {
      const draft = JSON.parse(saved) as Issue
      return { ...draft, notes: { ...original.notes, ...draft.notes } }
    }
    const legacy = sessionStorage.getItem('wallet-issue-v1')
    if (!legacy) return original
    const old = JSON.parse(legacy) as Issue
    return {
      ...original,
      masthead: old.masthead,
      subtitle: old.subtitle,
      intro: old.intro,
      editor: old.editor?.includes('means of exchange: people kept and used them as an act of faith') ? original.editor : old.editor ?? original.editor,
      chapters: Object.fromEntries(eras.map(era => {
        const title = old.chapters?.[era.id]?.title
        return [era.id, { ...original.chapters[era.id], title: title && title !== 'Currency in Colonial Times' ? title : era.title }]
      })),
      notes: { ...original.notes, ...old.notes },
    }
  }
  catch { return original }
}

export default function App() {
  const [issue, setIssue] = useState(loadIssue)
  const [view, setView] = useState<View | null>(null)
  const [chapter, setChapter] = useState(eras[0])
  const [eraFilter, setEraFilter] = useState('all')
  const [status, setStatus] = useState('')
  const trigger = useRef<HTMLElement | null>(null)
  const filtered = banknotes.filter(note => eraFilter === 'all' || note.era === eraFilter)
  const featured = banknotes[2]

  function open(next: View) {
    if (!view) trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setView(next)
  }
  function close() {
    setView(null)
    requestAnimationFrame(() => trigger.current?.focus())
  }
  function showEra(era: string) {
    setEraFilter(era)
    setView(null)
    requestAnimationFrame(() => {
      const archive = document.getElementById('archive')
      archive?.focus({ preventScroll: true })
      archive?.scrollIntoView()
    })
  }
  function readChapter(era: Era) {
    setChapter(era)
    requestAnimationFrame(() => {
      const reader = document.getElementById('chapter-reader')
      reader?.focus({ preventScroll: true })
      reader?.scrollIntoView()
    })
  }
  function save(next: Issue) {
    setIssue(next)
    try { sessionStorage.setItem(storageKey, JSON.stringify(next)); setStatus('Session draft saved.') }
    catch { setStatus('Draft updated, but browser storage is unavailable. Changes will be lost on refresh.') }
    close()
  }

  const activeTitle = view?.kind === 'note' ? issue.notes[view.note.id].title : view?.kind === 'edit' ? 'Edit the issue' : 'Editor’s Notes'
  const activeLabel = view?.kind === 'note' ? view.note.date : view?.kind === 'edit' ? 'Session draft' : 'A letter from the issue'

  return <div id="top" className="letterpress-paper min-h-screen bg-paper text-ink">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-paper focus:p-3">Skip to content</a>
    <header className="border-b-4 border-double border-paper/45 bg-rose text-paper">
      <div className="flex min-h-14 w-full items-center justify-end px-5 md:px-10 opacity-[1]">
        <nav aria-label="Main navigation" className={`${mono} flex min-w-0 flex-wrap items-center justify-end gap-x-4 sm:gap-x-8`}>
          <a href="#contents" className="flex min-h-11 items-center hover:underline">Contents</a>
          <a href="#archive" className="flex min-h-11 items-center hover:underline">Archive</a>
          <button type="button" onClick={() => open({ kind: 'editor-note' })} className="min-h-11 hover:underline">Editor’s Notes</button>
        </nav>
      </div>
    </header>

    <main id="main">
      <MagazineCover issue={issue} onRead={readChapter} onFeatured={() => open({ kind: 'note', note: featured })} featuredTitle={issue.notes[featured.id].title} />
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 2xl:px-0">
      <div className={`${mono} mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-ink/30 pb-2 uppercase sm:mt-7`}>
        <span>WALLET- FIRST EDITION</span><span lang="vi" className="text-rose">VÍ - XUẤT BẢN LẦN THỨ NHẤT</span>
      </div>

      <section id="contents" className="mt-12 scroll-mt-6 sm:mt-16" aria-labelledby="contents-title">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-4 border-double border-ink/60 pb-4">
          <div><p lang="vi" className={`${mono} mb-1 uppercase text-rose`}>Mục lục</p><h2 id="contents-title" className="font-display text-6xl font-bold leading-[.9] tracking-tight sm:text-7xl">Contents</h2></div>
          <p className={`${mono} pb-0.5 uppercase`}>✳ &nbsp; Currencies of Vietnam</p>
        </div>
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.9fr)] xl:gap-8">
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1" role="group" aria-label="Choose a chapter">
            {eras.map(era => <button key={era.id} type="button" aria-pressed={chapter.id === era.id} aria-controls="chapter-reader" onClick={() => readChapter(era)} className={`group relative flex min-w-0 items-start gap-3 border border-ink/55 px-3 py-4 text-left shadow-[3px_3px_0_#29372a29] hover:border-rose lg:px-4 ${chapter.id === era.id ? `${era.color} border-l-4 border-l-rose` : 'bg-[#f7efde]'}`}>
              <span aria-hidden="true" className="shrink-0 pt-0.5 font-display text-4xl leading-none text-rose lg:text-5xl">{era.number}</span>
              <span className="grid min-w-0 flex-1 gap-1.5">
                <span lang="vi" className="font-mono text-sm text-rose">{era.vi}</span>
                <span className="break-words font-display text-2xl font-bold leading-tight lg:text-3xl">{issue.chapters[era.id].title} ({era.years})</span>
              </span>
            </button>)}
            <a href="#bibliography" className={`${mono} flex min-h-11 items-center border-b border-ink/40 px-2 hover:text-rose sm:col-span-3 lg:col-span-1`}>Bibliography</a>
          </div>
          <ChapterReader era={chapter} issue={issue} onArchive={() => showEra(chapter.id)} />
        </div>
        <details id="bibliography" className="mt-7 scroll-mt-6 border-y-4 border-double border-ink/55 bg-[#eee0c3]">
          <summary className="min-h-11 cursor-pointer px-5 py-3 font-display text-3xl font-bold">Bibliography</summary>
          <Paragraphs text={issue.bibliography} className="max-w-[90ch] space-y-4 px-5 pb-6 font-serif text-base leading-relaxed [overflow-wrap:anywhere]" />
        </details>
        <blockquote className="mx-auto mt-8 max-w-[34ch] text-center font-display text-3xl font-semibold leading-tight text-rose sm:text-4xl">{issue.closing}</blockquote>
      </section>

      <section id="archive" tabIndex={-1} className="mt-14 scroll-mt-6 sm:mt-20" aria-labelledby="archive-title">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b border-ink/45 pb-4">
          <div><p lang="vi" className={`${mono} mb-1 uppercase text-rose`}>Bộ sưu tập</p><h2 id="archive-title" className="font-display text-6xl font-bold leading-[.9] tracking-tight sm:text-7xl">The Banknote Archive</h2></div>
          <p className="max-w-[32ch] font-serif text-base">Look closer at the notes, from hand-printed paper to the polymer đồng.</p>
        </div>
        <div role="group" aria-label="Filter by era" className="my-5 flex flex-wrap gap-2">
          {[{ id: 'all', years: 'All eras' }, ...eras].map(era => <button type="button" key={era.id} aria-pressed={eraFilter === era.id} onClick={() => setEraFilter(era.id)} className={`${outline} ${mono} ${eraFilter === era.id ? 'bg-ink text-paper' : ''}`}>{era.years}</button>)}
        </div>
        <p aria-live="polite" className={`${mono} mb-4 text-rose`}>{filtered.length} {filtered.length === 1 ? 'archive entry' : 'archive entries'}</p>
        {filtered.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(note => <button key={note.id} type="button" onClick={() => open({ kind: 'note', note })} className="group min-w-0 border border-ink/30 text-left hover:border-rose">
            <div className={`relative grid aspect-[1.9] w-full place-items-center overflow-hidden border-b border-ink/25 p-5 [isolation:isolate] ${eras.find(era => era.id === note.era)?.color ?? ''}`}>
              <span aria-hidden="true" className="guilloche absolute inset-0 -z-10 opacity-25 mix-blend-multiply" />
              <Scan file={note.id} alt="" lazy className="h-full min-h-0 w-full object-contain drop-shadow-md transition-transform group-hover:scale-[1.04]" />
            </div>
            <span className="block p-4">
              <span className="block break-words font-display text-3xl font-bold leading-none">{issue.notes[note.id].title}</span><span className="mt-1 block font-mono text-sm text-rose">{note.date}{note.side === 'detail' ? ' / Detail only' : ''}</span>
            </span>
          </button>)}
        </div> : <div className="border border-ink/30 p-6"><p className="mb-4 font-serif text-lg">No banknotes in this era.</p><button type="button" className={outline} onClick={() => setEraFilter('all')}>Show all eras</button></div>}
        <details className="mt-7 border-y-4 border-double border-ink/55 bg-[#eee0c3]">
          <summary className="min-h-11 cursor-pointer px-5 py-3 font-display text-3xl font-bold">Banknote detail spreads</summary>
          <div className="px-5 pb-5">
            <p className="mb-4 max-w-[65ch] font-serif text-base">The magazine also collects small crops of banknotes. These spreads preserve the engravings, portraits, and numerals as printed, including details where the full note isn’t shown.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {['banknote-mosaic-1', 'banknote-mosaic-2'].map((file, index) => <a key={file} href={asset(`${file}.webp`)} target="_blank" rel="noreferrer" className="block border border-ink/35 bg-paper p-2 hover:border-rose" aria-label={`Open ${index === 0 ? 'left' : 'right'} detail spread at full size in a new tab`}>
                <Scan file={file} alt={`Banknote detail mosaic, ${index === 0 ? 'left' : 'right'} half`} lazy className="w-full" />
              </a>)}
            </div>
          </div>
        </details>
      </section>

      <section className="my-14 grid items-center gap-6 border-y border-ink/35 py-8 sm:my-20 sm:grid-cols-[1fr_auto] sm:py-11" aria-labelledby="foreword-title">
        <div><p className={`${mono} mb-2 uppercase text-rose`}>From the editor</p><h2 id="foreword-title" className="font-display text-4xl font-bold sm:text-5xl">Money is never just paper.</h2></div>
        <button type="button" onClick={() => open({ kind: 'editor-note' })} className={`${outline} ${mono} justify-self-start`}>Read Editor’s Notes</button>
      </section>
      </div>
    </main>

    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 py-6 md:px-10 2xl:px-0">
        <div><p className="font-display text-3xl font-bold">{issue.masthead} — First Edition</p><p className="mt-1 font-mono text-sm">Currencies of Vietnam <span lang="vi">/ Tuyển Tập Tiền Giấy Việt Nam</span></p><p lang="vi" className="mt-2 font-mono text-sm">TIỀN VIỆT NAM 1880 ĐẾN NAY</p></div>
        <a href="#top" className={`${mono} inline-flex min-h-11 items-center border border-paper/50 px-3 hover:bg-paper hover:text-ink`}>Back to top</a>
      </div>
    </footer>

    <div role="status" aria-live="polite" className={status ? 'fixed bottom-4 right-4 z-10 max-w-[min(26rem,calc(100%-2rem))] border border-paper bg-ink px-4 py-3 text-sm text-paper shadow-lg' : 'sr-only'}>{status && <div className="flex items-center gap-3">{status}<button type="button" aria-label="Dismiss status" onClick={() => setStatus('')} className="grid size-11 shrink-0 place-items-center"><Icon name="close" /></button></div>}</div>

    {view && <Modal title={activeTitle} label={activeLabel} onClose={close}>
      {view.kind === 'editor-note' && <Paragraphs text={issue.editor} className="space-y-4 font-serif text-lg leading-relaxed" />}
      {view.kind === 'edit' && <EditIssue issue={issue} onSave={save} />}
      {view.kind === 'note' && <NoteDetail key={view.note.id} note={view.note} issue={issue} visible={filtered} onNavigate={note => open({ kind: 'note', note })} />}
    </Modal>}
  </div>
}
