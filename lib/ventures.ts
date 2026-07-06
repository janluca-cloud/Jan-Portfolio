export type VentureSection =
  | {
      kind: 'intro'
      eyebrow?: string
      title: string
      body: string
      stats?: { value: string; label: string }[]
    }
  | {
      kind: 'columns'
      eyebrow?: string
      title: string
      intro?: string
      columns: {
        heading: string
        accent?: boolean
        items: { title: string; text: string }[]
      }[]
    }
  | {
      kind: 'chart'
      title: string
      note: string
      unit: string
      bars: { label: string; value: number }[]
    }
  | {
      kind: 'table'
      eyebrow?: string
      title: string
      note?: string
      head: string[]
      rows: { cells: string[]; highlight?: boolean }[]
    }
  | {
      kind: 'steps'
      eyebrow?: string
      title: string
      steps: { index: string; title: string; text: string }[]
    }
  | {
      kind: 'features'
      eyebrow?: string
      title: string
      items: { index?: string; title: string; text: string }[]
      highlight?: { title: string; items: string[] }
    }
  | {
      kind: 'contact'
      title: string
      body: string
      contacts: { name: string; role?: string; email: string }[]
      phone?: string
      location?: string
    }

export interface VentureExtended {
  sections: VentureSection[]
}

export interface Venture {
  id: string
  index: string
  name: string
  category: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  detail: string[]
  highlights: { title: string; text: string }[]
  extended?: VentureExtended
}

export const ventures: Venture[] = [
  {
    id: 'swim-for-kids',
    index: '01',
    name: 'SWIM for Kids',
    category: 'Bildung & Bewegung',
    tagline: 'Schwimmen lernen heißt Vertrauen gewinnen – mit Freude und Sicherheit.',
    description:
      'Wasser ist Lebensraum, Bewegungsfeld und Therapie zugleich. SWIM for Kids ist eine pädagogische, moderne Schwimmschule, die Kindern mit Freude das Schwimmen vermittelt – mit gut ausgebildeten Trainern und hoher Kontinuität im Kurs.',
    image: '/images/swim.webp',
    imageAlt: 'Kinder lernen schwimmen in einem hellen, modernen Hallenbad',
    detail: [
      'SWIM for Kids ist mehr als klassischer Schwimmunterricht. Im Mittelpunkt steht die ganzheitliche Entwicklung von Kindern – motorisch, sozial und emotional. Der spielerische Zugang nimmt Ängste und schafft eine Umgebung, in der Vertrauen wachsen kann.',
      'Getragen wird das Angebot vom SWIM for Kids Förderverein e.V. als gemeinnütziges „Gesicht nach außen" und der SWIM for Kids GmbH für den operativen Betrieb – beide mit Sitz in Frankfurt am Main.',
    ],
    highlights: [
      { title: 'Individuelle Förderung', text: 'Niedriger Schlüssel von 10 Kindern auf 2 Trainer.' },
      { title: 'Qualifiziertes Team', text: 'Ausgebildete Trainerinnen und Trainer mit pädagogischem Ansatz.' },
      { title: 'Inklusiv & kontinuierlich', text: 'Zwei Inklusionsplätze pro Kurs, 10 Einheiten pro Kurs.' },
    ],
    extended: {
      sections: [
        {
          kind: 'intro',
          eyebrow: 'Das Problem',
          title: 'Rund 20 % der Kinder können nicht schwimmen',
          body: 'Laut einer Forsa-Umfrage für die DLRG (Januar 2023) konnten 2022 rund 20 Prozent der Kinder zwischen sechs und zehn Jahren nicht schwimmen. Die Ursachen: überfüllte oder zu kurze Kursangebote, zu wenige ausgebildete Schwimmlehrer, begrenzt verfügbare Bäder und Eltern, die das Schwimmen nicht mehr vermitteln können.',
          stats: [
            { value: '20 %', label: 'der 6- bis 10-Jährigen konnten 2022 nicht schwimmen' },
            { value: '10 : 2', label: 'Betreuungsschlüssel – 10 Kinder auf 2 Trainer' },
            { value: '10', label: 'Einheiten pro Kurs für nachhaltige Wassersicherheit' },
          ],
        },
        {
          kind: 'features',
          eyebrow: 'Unser Anspruch',
          title: 'Unser Schwimmkonzept',
          items: [
            { title: 'Qualitativ hochwertiges Training', text: 'Qualifizierte, sehr gut vorbereitete Trainer mit pädagogischem Ansatz.' },
            { title: 'Begrenzte Kursgröße', text: 'Niedriger Verteilungsschlüssel von 10 Kindern auf 2 Trainer.' },
            { title: 'Inklusives Konzept', text: 'Zwei Plätze pro Kurs für Kinder mit körperlicher oder geistiger Beeinträchtigung.' },
            { title: 'Längere Kursdauer', text: 'In der Regel 10 Einheiten – für bessere Lernergebnisse und höhere Wassersicherheit.' },
          ],
        },
        {
          kind: 'columns',
          eyebrow: 'Vom Baby bis zum Profi',
          title: 'Unser Kursangebot',
          intro: 'Ein durchgängiger Lernpfad – von der ersten Wassererfahrung bis zu Spezialkursen für Fortgeschrittene.',
          columns: [
            {
              heading: 'Wassergewöhnung',
              items: [
                { title: 'Babyschwimmen', text: 'Ab 6 Monaten, gemeinsam mit den Eltern – Körpergefühl und Freude am Wasser.' },
                { title: 'Kleinkind-Kurse', text: 'Ab 2–3 Jahren, erster Kontakt mit Wasser und kleine Routinen zur Selbstrettung.' },
              ],
            },
            {
              heading: 'Schwimmen lernen',
              accent: true,
              items: [
                { title: 'Seepferdchen-Kurs', text: 'Ab 4/5 Jahren – Brust- & Rückenschwimmen mit dem „3-Punkt-Konzept".' },
              ],
            },
            {
              heading: 'Fortgeschrittene',
              items: [
                { title: 'Bronze-Kurs', text: 'Sicherheit im Wasser, erweiterte Baderegeln und Streckentauchen.' },
                { title: 'Silber & Gold', text: 'Ausdauer, Technik und Erste-Hilfe-Regeln inkl. stabiler Seitenlage.' },
              ],
            },
            {
              heading: 'Fokus & Spezialkurse',
              items: [
                { title: 'Kraul-Kurs', text: '8–14 Jahre, ab Silberabzeichen – Technik, Ausdauer und Tempo.' },
                { title: 'Mermaid / Merman', text: 'Ab 7 Jahren mit Bronze – elegant mit der Flosse durchs Wasser.' },
              ],
            },
          ],
        },
        {
          kind: 'features',
          eyebrow: 'Kooperation',
          title: 'Vorteile durch SWIM for Kids',
          items: [
            { title: 'Sicherheit', text: 'Mehr Kinder, die sich sicher im Wasser bewegen können.' },
            { title: 'Gesundheit', text: 'Kinder werden sportlich aktiv und entwickeln Selbstbewusstsein.' },
            { title: 'Soziale Kompetenz', text: 'Wir stärken die sozialen Fähigkeiten der Kinder.' },
            { title: 'Ausbildung', text: 'Wir schaffen Sportstrukturen und bilden Menschen in der Region aus.' },
            { title: 'Gemeinschaft', text: 'Wir schaffen Gemeinschaft und arbeiten kooperativ mit Partnern.' },
            { title: 'Zusammenarbeit', text: 'Mit Gemeinden, Sportstätten und Bädern für besseren Zugang.' },
          ],
          highlight: {
            title: 'Wir suchen Schwimmbäder',
            items: [
              'In Frankfurt und bis zu 100 km Entfernung',
              'Mit einer Wassertiefe zwischen 50 und 200 cm',
              'Stundenweise, halb- oder ganztags für Schwimmunterricht',
              'An jedem Wochentag (Mo–So)',
            ],
          },
        },
        {
          kind: 'contact',
          title: 'Partnerschaftlich zusammenarbeiten',
          body: 'Wir freuen uns, mit Ihnen eine partnerschaftliche Zusammenarbeit zu besprechen – ob als Bad, Gemeinde oder Kooperationspartner. Zu den bestehenden Partnern zählen u. a. das Maritim Hotel Frankfurt, das Taunabad Oberursel, der Landessportbund Hessen und das Waldschwimmbad Neu-Isenburg.',
          contacts: [
            { name: 'Jan Luca Nehrbass', role: 'Co-Founder & Operations Lead', email: 'jan@swimforkids.de' },
          ],
          location: 'Frankfurt am Main',
        },
      ],
    },
  },
  {
    id: 'real-estate',
    index: '02',
    name: 'Real Estate',
    category: 'Immobilien & Quartiere',
    tagline: 'Raum schaffen – nachhaltig und zukunftsorientiert.',
    description:
      'Die Immobilienbranche befindet sich im Wandel: Ökologische, soziale und wirtschaftliche Aspekte prägen moderne Projektentwicklung und Bestandshaltung. Im Fokus stehen dabei energieeffiziente Gebäude, flexible Nutzungskonzepte und lebenswerte Quartiere. Nachhaltiges Real Estate Management verbindet Verantwortung mit wirtschaftlicher Stärke – und legt das Fundament für die Städte von morgen.',
    image: '/images/realestate.webp',
    imageAlt: 'Modernes nachhaltiges Wohngebäude mit Holzfassade und Begrünung',
    detail: [
      'Nachhaltiges Real Estate denkt Gebäude über ihren gesamten Lebenszyklus hinweg. Von der Planung über die Materialwahl bis zum Betrieb entstehen Immobilien, die ökologisch verantwortungsvoll und wirtschaftlich tragfähig sind.',
      'Lebenswerte Quartiere brauchen mehr als Wohnraum: durchdachte Infrastruktur, Grünflächen und flexible Nutzungskonzepte machen den Unterschied zwischen einem Gebäude und einem lebendigen Ort.',
    ],
    highlights: [
      { title: 'Energieeffizienz', text: 'Gebäude mit niedrigem Verbrauch und intelligenter Gebäudetechnik.' },
      { title: 'Lebenswerte Quartiere', text: 'Räume, die Gemeinschaft und Lebensqualität fördern.' },
      { title: 'Werterhalt', text: 'Langfristige Perspektive statt kurzfristiger Rendite.' },
    ],
  },
  {
    id: 'agriverde',
    index: '03',
    name: 'Agriverde',
    category: 'Industrieller Hanf & Rohstoffe',
    tagline: 'Industrieller Hanf für CO₂-negative Rohstoffe – vom Feld bis zum Endprodukt in Europa.',
    description:
      'Nutzhanf ist eine der ältesten Kulturpflanzen der Welt – und gleichzeitig eine der innovativsten. Agriverde überführt diesen Rohstoff in ein dezentrales, energieautarkes Verarbeitungsmodell für Automotive und Bauindustrie. Kurze Lieferketten, Vollverwertung und Eigenenergie machen aus CO₂-armem Hanf eine industrielle CO₂-Senke.',
    image: '/images/cropx.webp',
    imageAlt: 'Nutzhanffeld im goldenen Abendlicht',
    detail: [
      'Über 70 % des in der EU geernteten Hanfstrohs bleiben ungenutzt oder werden unverarbeitet exportiert – bei lediglich zwölf industriellen Dekortikationswerken EU-weit. Gleichzeitig verpflichten CSRD/ESRS-E1 und steigende EU-ETS-Preise Automobilzulieferer und Bauträger zu dokumentierten, CO₂-armen Lieferketten.',
      'Agriverde schließt diese Lücke mit dezentralen Hubs, die Hanf im Umkreis von 50–100 km verarbeiten. Faser, Schäben und Biomasse werden vollständig genutzt, angetrieben von Photovoltaik und Wärmepumpe – so entsteht regionale Wertschöpfung mit negativer CO₂-Bilanz.',
    ],
    highlights: [
      { title: 'Dezentrales Hub-Modell', text: 'Kurze Lieferketten von 50–100 km statt Importabhängigkeit.' },
      { title: 'CO₂-negativ', text: 'PV und Wärmepumpe machen die Hubs weitgehend energieautark.' },
      { title: 'Zwei Endmärkte', text: 'Automotive und Bau – diversifiziertes Abnahmerisiko.' },
    ],
    extended: {
      sections: [
        {
          kind: 'intro',
          eyebrow: 'Information für Forschungspartner',
          title: 'Ausgangslage',
          body: 'Über 70 % des in der EU geernteten Hanfstrohs bleiben ungenutzt oder werden unverarbeitet exportiert – bei lediglich zwölf industriellen Dekortikationswerken EU-weit. Gleichzeitig verpflichten CSRD/ESRS-E1 und steigende EU-ETS-Preise Automobilzulieferer und Bauträger zu dokumentierten, CO₂-armen Lieferketten.',
          stats: [
            { value: '12', label: 'Dekortikationswerke in der EU' },
            { value: '70 %+', label: 'der EU-Hanfernte ungenutzt' },
            { value: '94,3 Mrd. $', label: 'Markt Hanf-Baustoffe bis 2033' },
          ],
        },
        {
          kind: 'columns',
          title: 'Das Verarbeitungsmodell',
          intro: 'Vom Feld bis zum Endprodukt – vollständig in Europa. Dezentrale Verarbeitung im 50–100 km Radius rund um jeden Agriverde Hub.',
          columns: [
            {
              heading: 'Flächenstrategie',
              items: [
                { title: 'Westeuropa', text: 'Brachflächen-Rotation im Einzugsgebiet von 50–100 km.' },
                { title: 'Osteuropa', text: 'Vollbetrieb auf langfristig gepachteten Flächen.' },
              ],
            },
            {
              heading: 'Agriverde Hub',
              accent: true,
              items: [
                { title: 'Dekortikation', text: 'Zwei Maschinen im 3-Schicht-Betrieb.' },
                { title: 'Photovoltaik', text: 'Dachleasing – energieautarker Betrieb.' },
                { title: 'Wärmepumpe', text: 'Prozesswärme für den Hub.' },
                { title: 'Vollverwertung', text: 'Faser, Schäben und Biomasse ohne Reststoff.' },
              ],
            },
            {
              heading: 'Endmärkte',
              items: [
                { title: 'Automotive / OEM', text: 'Langfaser für naturfaserverstärkte Kunststoffe – bis 80 % niedrigerer CO₂-Fußabdruck als Glasfaser.' },
                { title: 'Bauindustrie', text: 'Schäben für Hempcrete & Dämmung – CO₂-negativ über den Gebäudelebenszyklus.' },
              ],
            },
          ],
        },
        {
          kind: 'chart',
          title: 'CO₂-Bilanz im Materialvergleich',
          note: 'kg CO₂-Äquivalente pro kg Baustoff, Cradle-to-Gate (eigene Auswertung auf Basis veröffentlichter LCA-Studien).',
          unit: 'kg CO₂e / kg',
          bars: [
            { label: 'Hanfdämmung', value: -2.3 },
            { label: 'Mineralwolle', value: 1.75 },
            { label: 'EPS-Dämmung', value: 4.25 },
          ],
        },
        {
          kind: 'features',
          title: 'Fünf Alleinstellungsmerkmale',
          items: [
            { index: '01', title: 'Dezentrales Hub-Modell', text: 'Kurze Lieferketten von 50–100 km statt Importabhängigkeit.' },
            { index: '02', title: 'Vollverwertung ohne Reststoff', text: 'Faser, Schäben und Biomasse werden vollständig genutzt.' },
            { index: '03', title: 'CO₂-negativ durch Eigenenergie', text: 'PV und Wärmepumpe machen Hubs weitgehend energieautark.' },
            { index: '04', title: 'Zwei Endmärkte gleichzeitig', text: 'Automotive und Bau – diversifiziertes Abnahmerisiko.' },
            { index: '05', title: 'Flexible Flächenstrategie', text: 'Rotation in Westeuropa, Vollbetrieb in Osteuropa.' },
          ],
          highlight: {
            title: 'Warum jetzt',
            items: [
              'CSRD/ESRS-E1 verpflichtet OEMs und Bauträger zu dokumentierter Scope-3-Transparenz.',
              'Strukturelle Unterversorgung: 12 EU-Werke decken die wachsende Nachfrage bei weitem nicht.',
              'Lokale Verarbeitung mit Ökostrom macht aus CO₂-armem Rohstoff eine industrielle CO₂-Senke.',
            ],
          },
        },
        {
          kind: 'contact',
          title: 'Aktueller Stand & gesuchte Zusammenarbeit',
          body: 'Agriverde befindet sich im Aufbau der ersten Hub-Standorte. Wir suchen aktiv wissenschaftliche Partner für Anbauversuche, Verarbeitungstechnik, Materialentwicklung und Lebenszyklusanalysen.',
          contacts: [
            { name: 'Jan Nehrbass', role: 'Gründer & Geschäftsführer, Agriverde', email: 'jan@agriverde.eu' },
          ],
          location: 'Frankfurt am Main',
        },
      ],
    },
  },
  {
    id: 'lohforst',
    index: '04',
    name: 'Lohforst',
    category: 'Wald & Naturkapital',
    tagline: 'Wir schaffen Naturkapital.',
    description:
      'Lohforst erschließt das Wertpotenzial von Waldflächen – durch Ökopunkte und CO₂-Zertifikate. Aus dem Umbau von Nadelforst zu naturnahem Laubwald entsteht messbare ökologische Aufwertung, die als gesetzliche Kompensation und als Klimaschutzleistung vermarktet werden kann. Ohne Kapitaleinsatz für die Waldbesitzer.',
    image: '/images/lohforst.webp',
    imageAlt: 'Mischwald im Übergang von Nadelforst zu naturnahem Laubwald im Morgenlicht',
    detail: [
      'Wird Nadelforst zu naturnahem Laubwald umgebaut, entsteht eine messbare ökologische Aufwertung – die nach §15 BNatSchG als gesetzliche Kompensation für Baueingriffe verkauft werden kann. Zusätzlich lässt sich das Klimaschutzpotenzial über international anerkannte CO₂-Zertifikate in bares Geld verwandeln.',
      'Lohforst trägt dabei alle Investitionen für Analyse, Zertifizierung und Vermarktung. Die Waldbesitzer profitieren über ein transparentes, vertraglich gesichertes Revenue-Share-Modell – bei unveränderter Regelbewirtschaftung.',
    ],
    highlights: [
      { title: 'Kein Kapitaleinsatz', text: 'Lohforst trägt alle Kosten für Analyse, Zertifizierung und Vermarktung.' },
      { title: 'Bis 100.000 € / ha', text: 'Bruttoerlös pro Hektar – einmalig und im Optimalfall.' },
      { title: 'Regelbewirtschaftung', text: 'Die forstliche Bewirtschaftung läuft unverändert weiter.' },
    ],
    extended: {
      sections: [
        {
          kind: 'intro',
          eyebrow: 'Naturschutz wird zur Einnahmequelle',
          title: 'Wertpotenzial statt nur Holz',
          body: 'Der Umbau von Nadelforst zu naturnahem Laubwald schafft eine ökologische Aufwertung, die sich gleich doppelt vermarkten lässt: als Ökopunkte für die gesetzliche Eingriffskompensation und als CO₂-Zertifikate für Unternehmen mit Klimazielen. Für Waldbesitzer entsteht so eine neue Einnahmequelle – ohne eigenes Investitionsrisiko.',
          stats: [
            { value: 'bis 100.000 €', label: 'Bruttoerlös pro Hektar – einmalig, ohne Kapitaleinsatz' },
            { value: 'bis 260.000 Pkt.', label: 'Ökopunkte pro Hektar aus Waldumbau Nadel → Laub' },
            { value: '0 €', label: 'Kosten für Sie – Lohforst trägt alle Investitionen' },
          ],
        },
        {
          kind: 'table',
          eyebrow: 'Ökopunkte',
          title: 'Ökologische Aufwertung nach Waldtyp',
          note: 'Marktpreis 0,35–2,00 € pro Punkt · Erlös 67.500–100.000 € / ha · Einbuchung ins NATUREG bis 31.12.2026 erforderlich.',
          head: ['Waldtyp', 'Punkte / m²'],
          rows: [
            { cells: ['Nadelforst (Ist-Zustand)', '8–16'] },
            { cells: ['Laubmischwald', '18–28'] },
            { cells: ['Naturnaher Laubwald ✓', '30–44'], highlight: true },
          ],
        },
        {
          kind: 'columns',
          title: 'Zwei Erlösquellen aus einer Fläche',
          intro: 'Lohforst kombiniert die gesetzliche Kompensation über Ökopunkte mit der aktiven Vermarktung von CO₂-Zertifikaten.',
          columns: [
            {
              heading: 'Ökopunkte',
              items: [
                { title: '§15 BNatSchG', text: 'Aufwertung als gesetzliche Kompensation für Baueingriffe verkaufbar.' },
                { title: 'Erlös 67.500–100.000 € / ha', text: 'Bei einem Marktpreis von 0,35–2,00 € pro Punkt.' },
                { title: 'Frist 31.12.2026', text: 'Einbuchung ins NATUREG rechtzeitig erforderlich.' },
              ],
            },
            {
              heading: 'CO₂-Zertifikate',
              accent: true,
              items: [
                { title: 'VCS & Gold Standard', text: 'Zertifizierung nach international anerkannten Standards.' },
                { title: 'Aktive Vermarktung', text: 'Direktvertrieb an Unternehmen mit CO₂-Zielen.' },
                { title: 'Monitoring & Reporting', text: 'Langfristige Überwachung mit transparenten Berichten.' },
              ],
            },
          ],
        },
        {
          kind: 'features',
          eyebrow: 'Warum Lohforst?',
          title: 'Ihre Vorteile auf einen Blick',
          items: [
            { title: 'Kein Kapitaleinsatz', text: 'Lohforst trägt alle Kosten für Analyse, Zertifizierung und Vermarktung.' },
            { title: 'Revenue-Share', text: 'Transparente, vertraglich gesicherte Beteiligung an den Erlösen.' },
            { title: 'Regelbewirtschaftung', text: 'HessenForst arbeitet unverändert weiter.' },
            { title: 'Regionales Netzwerk', text: 'Direkte Kontakte in Rhein-Main, dem nachfragestärksten Naturraum Hessens.' },
          ],
        },
        {
          kind: 'steps',
          eyebrow: 'In 5 Schritten',
          title: 'Der Weg zu Ihren Erlösen',
          steps: [
            { index: '01', title: 'Analyse', text: 'Potenzialgutachten in Euro – kostenfrei und individuell.' },
            { index: '02', title: 'Ökokonto', text: 'UNB-Genehmigung und Einbuchung ins NATUREG.' },
            { index: '03', title: 'Forward', text: 'Käufer sichern und Erlöse vertraglich fixieren.' },
            { index: '04', title: 'Waldumbau', text: 'Umsetzung der Maßnahmen durch Lohforst.' },
            { index: '05', title: 'Auszahlung', text: 'Langfristige Betreuung und transparentes Reporting.' },
          ],
        },
        {
          kind: 'contact',
          title: 'Kostenfreie Potenzialanalyse',
          body: 'Die Angaben basieren auf einer Modellrechnung für Nadelforst-Dominanzbestände. Ihre individuelle Potenzialanalyse ist kostenfrei – sprechen Sie uns an.',
          contacts: [{ name: 'Lohforst GmbH i. G.', role: 'Wald & Naturkapital', email: 'info@lohforst.de' }],
          phone: '+49 176 40587546',
          location: 'Frankfurt am Main',
        },
      ],
    },
  },
  {
    id: 'erneuerbare-energien',
    index: '05',
    name: 'Erneuerbare Energien',
    category: 'Energie & Infrastruktur',
    tagline: 'Energie neu gedacht – für eine lebenswerte Zukunft.',
    description:
      'Erneuerbare Energien sind mehr als nur eine Alternative. Sie bilden die Grundlage für eine nachhaltige, resiliente Energieversorgung der kommenden Generationen. Solar- und Windkraft, innovative Speicherlösungen und intelligente Netzwerke ermöglichen eine dezentrale und klimafreundliche Energiezukunft. Hier treffen Technologie und Verantwortung aufeinander – für Fortschritt im Einklang mit Natur und Gesellschaft.',
    image: '/images/energy.webp',
    imageAlt: 'Solaranlagen und Windräder in einer grünen Landschaft bei Sonnenuntergang',
    detail: [
      'Die Energiewende braucht mehr als einzelne Anlagen – sie braucht durchdachte Systeme. Solar- und Windkraft, kombiniert mit modernen Speicherlösungen, ermöglichen eine dezentrale und verlässliche Versorgung.',
      'Intelligente Netze verbinden Erzeugung und Verbrauch effizient. So entsteht eine Infrastruktur, die klimafreundlich, resilient und zukunftsfähig ist.',
    ],
    highlights: [
      { title: 'Dezentrale Erzeugung', text: 'Strom dort produzieren, wo er gebraucht wird.' },
      { title: 'Speicherlösungen', text: 'Energie verfügbar machen – unabhängig von Wetter und Tageszeit.' },
      { title: 'Intelligente Netze', text: 'Erzeugung und Verbrauch effizient aufeinander abstimmen.' },
    ],
  },
  {
    id: 'vivaldi-nutrition',
    index: '06',
    name: 'Vivaldi Nutrition',
    category: 'Ernährung & Vitalität',
    tagline: '28 essenzielle Nährstoffe. Ein täglicher Shot. Made in Germany.',
    description:
      'Vivaldi Nutrition ist die erste All-in-One Mikronährstoff-Ampulle für Senioren. Ein einziger 20-ml-Shot ersetzt die komplette Pillendose – mit 28 Wirkstoffen, optimiert für die Bedürfnisse älterer Menschen. Einmal täglich, drei Sekunden, fertig: weniger Pflegeaufwand, bessere Versorgung, vollständige Dokumentation.',
    image: '/images/nutrition.webp',
    imageAlt: 'Natürliche Nahrungsergänzung mit frischen saisonalen Botanicals',
    detail: [
      'Vivaldi ersetzt die komplette Pillendose durch einen einzigen 20-ml-Shot: 28 Wirkstoffe, Vitamine, Mineralstoffe, Kreatin, Omega-3 und Q10 – trinkfertig in einer Ampulle. Kein Sortieren, kein Schluckproblem, keine vergessenen Tabletten.',
      'Für Pflegeheime bedeutet das weniger Aufwand bei der Medikamentengabe und eine bessere, dokumentierte Versorgung. Vivaldi wird in Deutschland als Nahrungsergänzungsmittel hergestellt.',
    ],
    highlights: [
      { title: '28 Wirkstoffe', text: 'Vitamine, Mineralstoffe, Kreatin, Omega-3 und Q10 in einer Ampulle.' },
      { title: 'Ein 20-ml-Shot', text: 'Ersetzt die gesamte Pillendose – einmal täglich in drei Sekunden.' },
      { title: '2,50 € pro Ampulle', text: 'Günstiger als acht Einzelpräparate.' },
    ],
    extended: {
      sections: [
        {
          kind: 'intro',
          eyebrow: 'Das Problem',
          title: '91 % der Heimbewohner sind bei Vitamin D unterversorgt',
          body: 'Bei über 65-Jährigen in Pflegeheimen werden Referenzwerte für Vitamin D, Folat und mehrere B-Vitamine unterschritten. Gleichzeitig dauert die Medikamentengabe 10–15 Minuten pro Bewohner, ist fehleranfällig und bindet knappe Pflegekräfte. Viele Senioren können große Kapseln nicht schlucken und bekommen deshalb gar keine Supplementierung.',
          stats: [
            { value: '28', label: 'Wirkstoffe: Vitamine, Mineralstoffe, Kreatin, Omega-3, Q10' },
            { value: '20 ml', label: 'pro Tag – ein Shot ersetzt die gesamte Pillendose' },
            { value: '2,50 €', label: 'pro Ampulle – günstiger als 8 Einzelpräparate' },
          ],
        },
        {
          kind: 'features',
          eyebrow: 'Was Vivaldi einzigartig macht',
          title: '28 essenzielle Nährstoffe',
          items: [
            { title: 'Kreatin-Monohydrat', text: 'Schützt Muskeln und Kognition.' },
            { title: 'Omega-3 Algenöl', text: 'Herz und Gehirn – ganz ohne Kapseln.' },
            { title: 'D3 + K2 + Calcium', text: 'Knochen-Trio gegen das Sturzrisiko.' },
            { title: 'Coenzym Q10', text: 'Kompensiert die Effekte von Statinen.' },
            { title: 'Vollständiger B-Komplex', text: 'Alle 8 B-Vitamine für Energie.' },
            { title: 'Zink + Selen + Eisen', text: 'Immunsystem und Wundheilung.' },
            { title: 'Lutein & Zeaxanthin', text: 'Schutz vor Makuladegeneration.' },
            { title: 'Magnesium-Citrat', text: 'Für Muskeln, Herz und Schlaf.' },
          ],
        },
        {
          kind: 'columns',
          title: 'Problem & Lösung',
          columns: [
            {
              heading: 'Das Problem',
              items: [
                { title: 'Unterversorgung', text: '91 % der Heimbewohner sind bei Vitamin D unterversorgt.' },
                { title: 'Zeitaufwand', text: 'Medikamentengabe dauert 10–15 Minuten pro Bewohner.' },
                { title: 'Schluckprobleme', text: 'Viele Senioren können große Kapseln nicht schlucken.' },
              ],
            },
            {
              heading: 'Unsere Lösung',
              accent: true,
              items: [
                { title: 'Ein Shot statt Pillendose', text: '28 Wirkstoffe in einer trinkfertigen 20-ml-Ampulle.' },
                { title: '3 Sekunden täglich', text: 'Kein Sortieren, keine vergessenen Tabletten.' },
                { title: 'Volle Dokumentation', text: 'Weniger Pflegeaufwand bei besserer Versorgung.' },
              ],
            },
          ],
        },
        {
          kind: 'contact',
          title: 'Interesse an einem kostenlosen Pilot?',
          body: 'Wir bieten Pflegeheimen einen kostenlosen 8-Wochen-Pilot an. Vivaldi Nutrition – Made in Germany, als Nahrungsergänzungsmittel.',
          contacts: [{ name: 'Jan Nehrbass', role: 'Vivaldi Nutrition', email: 'jan@vivaldi-nutrition.de' }],
          phone: '+49 176 40587546',
          location: 'Made in Germany',
        },
      ],
    },
  },
  {
    id: 'nehrbass-advisory-group',
    index: '07',
    name: 'Nehrbass Advisory Group',
    category: 'Strategie & Beratung',
    tagline: 'Strategie neu gedacht – für Wachstum mit Verantwortung.',
    description:
      'Die Nehrbass Advisory Group verbindet unternehmerisches Denken mit gesellschaftlicher Relevanz. Als strategischer Partner unterstützt sie Unternehmen, Start-ups und öffentliche Institutionen bei Wachstum, Positionierung und nachhaltiger Transformation. Im Fokus stehen langfristige Wertschöpfung, intelligente Strukturen und Fortschritt im Einklang mit Wirtschaft, Politik und Gesellschaft.',
    image: '/images/advisory.webp',
    imageAlt: 'Modernes minimalistisches Büro mit Holz und Pflanzen',
    detail: [
      'Die Nehrbass Advisory Group begleitet Organisationen auf ihrem Weg zu nachhaltigem Wachstum. Als strategischer Partner verbindet sie unternehmerische Weitsicht mit gesellschaftlicher Verantwortung.',
      'Ob Positionierung, Transformation oder Aufbau intelligenter Strukturen – im Fokus steht immer die langfristige Wertschöpfung im Einklang mit Wirtschaft, Politik und Gesellschaft.',
    ],
    highlights: [
      { title: 'Strategische Klarheit', text: 'Positionierung und Wachstumspfade mit Weitblick.' },
      { title: 'Nachhaltige Transformation', text: 'Wandel, der ökonomisch und gesellschaftlich trägt.' },
      { title: 'Verlässliche Partnerschaft', text: 'Begleitung von Start-up bis öffentliche Institution.' },
    ],
  },
]

export function getVenture(id: string) {
  return ventures.find((v) => v.id === id)
}
