import { publication } from './publication'

export const asset = (file: string) => `${import.meta.env.BASE_URL}archive/${file}`

export const eras = [
  {
    id: 'colonial', number: '01', years: '1880s', vi: 'Tiền tệ thời kỳ thuộc địa (những năm 1880)',
    title: 'Currency in Colonial times', art: 'one-piastre', color: 'bg-[#e5bdc9]',
  },
  {
    id: 'divided', number: '02', years: '1945-1975', vi: 'Việt Nam bị chia cắt (1945–1975)',
    title: 'Divided Vietnam', art: 'uncle-ho', color: 'bg-[#d2daba]',
  },
  {
    id: 'united', number: '03', years: '1980-now', vi: 'Việt Nam thống nhất (1980–nay)',
    title: 'United Vietnam', art: 'twenty-thousand', color: 'bg-[#e9d7a8]',
  },
]

export type Banknote = {
  id: string
  era: string
  title: string
  date: string
  desc: string
  back?: string
  side?: 'reverse' | 'detail' | 'scan'
}

export const banknotes: Banknote[] = [
  { id: 'first-paper', era: 'colonial', title: 'Thông Bảo Hội Sao', date: 'c. 1396', side: 'scan', desc: 'The magazine traces Vietnam’s first paper currency to the late fourteenth century, when paper notes circulated alongside copper coins.' },
  { id: 'one-piastre', era: 'colonial', title: 'One piastre', date: 'French Indochina', desc: 'A Bank of Indochina issue. Fine engraving, a circular watermark field and warm ink frame the denomination Une Piastre.' },
  { id: 'hundred-piastres', era: 'colonial', title: '100 piastres', date: 'French Indochina', side: 'reverse', desc: 'A blue Bank of Indochina note, inscribed Giấy bạc một trăm đồng. The denominations appear in both French and Vietnamese.' },
  { id: 'five-hundred-piastres', era: 'colonial', title: '500 piastres', date: 'French Indochina', desc: 'A high-denomination issue from the Bank of Indochina. The piastre remained central to trade even as rival currencies appeared during the war.' },
  { id: 'one-piastre-portrait', era: 'colonial', title: 'One piastre · portrait design', date: 'French Indochina', desc: 'A one-piastre note with a portrait at right and a building in the center.' },
  { id: 'one-piastre-boat', era: 'colonial', title: 'One piastre · boat design', date: 'French Indochina', desc: 'A one-piastre note with two figures seated in a boat.' },
  { id: 'one-piastre-multilingual', era: 'colonial', title: 'One piastre · multilingual design', date: 'French Indochina', side: 'reverse', desc: 'The reverse reads Giấy bạc một đồng and shows the value in several scripts.' },
  { id: 'five-hundred-piastres-landscape', era: 'colonial', title: '500 piastres · landscape design', date: 'French Indochina', back: 'five-hundred-piastres-landscape-back', desc: 'The magazine reproduces both sides of this yellow and blue-green 500-piastre design.' },
  { id: 'five-piastres', era: 'colonial', title: 'Five piastres', date: 'French Indochina', side: 'scan', desc: 'A purple-brown Bank of Indochina note with an engraved landscape and a circular watermark field.' },
  { id: 'uncle-ho', era: 'divided', title: '100 đồng', date: 'Resistance era', desc: 'An early Vietnamese issue bearing the portrait of Hồ Chí Minh. These notes were colloquially called Giấy bạc Cụ Hồ.' },
  { id: 'resistance-one-portrait', era: 'divided', title: 'One đồng · portrait design', date: 'Resistance era', desc: 'A dark one-đồng note with a central portrait and denominations in multiple scripts.' },
  { id: 'resistance-five', era: 'divided', title: 'Five đồng', date: 'Resistance era', back: 'resistance-five-back', desc: 'A vertically printed, ochre-colored note reproduced on both sides in the magazine.' },
  { id: 'southern-resistance', era: 'divided', title: '50 đồng', date: 'Southern resistance', back: 'southern-resistance-back', desc: 'A Southern resistance issue, part of the regional paper currency authorized from 1947. Colors and paper could differ from one print run to another.' },
  { id: 'southern-one', era: 'divided', title: 'One đồng · star design', date: 'Southern resistance', back: 'southern-one-back', desc: 'A one-đồng resistance note in blue ink on orange paper, with a star framing the portrait.' },
  { id: 'southern-hundred', era: 'divided', title: '100 đồng · star design', date: 'Southern resistance', back: 'southern-hundred-back', desc: 'The front sets a portrait inside a five-pointed star. The other side places two figures inside the star.' },
  { id: 'national-bank', era: 'divided', title: '500 đồng', date: 'National Bank', side: 'reverse', desc: 'National Bank notes gradually replaced the earlier financial notes. Imagery of labor and production helped distinguish one value from another.' },
  { id: 'bank-thousand', era: 'divided', title: '1,000 đồng · figures', date: 'National Bank · 1951', side: 'reverse', desc: 'A brown scan showing three standing figures and the printed date 1951.' },
  { id: 'thousand-portrait', era: 'divided', title: '1,000 đồng · portrait', date: 'Democratic Republic of Vietnam', desc: 'A red note showing a portrait of Hồ Chí Minh at left and a landscape across the center.' },
  { id: 'five-thousand', era: 'divided', title: '5,000 đồng', date: 'National Bank', desc: 'An example of the higher denominations that the National Bank issued in limited quantities.' },
  { id: 'green-hundred-detail', era: 'divided', title: '100 đồng · green portrait details', date: 'Democratic Republic of Vietnam', side: 'detail', desc: 'The enlarged details in the magazine show the green denomination panel and the portrait from the same note.' },
  { id: 'reform', era: 'divided', title: '500 đồng · tiger design', date: 'Republic of Vietnam', side: 'reverse', desc: 'A tiger is the main motif on this side of the Republic of Vietnam’s 500-đồng note.' },
  { id: 'one-dong', era: 'united', title: 'One đồng', date: 'State Bank of Vietnam', back: 'one-dong-back', desc: 'A small-denomination paper note from reunified Vietnam. Turn the note to compare its composition and landscape imagery.' },
  { id: 'blue-fifty-detail', era: 'united', title: '50 đồng · blue architectural details', date: 'State Bank of Vietnam', side: 'detail', desc: 'Two enlargements in the magazine show the building, denomination, and fine blue linework on the same side of the note.' },
  { id: 'paper-five-hundred', era: 'united', title: '500 đồng · paper', date: 'Socialist Republic of Vietnam', desc: 'A pink 500-đồng paper note carrying the national emblem and a portrait of Hồ Chí Minh.' },
  { id: 'twenty-thousand', era: 'united', title: '20,000 đồng', date: 'State Bank of Vietnam', back: 'twenty-thousand-back', desc: 'A blue paper issue with a portrait of Hồ Chí Minh on the front and an architectural scene on the reverse.' },
  { id: 'fifty-thousand', era: 'united', title: '50,000 đồng', date: 'State Bank of Vietnam', back: 'fifty-thousand-back', desc: 'The green paper issue pairs a portrait on the front with a landscape on the reverse.' },
  { id: 'paper-hundred-thousand', era: 'united', title: '100,000 đồng · paper', date: 'State Bank of Vietnam', back: 'paper-hundred-thousand-back', desc: 'A brown paper note with Hồ Chí Minh on the front and his stilt house on the reverse.' },
  { id: 'polymer-ten-thousand', era: 'united', title: '10,000 đồng · polymer', date: 'Polymer era', desc: 'The magazine shows the portrait side of this yellow-brown note and its transparent window.' },
  { id: 'polymer', era: 'united', title: '20,000 đồng · polymer', date: 'Polymer era', side: 'reverse', desc: 'This polymer issue shows the Japanese Covered Bridge in Hội An. Its transparent window is one of the distinctive features of the newer material.' },
  { id: 'polymer-hundred-thousand', era: 'united', title: '100,000 đồng · polymer', date: 'Polymer era', side: 'reverse', desc: 'The green polymer note shows the Temple of Literature in Hà Nội on its reverse.' },
  { id: 'green-fifty-detail', era: 'united', title: '50 đồng · green detail', date: 'Back-cover detail', side: 'detail', desc: 'The back cover reproduces a cropped view of pale green linework and the words Năm mươi đồng. The complete note is not shown.' },
]

export type Era = typeof eras[number]

export const initialIssue = {
  masthead: 'WALLET',
  subtitle: 'Vietnam’s Money, 1880 to Today',
  intro: 'An archival magazine tracing Vietnamese history through the banknotes that passed from hand to hand.',
  editor: publication.editor,
  bibliography: publication.bibliography,
  closing: publication.closing,
}

export type Issue = typeof initialIssue & {
  chapters: Record<string, { title: string; stories: string[] }>
  notes: Record<string, { title: string; desc: string }>
}

export const original: Issue = {
  ...initialIssue,
  chapters: Object.fromEntries(eras.map(era => [era.id, { title: era.title, stories: publication.chapters[era.id].map(story => story.text) }])),
  notes: Object.fromEntries(banknotes.map(note => [note.id, { title: note.title, desc: note.desc }])),
}
