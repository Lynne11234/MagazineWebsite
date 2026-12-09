// Transcribed from the magazine PDF. Print folios and repeated running heads are omitted.
export type PrintSection = {
  text: string
  title?: string
  kind?: 'lede' | 'quote' | 'plate' | 'rate'
  art?: string
  caption?: string
}

type Publication = {
  editor: string
  chapters: Record<string, PrintSection[]>
  bibliography: string
  closing: string
}

export const publication: Publication = {
  "editor": "Money is never just paper, it is a record of its time, carrying the history, economy and political state of the period that produced it.\n\nIn this issue, we follow Vietnamese currency across more than a century of upheaval. We begin with the French piastre, meant to bind a colony together, and the “piastre affair” that showed how a currency could be bent to serve speculators. We then turn to the resistance years, when notes were printed in forest hideouts on bamboo paper, no two notes are ever the same. These notes were more than a means of exchange. They represents the Vietnamese resistance and for the hardship of wartime, and people kept and used them as an act of faith in the revolutionary government. Finally, we arrive in the 1980s, when rationing, unpaid wages and the hard lessons of the 1985 exchange showed what happens when a currency loses public trust, and how Doi Moi began to rebuild it.\n\nWhat struck me most while putting this together is how often the story is told by the ordinary people who held the notes, as the notes changes throughout the years. There is a factory worker saving half a year for a fan, a banker recalling a lifetime of savings worth a chicken instead of a buffalo. Behind every denomination is a household doing the arithmetic.\n\nToday, polymer notes are giving way to QR codes and e-wallets, and cash may be on its way out. Before it goes, it is worth looking once more at what these small pieces of paper carried.\n\nThank you for reading this issue.",
  "chapters": {
    "colonial": [
      {
        "text": "Paper money is older in Vietnam than the French. The very first paper currency- “Thông Bảo Hội Sao” appeared during the Hồ Dynasty in the late 14th century, around 1396, and was used alongside metal copper coins.",
        "title": "First ever Vietnamese bill",
        "art": "first-paper"
      },
      {
        "text": "Before the ration books, there was cash, and more than one kind of it. This article follows the paper money of the colonial years and of a country split between governments, from French piastres to the first notes of an independent state.",
        "kind": "lede"
      },
      {
        "text": "The colonial story begins in the 1880s. In 1884, the French empire in Indo-China expanded to take in Annam and Tonkin, now Central and Northern Vietnam, in addition to Cochinchina, the area around the Mekong Delta and Saigon. In 1885, the French authorities introduced a new type of currency called the “silver piastre de commerce,” to be used across all the Indo-Chinese colonies. The move was meant to stabilize the monetary system of the region. Under French colonial administration, the Bank of Indochina (Banque de l’Indochine) issued paper money denominated in piastres.\n\nAs the French moved to consolidate the Indochinese Union in 1887, they created a common currency for the emerging colonial state: the Indochinese piastre. The decree of 1885 made the piastre de commerce legal tender for Indochina and pegged it to one Mexican dollar, or 24.4935 g of silver. In 1895 the colonial government reduced the silver content to stop the export of piastre coins, and from then on the currency was simply called the piastre. Later, the Bank of Indochina tied it to the French franc at 1 piastre to 10 francs, a rate that continued, at least nominally, until the Second World War.\n\nThe 100 piastres note held in the People’s Archive shows three women wearing the traditional clothing of Laos, Cambodia and Vietnam on its left side. Behind them stand trees local to each of their countries, and the border is decorated with illustrations of local flowers, possibly meant to flatter the figures in front. Because the note was made by French colonials, its design leans heavily on the Arts and Crafts movement, in particular Owen Jones’s idea of using flowers as a supporting element to the main subject, which can be seen in the border and the smaller ornaments.\n\nDuring the resistance against the French, local revolutionary authorities and the Viet Minh issued emergency and regional notes of their own, such as the Phieu Tiep Te, sometimes with validation stamps applied to French-era paper.",
        "title": "Indochina Cash",
        "art": "one-piastre"
      },
      {
        "text": "UNE PIASTRE\n\nMỘT ĐỒNG",
        "kind": "plate",
        "art": "one-piastre"
      },
      {
        "text": "On 9 March 1945 the Japanese overthrew French Indo-china in the coup de force, took control of the Bank of Indochina and the Institut d’émission, and began printing massive quantities of 500-piastre notes. Inflation followed just as fast. After the Japanese defeat in August 1945 the colonial piastre was no longer the unrivalled currency. When Ho Chi Minh declared the Democratic Republic of Vietnam on 2 September 1945, the new government also set about creating a national currency, the dong. From that point two currencies, one colonial and one national, competed with each other as the French moved to reimpose their state, their currency and their economic control.\n\nOn 17 November 1945 the French high commissioner in Saigon issued a currency confiscation order, meant to reduce inflation and to deny colonial money to the government in Hanoi. The 500-piastre notes the Japanese had issued were prohibited and demonetized with very little compensation, and the other notes had to be deposited and were blocked until 20 September 1946.\n\nOn 26 December 1945 the high commissioner’s office, led by the financial adviser François Bloch-Lainé, revalued the piastre.",
        "title": "The piastre at war, 1945 – 1953",
        "art": "five-hundred-piastres"
      },
      {
        "text": "The move was also designed to increase French exports to the colony.",
        "kind": "quote"
      },
      {
        "text": "CINQ CENTS PIASTRE\n\nNĂM TRĂM ĐỒNG",
        "kind": "plate",
        "art": "five-hundred-piastres"
      },
      {
        "text": "1 piastre=17 francs\n\n10 francs",
        "kind": "rate"
      },
      {
        "text": "from 10 French francs to 17, on the questionable assumption that Indochina had fared better than France during the war."
      },
      {
        "text": "The piastre stayed at 17 francs until May 1953. In the meantime, the overvalued rate gave rise to what became known as the “piastre affair.” Speculators bought piastres at the market price of ten francs, then presented the same piastres to the Office Indochinois des changes, which was legally obliged to buy them at seventeen. They made seven francs on every piastre, at the expense of the French taxpayer, and soldiers paid in francs benefited too. The French government tolerated the practice until the daily Le Monde exposed it in November 1952, in an article that caused the biggest scandal of the war since the affaire des généraux. Its source was a former employee of the Office des Changes in Saigon, Jacques Despuech, who went on to publish a book on the subject, Le Trafic des piastres, naming some of the highest-ranking leaders in Vietnam and France.\n\nUnder such scrutiny, the French government decided on 11 May 1953 to devalue the piastre to 10 francs, without consulting the Associated States of Indochina. The unilateral decision angered local leaders and only strengthened the wish of all three states to win full independence quickly, especially in financial matters. From this point the Associated States demanded, and obtained, fuller independence.",
        "title": "Piastre affair"
      }
    ],
    "divided": [
      {
        "text": "After the August Revolution in 1945, the Government of the Democratic Republic of Vietnam faced a situation in which multiple currencies circulated at once, including French Indo-chinese piastres, Japanese-issued notes and Chinese Nationalist currency. This posed the risk that the nation’s financial and monetary system could be controlled from outside. In that context, issuing an independent Vietnamese currency became an urgent task to affirm national sovereignty, stabilize the economy and serve the resistance war.\n\nThe period 1946 – 1949 was a special chapter in Vietnam’s monetary history, when the young government took its first steps in asserting economic independence by issuing its own currency alongside the resistance against French colonial forces.",
        "title": "After the August Revolution",
        "art": "uncle-ho"
      },
      {
        "text": "In order to break free from dependence on the Indochina Bank, the Government decided to issue an independent currency. On January 31, 1946, President Ho Chi Minh signed a decree authorizing the issuance of Vietnamese banknotes. The public soon referred to them as “Giay bac Cu Ho” (Uncle Ho banknotes) because his portrait appeared on the front of most denominations. The monetary unit was the dong, with 1 dong equal to 10 hao or 100 xu.\n\nPrinting took place in evacuation conditions, at facilities hidden in forested areas, particularly in Viet Bac, such as Chiem Hoa in Tuyen Quang. Notes of the same denomination could therefore vary in color, paper quality and finishing. This variety has since become a distinctive hallmark, and it makes resistance-era notes especially prized by collectors.\n\nBecause of wartime shortages, these notes were mainly printed using typographic or lithographic methods on low-quality paper such as bamboo or traditional handmade paper. Ink was sometimes uneven in color. Denominations were diverse, including 20 xu, 50 xu, 1 dong, 5 dong, 20 dong, 50 dong and 100 dong.\n\nOn the front, the portrait of President Ho Chi Minh was the dominant feature. The reverse often depicted workers, peasants and soldiers, as well as movements promoting production and literacy campaigns. The national title “Democratic Republic of Vietnam” and the denomination, in both numerals and Vietnamese words, were always present.\n\nAfter two to three years of trial and improvement, resistance-era artists such as Mai Van Hien and Nguyen Do Cung gradually raised the quality of the designs despite severe shortages. They skillfully combined folk decorative art with modern graphic elements. Guilloche patterns framing the denominations and intricate border motifs began to appear.",
        "title": "“Giay bac Cu Ho,” 1946 – 1949"
      },
      {
        "text": "Images became more vivid and detailed than those on the earliest 1946 issues. This lifted the notes aesthetically, and it also helped combat counterfeiting, as French forces reportedly circulated fake currency in liberated zones to undermine the resistance economy. These notes are widely regarded as among the most representative and beautiful of the early “Giay bac Cu Ho” period, and they embody the determination of Vietnam’s financial system amid wartime hardship."
      },
      {
        "text": "“...they embody the determination of Vietnam’s financial system amid wartime hardship.”",
        "kind": "quote"
      },
      {
        "text": "GIAY BAC NAM BO",
        "kind": "plate",
        "art": "southern-resistance"
      },
      {
        "text": "THE NATIONAL BANK",
        "kind": "plate",
        "art": "national-bank"
      },
      {
        "text": "The Southern currency issued between 1947 and 1949, commonly known as “Giay bac Nam Bo,” formed an important part of the resistance monetary system. It emerged under special circumstances, when the South was temporarily occupied and cut off from the central government.\n\nOn November 1, 1947, President Ho Chi Minh signed Decree No. 102/SL authorizing the Southern Resistance Administrative Committee to print and issue Vietnamese banknotes in the South. The aim was to affirm monetary sovereignty, mobilize financial resources for the resistance and gradually limit the influence of French-issued Indochinese currency in liberated areas.\n\nDue to shortages, Southern notes were printed on handmade or recycled paper produced locally. Paper quality, color and texture varied between print runs, which made large-scale counterfeiting virtually impossible. This feature has become a defining mark of Southern resistance currency.\n\nThese notes typically featured images promoting resistance and production, such as soldiers, workers and peasants. They bore the words “Vietnamese Banknote,” the denomination and the national title “Democratic Republic of Vietnam,” along with the signatures of representatives of the Ministry of Finance, commonly Minister Le Van Hien, and officials of the Southern Treasury or National Treasury.\n\nDenominations were diverse to meet wartime circulation needs. Smaller values such as 20 xu and 50 xu appeared around 1948. Medium denominations included 1 dong, 5 dong and 20 dong, while larger notes such as 50 dong and 100 dong were printed in significant quantities from 1948 to 1949.\n\nCollectors often nickname certain issues after their featured imagery, such as the 1 dong “guerrilla,” the 5 dong “militia” and the 20 dong “soldier.” The names reflect the spirit of resistance and the role of different forces in the struggle for national liberation.\n\nBeyond serving as a means of payment, Southern resistance currency symbolized patriotism and faith in the revolutionary government. Even in occupied areas, many people sought to use and preserve these notes as a gesture of support.",
        "title": "The Southern resistance currency “Giay bac Nam Bo”, 1947 – 1949"
      },
      {
        "text": "On May 6, 1951, Ho Chi Minh established the National Bank of Vietnam, which was entrusted with issuing banknotes and managing the treasury while seeking currency independence from the colonial currencies of the time. From then on, paper money issued by the National Bank entered official circulation. The “Financial Notes” system was gradually replaced by “Bank Notes,” and the authority to issue currency was centralized under the Bank. This helped standardize and stabilize the monetary system in the areas managed by the Democratic Republic of Vietnam and reduced fragmented local issuance.\n\nIn the same year, the resistance financial notes, including the Southern issues, were gradually replaced by a more unified and complete system.\n\nThe first National Bank notes appeared in 1951, with a relatively complete range of denominations, from small daily-use notes of 1, 2, 5, 10 and 20 dong to larger values of 50, 100, 200, 500 and 1,000 dong. Higher denominations such as 5,000 dong were issued later in limited quantities.\n\nThe design of the new money resembled earlier versions in many ways. The notable change was a distinct picture printed on the reverse of each denomination, so that every value could be told apart by its color and imagery. Front designs featured the portrait of President Ho Chi Minh, while the reverse depicted soldiers marching and fighting, labor production and the lives of workers, peasants and soldiers. Printing quality improved significantly compared to the early resistance years, with tighter layouts, more intricate patterns and more advanced techniques enhancing both appearance and resistance to counterfeiting.\n\nThe currency reform of 1951. When National Bank notes were introduced, the government set the exchange rate at 1 new bank dong for 10 old financial dong issued from 1946. The reform aimed to reduce the money in circulation, stabilize its value and strengthen public confidence in the new financial system.\n\nThe reform of 1959. After peace was restored in the North, another historic currency reform took place on February 28, 1959. Under this reform, 1 new dong issued in 1959 was exchanged for 1,000 old dong issued in 1951. A new monetary system was introduced, including coins of 1 xu, 2 xu and 5 xu, and paper notes of 1 hao, 2 hao, 5 hao, 1 dong, 2 dong, 5 dong and 10 dong. The designs were refined and elegant, reflecting the orientation toward building a stable northern economy along socialist lines.\n\nAfter the 1959 Constitution, the National Bank of Vietnam was officially renamed the State Bank of Vietnam. In October 1961, new State Bank notes were issued to replace the earlier National Bank currency in the North.",
        "title": "1951 – 1959: the National Bank",
        "art": "five-thousand"
      },
      {
        "text": "While the North built its own system, the Republic of Vietnam issued its own version of the dong, often called the piastre, from 1953 until the fall of Saigon. Notes of the South in this period are only touched on here; the material gathered for this issue follows the notes of the North in more detail.",
        "title": "And in the South"
      }
    ],
    "united": [
      {
        "text": "“Everything was rationed, and the wages could not follow.”",
        "kind": "quote",
        "caption": "Article by Nguyễn Hoài on Vnexpress"
      },
      {
        "text": "“Haunting” is the word Nguyễn Thị Phượng, from Ngô Quyền in Hải Phòng, uses when she recalls her family’s life in the early 1980s. She was a Level 3 worker at the Enamelled Aluminum Iron Factory, earning just 56 đồng a month. “Even a small desk fan cost 35 đồng. If we bought one, the whole family would have to go without food for a month. I had to save for half a year before I could finally afford a fan for the children,” she says. On evenings without a night shift she rushed to nearby shops to sew clothes for extra money, to support a family of five.\n\nHers was a typical story. Goods could not be freely bought and sold, and could not easily be moved from one locality to another. Wages were not enough to live on, which pushed people to look for other income, caused social problems and disrupted production. Meanwhile goods and materials were priced at only half their real market value, which distorted the economy and put further pressure on the state budget.\n\n“The economy had fallen into stagnation,” said Cao Sỹ Kiêm, later Governor of the State Bank of Vietnam, who was then a local leader in Thái Bình. “Private enterprises had no money to pay workers, production was declining, and wages were insufficient to survive. At that point, the country needed a comprehensive and groundbreaking reform that would directly tackle bureaucratic central planning and the subsidy system.”\n\nThat demand was reflected in the decisions of the 8th Plenum of the 5th Central Committee in August 1985, which introduced the “price–wage–currency” reform. Its aim was to end the centrally planned, bureaucratic subsidy mechanism and move toward socialist-oriented economic accounting."
      },
      {
        "text": "The period 1985 – 2003 was a crucial transition for Vietnam’s economy, from a centrally planned subsidized system to one operating under Doi Moi (reforms). These changes were clearly reflected in denominations, materials and issuance techniques.",
        "title": "1985: Doi Moi - The Reform",
        "art": "reform"
      },
      {
        "text": "After more than two months of research, the committee set up to oversee the reform tried to align the prices of goods with their production costs and real market values. Smaller reforms had already appeared on their own in various localities, particularly in the southern provinces, but they only became national policy after the committee’s decision.\n\nAll prices were converted into rice equivalents, with 1kg of rice valued at an average of 25 đồng. The state would announce fixed prices only for a few important commodities, such as gasoline, cement and iron. Under the new pricing system, workers and employees would be paid their wages in cash, in place of the subsidized payments in kind they had received before. Wages were expected to rise by about 20% at first, so that a person could live mainly on a salary, with enough income to sustain the capacity to work.\n\nTo put the new prices and wages into effect, the government needed 120 billion đồng. With money severely short, a proposal came up to issue a new currency in denominations ten times smaller than the old one, in the expectation that “6 billion đồng in new currency would have the same purchasing and circulation capacity as 60 billion đồng in the old currency.” It was approved, and the exchange took place on September 14, 1985.\n\nThe exchange covered the four largest denominations in circulation: 100, 50, 30 and 20 đồng. Notes of 10 đồng or less were temporarily allowed to circulate alongside the new money. Each household could exchange no more than 1,500 to 2,000 đồng, and businesses holding higher-tier licenses up to 5,000 đồng. On September 14 almost all production, business and schooling came to a standstill as the whole country turned its attention to the exchange.",
        "title": "Back to cash"
      },
      {
        "text": "The reform was meant to solve the economy’s troubles with a new way of thinking, but its flaws showed quickly. State-owned enterprises could not bear a tenfold rise in material prices, so the committee agreed to cut them by about 70 percent. Wages, first set to rise by 20 percent to cover inflation built up before August 1985, were finally raised by 100 percent. The money actually needed to pay them grew by as much as 220 percent, and many local authorities took the chance to promote large numbers of staff to higher pay grades, which fed inflation further.\n\nJust over three months after the exchange, the government and the State Bank had put into circulation nearly 1.4 times the amount of money recorded at the previous exchange, in 1978, to pay for the price and wage reforms. It was still not enough. Salaries went unpaid, materials and goods stayed scarce, and even with food prices raised tenfold, they did not cover the cost of production. The new đồng quickly lost its value. “That was how people could spend their entire lives saving money in a bank, only to find that what they had saved was enough to buy a buffalo, but when they withdrew it, they could only afford a chicken,” Kiêm said. “That was a painful lesson.”\n\nInflation exploded in 1986, passing 774 percent, while the retail price index rose by nearly 590 percent. It stayed at three digits for several years, fell to two digits in the early 1990s, and was brought under control gradually afterward.\n\nAs inflation surged in the early years of Doi Moi, higher denominations were introduced. In 1987 – 1988, 1,000 dong, 2,000 dong and 5,000 dong notes appeared. In 1990 – 1991, the 10,000 dong cotton note was issued, followed in 1994 by 50,000 dong and 100,000 dong cotton notes with elaborate designs. Notable imagery included the red-violet 10,000 dong note featuring Ha Long Bay, the light blue 20,000 dong note depicting a canned goods factory, the dark green 50,000 dong note with Nha Rong Wharf, and the brown 100,000 dong note showing the stilt house of President Ho Chi Minh.",
        "art": "twenty-thousand"
      },
      {
        "text": "From 2003, Vietnam began issuing polymer banknotes, a significant shift in the development of the national currency. The move aimed to strengthen anti-counterfeiting features, increase durability, resist tearing and water damage, and align with international practice.\n\nAt the same time, cotton paper notes, particularly in lower denominations, gradually played a smaller role in circulation.\n\nSince then, no further currency reform has taken place. Notes issued before and after 2003 continue to circulate concurrently under the law.\n\nToday, 100 percent of medium and large denominations are produced in polymer, with a unified design: the portrait of President Ho Chi Minh on the front and scenic landscapes, cultural and economic landmarks of the country on the reverse.\n\nPolymer notes incorporate modern security features such as transparent windows, latent images, color-shifting ink and ultraviolet-reactive serial numbers.",
        "title": "Polymer, from 2003",
        "art": "polymer"
      },
      {
        "text": "By 2026, Vietnam’s denomination system has remained largely stable, with no changes in face value and no new replacement issues. Policy direction now focuses on reducing cash usage and promoting electronic payments such as QR codes, bank cards and e-wallets.",
        "title": "Now"
      }
    ]
  },
  "bibliography": "Hoang Ha and Thanh Hue. “Eight decades of change on Vietnam’s banknotes.” VietNamNet Global, 18 February 2026. https://vietnamnet.vn/en/eight-decades-of-change-on-vietnam-s-banknotes-2491327.html (main source for Articles 1 and 3; the exhibition it describes was held at Q&T Polymer High Technology Co., Ltd.)\n\nHoàng Nhật Tuyên. “Days of Ration Coupons.” (Article 2. Original publication and link to be added.)\n\nNgan Nguyen, curator. “Vietnamese banknotes: Breaking into Independence.” People’s Archive. https://peoplesgdarchive.org/collection/259/vietnamese-banknotes-break-ing-into-independence\n\n“French Indochina 100 Piastres.” People’s Archive, added by Ngan Nguyen, 31 May 2024. https://peoplesgdarchive.org/item/14111/french-indochina-100-piastres\n\n“Democratic Republic of Vietnam banknote of 100 Dong” and “Socialist Republic of Vietnam banknote of 10 Dong.” People’s Archive, added by Ngan Nguyen, 22 June 2024.\n\nHoward A. Daniel. The Catalog and Guidebook of Southeast Asian Coins and Currency, vol. 1. Howard Daniel, 1997. (cited by the People’s Archive)\n\nOwen Jones. “General Principles” (1856), in The Grammar of Ornament. Princeton University Press, 2016. (cited by the People’s Archive)\n\nSaigoneer. Heritage feature on Vietnam’s first paper money (link supplied with the project notes; not quoted).\n\n“Currency, French Indochina.” Historical Dictionary of French Indochina, UQAM. https://indochine.uqam.ca/en/historical-dictionary/333-currency-french-indochina.html (Article 1, Indochina Cash)\n\n“Thời bao cấp” (the subsidy period). Encyclopedia entry supplied with the project notes; coupon values and rationing context for Article 2.\n\n“Price, Wages, and Money: A Painful Reform Before Đổi Mới.” VnExpress. Used in Article 3 and for the testimony in Article 2. https://vnexpress.net/gia-luong-tien-cuoc-cai-cach-xuong-mau-truoc-doi-moi-3513420.htm\n\n“Cotton banknotes to go out of circulation.” VOV / DTi News, 30 September 2012. https://dtinews.dantri.com.vn/vietnam-today/cotton-banknotes-to-go-out-of-circulation-20120930070555733.htm\n\n“Central bank rejects rumour small banknotes removed from circulation.” Viet Nam News, 24 January 2026. https://vietnamnews.vn/economy/1764456/central-bank-re-jects-rumour-small-banknotes-removed-from-circulation.html",
  "closing": "“People could spend their entire lives saving money in a bank, only to find that what they had saved was enough to buy a buffalo, but when they withdrew it, they could only afford a chicken.”"
}
