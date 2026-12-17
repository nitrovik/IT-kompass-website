/*
  Avtalevilkår som tilbudene lenker til, for eksempel /avtalevilkar/nettside-og-drift/v1.
  Sidene står ikke i menyen, sitemap eller søkemotorer; kunden finner dem via lenken i tilbudet.

  Teksten er IT Kompass AS sine egne vilkår og databehandleravtale, publisert ord for ord.
  Skriv den ikke om. Databehandleravtalen er gjort generell for alle nettsidekunder: kundens navn og
  mottakeradresse vises til i tilbudet i stedet for å fylles ut.
  En publisert versjon endres aldri, fordi signerte avtaler viser til den. Nye vilkår legges
  til som en ny versjon (v2 osv.) i listen under, og den gamle blir liggende.
*/
export type TermsBlock =
  | { kind: "clause"; num: string; title?: string; text: string }
  | { kind: "item"; label: string; text: string }
  | { kind: "def"; term: string; text: string }
  | { kind: "p"; text: string };
export type TermsSection = { num: string; title: string; blocks: TermsBlock[] };
export type TermsDocument = {
  slug: string;
  version: string;
  title: string;
  intro: string;
  versionLabel: string;
  meta: { label: string; value: string }[];
  sections: TermsSection[];
  // Databehandleravtalen, publisert på samme side under vilkårene
  appendix?: { title: string; intro: string; sections: TermsSection[] };
};

export const termsDocuments: TermsDocument[] = [
  {
    slug: "nettside-og-drift",
    version: "v1",
    title: "Vilkår for nettside og drift",
    intro: "Vilkårene gjelder for nettsider, hosting og drift som IT Kompass AS leverer til næringsdrivende kunder. De er en del av avtalen når kunden har akseptert et tilbud fra IT Kompass AS.",
    versionLabel: "Versjon 1 · desember 2026",
    meta: [
      {
        label: "Leverandør",
        value: "IT Kompass AS, org.nr. 937 441 614"
      },
      {
        label: "Gjelder for",
        value: "Næringsdrivende kunder"
      },
      {
        label: "Inngås ved",
        value: "Kundens signatur på tilbudet"
      },
      {
        label: "Versjon",
        value: "1 · desember 2026"
      }
    ],
    sections: [
      {
        num: "1",
        title: "Om vilkårene",
        blocks: [
          {
            kind: "clause",
            num: "1.1",
            text: "Vilkårene gjelder når IT Kompass AS, org.nr. 937 441 614, Tuftveien 105, 3074 Sande i Vestfold (heretter «Leverandøren»), leverer nettside, hosting og drift til en kunde (heretter «Kunden») som har akseptert et tilbud fra Leverandøren."
          },
          {
            kind: "clause",
            num: "1.2",
            text: "Vilkårene gjelder bare for næringsdrivende kunder som kjøper til bruk i egen næringsvirksomhet. Forbrukerlovgivningen gjelder ikke."
          },
          {
            kind: "clause",
            num: "1.3",
            text: "Kunden bekrefter ved aksept at den som signerer for Kunden, har fullmakt til å binde Kunden."
          }
        ]
      },
      {
        num: "2",
        title: "Definisjoner",
        blocks: [
          {
            kind: "p",
            text: "I vilkårene betyr:"
          },
          {
            kind: "def",
            term: "«Tilbudet»",
            text: "Leverandørens skriftlige tilbud til Kunden, med beskrivelse av Leveransen, priser, bindingstid og eventuelle særlige vilkår."
          },
          {
            kind: "def",
            term: "«Avtalen»",
            text: "Tilbudet, disse vilkårene og databehandleravtalen."
          },
          {
            kind: "def",
            term: "«Leveransen»",
            text: "nettsiden, designet og tjenestene som er beskrevet i Tilbudet."
          },
          {
            kind: "def",
            term: "«Side»",
            text: "en selvstendig side på nettsiden. Mobilvisninger, nedtrekksmenyer, cookie-varsel, skjemabekreftelser, feilmeldinger og 404-visning regnes ikke som egne sider."
          },
          {
            kind: "def",
            term: "«Lansering»",
            text: "den dagen nettsiden blir publisert på Kundens domene. Blir publiseringen forsinket av forhold på Kundens side, regnes Lansering som skjedd 30 dager etter at Leverandøren skriftlig har meldt at Leveransen er klar for godkjenning."
          },
          {
            kind: "def",
            term: "«Løpende tjenester»",
            text: "hosting, drift, vedlikehold, support og inkluderte Endringstimer som Kunden betaler for månedlig."
          },
          {
            kind: "def",
            term: "«Endringstimer»",
            text: "timer som Tilbudet inkluderer i månedsprisen til mindre endringer på eksisterende sider."
          },
          {
            kind: "def",
            term: "«Revisjon»",
            text: "én samlet runde med endringsønsker til et utkast før godkjenning, levert skriftlig i én liste."
          },
          {
            kind: "def",
            term: "«Bindingstiden»",
            text: "perioden etter punkt 4.2."
          },
          {
            kind: "def",
            term: "«Kundens materiale»",
            text: "tekster, bilder, logoer, data og annet innhold som Kunden leverer."
          },
          {
            kind: "def",
            term: "«Leverandørens verktøy»",
            text: "maler, programkode, rammeverk, moduler, metoder og know-how som Leverandøren har utviklet på forhånd, utvikler for flere kunder eller bruker i flere prosjekter."
          },
          {
            kind: "def",
            term: "«Skriftlig»",
            text: "også e-post."
          }
        ]
      },
      {
        num: "3",
        title: "Avtaleinngåelse og omfang",
        blocks: [
          {
            kind: "clause",
            num: "3.1",
            text: "Avtalen inngås når Kunden signerer Tilbudet innen fristen i Tilbudet. Står det ingen frist, gjelder Tilbudet i 14 dager. Signerer Kunden etter fristen, er Leverandøren ikke bundet. Avtalen er bindende uten signatur fra Leverandøren."
          },
          {
            kind: "clause",
            num: "3.2",
            text: "Ved motstrid gjelder dokumentene i denne rekkefølgen: (1) Tilbudet, (2) disse vilkårene, (3) databehandleravtalen. I spørsmål om behandling av personopplysninger går databehandleravtalen likevel foran."
          },
          {
            kind: "clause",
            num: "3.3",
            text: "Alt som ikke er uttrykkelig beskrevet i Tilbudet, er ikke en del av Leveransen. Tilleggsarbeid kan bestilles etter punkt 8."
          },
          {
            kind: "clause",
            num: "3.4",
            text: "Har Kunden godkjent et designutkast, er utkastet grunnlaget for Leveransen. Endringer i designet etter dette regnes som endringer etter punkt 8."
          }
        ]
      },
      {
        num: "4",
        title: "Avtaleperiode og binding",
        blocks: [
          {
            kind: "clause",
            num: "4.1",
            text: "Leverandøren kan ha laget designutkast, en forhåndsvisning eller en helt eller delvis ferdig nettside før Avtalen inngås. Dette arbeidet er en del av Leveransen og dekkes av etableringskostnaden. Arbeid som gjenstår, starter når Avtalen er inngått."
          },
          {
            kind: "clause",
            num: "4.2",
            text: "Bindingstiden står i Tilbudet og løper fra Lansering. Står det ingen bindingstid i Tilbudet, er den 12 måneder. Er nettsiden klar til lansering når Avtalen inngås, regnes den som meldt klar for godkjenning samme dag."
          },
          {
            kind: "clause",
            num: "4.3",
            text: "Kunden kan si opp Avtalen før Lansering eller i Bindingstiden ved skriftlig varsel, mot å betale bruddgebyr etter punkt 4.4. Avtalen opphører ved utgangen av måneden etter at oppsigelsen er mottatt, med mindre Kunden ber om et senere tidspunkt.",
            title: "Kundens oppsigelse før Bindingstiden er over."
          },
          {
            kind: "clause",
            num: "4.4",
            text: "Sier Kunden opp Avtalen etter punkt 4.3, betaler Kunden et bruddgebyr som bare består av:",
            title: "Bruddgebyr."
          },
          {
            kind: "item",
            label: "a.",
            text: "månedsprisen for resten av Bindingstiden, regnet fra opphøret. Sier Kunden opp før Lansering, er dette hele Bindingstiden, og"
          },
          {
            kind: "item",
            label: "b.",
            text: "etableringskostnaden, så langt den ikke allerede er betalt."
          },
          {
            kind: "p",
            text: "Utover bruddgebyret betaler Kunden bare vederlag for tiden frem til opphøret. Forskuddsbetalt vederlag for tiden etter opphøret trekkes fra bruddgebyret. Bruddgebyret forfaller ved opphør. Det er et forhåndsavtalt vederlag for Leverandørens tap ved tidlig avslutning, og Leverandøren kan ikke i tillegg kreve erstatning for det samme tapet. Når bruddgebyret og alt annet forfalt vederlag er betalt, får Kunden rettighetene etter punkt 9.2 som om hele vederlaget for Bindingstiden var betalt."
          },
          {
            kind: "clause",
            num: "4.5",
            text: "Etter Bindingstiden løper Avtalen videre uten ny bindingstid. Hver av partene kan da si opp Avtalen skriftlig med 3 måneders varsel, regnet fra den første dagen i måneden etter at oppsigelsen er mottatt. Kunden betaler for hele oppsigelsestiden."
          },
          {
            kind: "clause",
            num: "4.6",
            text: "Leverandøren kan si opp Avtalen helt eller delvis med 30 dagers skriftlig varsel, også i Bindingstiden og uten å oppgi grunn, for eksempel fordi kundeforholdet ikke er lønnsomt. Sier Leverandøren opp etter dette punktet, gjelder følgende:",
            title: "Leverandørens oppsigelsesrett."
          },
          {
            kind: "item",
            label: "a.",
            text: "Kunden betaler bare for tjenester som er levert frem til opphøret. Forskuddsbetalt vederlag for tiden etter opphøret betales tilbake. Kunden skal ikke betale bruddgebyr etter punkt 4.4."
          },
          {
            kind: "item",
            label: "b.",
            text: "Leverandøren utleverer nettsiden, designet, kildekoden og Kundens materiale innen opphøret, mot at alt forfalt vederlag er betalt. Kunden får da bruksretten etter punkt 9.2 selv om vederlaget for hele Bindingstiden ikke er betalt."
          },
          {
            kind: "item",
            label: "c.",
            text: "Skjer oppsigelsen før Lansering, kan Leverandøren fakturere utført arbeid etter timeprisen i punkt 8.3, men ikke mer enn etableringskostnaden. Kunden får utlevert det som er laget."
          },
          {
            kind: "item",
            label: "d.",
            text: "Etableringskostnaden betales ikke tilbake når Lansering har skjedd. Leverandøren er ikke ansvarlig for Kundens kostnader eller tap som følge av oppsigelsen, som kostnader til ny leverandør, med mindre Leverandøren har opptrådt grovt uaktsomt eller forsettlig."
          }
        ]
      },
      {
        num: "5",
        title: "Pris og betaling",
        blocks: [
          {
            kind: "clause",
            num: "5.1",
            text: "Prisene står i Tilbudet. Etableringskostnaden inkluderer én Revisjon, med mindre Tilbudet sier noe annet. Ytterligere revisjoner faktureres etter punkt 8.3."
          },
          {
            kind: "clause",
            num: "5.2",
            text: "Prisene er oppgitt uten merverdiavgift. Leverandøren er per i dag ikke registrert i Merverdiavgiftsregisteret, og det beregnes derfor ikke merverdiavgift. Blir Leverandøren registrert, kommer merverdiavgift i tillegg til prisene fra registreringstidspunktet. Kunden varsles skriftlig."
          },
          {
            kind: "clause",
            num: "5.3",
            text: "Etableringskostnaden faktureres slik Tilbudet sier, og ellers ved signering. Månedlig pris faktureres forskuddsvis fra Lansering, kvartalsvis med mindre Tilbudet sier noe annet. Betalingsfristen er 14 dager fra fakturadato. Faktura sendes som elektronisk faktura (EHF) når Kunden kan motta det, og ellers på e-post slik Tilbudet sier."
          },
          {
            kind: "clause",
            num: "5.4",
            text: "Ved forsinket betaling kan Leverandøren kreve forsinkelsesrente og standardkompensasjon etter forsinkelsesrenteloven, purregebyr og inndrivelseskostnader etter inkassolovgivningen."
          },
          {
            kind: "clause",
            num: "5.5",
            text: "Er en forfalt faktura ikke betalt innen 14 dager etter skriftlig varsel, kan Leverandøren stanse Leveransen og ta ned nettsiden og tilknyttede tjenester. Vederlaget løper under stansen. Leverandøren kan kreve et gebyr på 500 kr for å gjenåpne tjenestene. Fortsatt manglende betaling gir rett til å heve Avtalen etter punkt 13."
          },
          {
            kind: "clause",
            num: "5.6",
            text: "Leverandøren kan justere prisene for Løpende tjenester og timeprisen én gang per år etter endringen i konsumprisindeksen de siste 12 månedene, og når underleverandører øker sine priser (for eksempel for lisenser, servere eller e-posttjenester). Prisendring varsles skriftlig minst 30 dager i forveien. I den første Bindingstiden kan prisene bare endres når en underleverandør øker sine priser."
          },
          {
            kind: "clause",
            num: "5.7",
            text: "Innsigelser mot en faktura må fremsettes skriftlig og begrunnet før forfall. Ellers anses fakturaen godkjent. Kunden skal betale den delen av fakturaen som ikke er omstridt, innen forfall."
          },
          {
            kind: "clause",
            num: "5.8",
            text: "Leverandøren kan kredittvurdere Kunden før og under avtaleforholdet. Er Kunden ikke tilstrekkelig kredittverdig, kan Leverandøren kreve forskuddsbetaling eller sikkerhet, eller la være å starte arbeidet."
          },
          {
            kind: "clause",
            num: "5.9",
            text: "Utover det som følger av punkt 5.7, kan Kunden ikke holde tilbake betaling eller motregne egne krav mot Leverandøren, med mindre Leverandøren skriftlig har godtatt kravet eller det er rettskraftig avgjort."
          }
        ]
      },
      {
        num: "6",
        title: "Leveranse og fremdrift",
        blocks: [
          {
            kind: "clause",
            num: "6.1",
            text: "Anslått tidspunkt for Lansering står i Tilbudet. Tidene er anslag, med mindre Tilbudet uttrykkelig sier at de er faste frister."
          },
          {
            kind: "clause",
            num: "6.2",
            text: "Kunden skal i tide levere det Leverandøren trenger for å utføre arbeidet, som Kundens materiale, tilganger, DNS-endringer og godkjenninger. Kunden skal svare på henvendelser og gi tilbakemeldinger innen 5 arbeidsdager."
          },
          {
            kind: "clause",
            num: "6.3",
            text: "Forsinkelser som skyldes Kunden, utsetter leveringstidspunktet tilsvarende. Merarbeid og kostnader som følger av dette, faktureres etter punkt 8.3."
          },
          {
            kind: "clause",
            num: "6.4",
            text: "Leverandøren kan bruke underleverandører til å utføre deler av Leveransen og er ansvarlig for deres arbeid som for sitt eget. Dette gjelder ikke standardtjenester fra tredjeparter etter punkt 12.5."
          },
          {
            kind: "clause",
            num: "6.5",
            text: "Har Kunden ikke levert det Leverandøren trenger innen 3 måneder etter at Avtalen er inngått, kan Leverandøren fakturere etableringskostnaden og lansere nettsiden med det materialet som foreligger. Bindingstiden løper da fra denne Lanseringen."
          },
          {
            kind: "clause",
            num: "6.6",
            text: "Leverandøren kan skrive, oversette eller bearbeide tekster, bilder og annet innhold til nettsiden. Slikt innhold er forslag til Kunden har godkjent det. Kunden skal før godkjenning kontrollere at innholdet er riktig, fullstendig og lovlig, særlig opplysninger om priser, produkter, tjenester, kunder, samarbeidspartnere, resultater og regelverk. Innholdet regnes som godkjent senest ved Lansering, jf. punkt 7.2. Godkjent innhold regnes som Kundens materiale etter punkt 9.1, og Leverandøren er ikke ansvarlig for feil eller mangler i det.",
            title: "Tekster og annet innhold."
          },
          {
            kind: "clause",
            num: "6.7",
            text: "Leverandøren kan bruke verktøy basert på kunstig intelligens (KI) som hjelpemiddel i arbeidet, for eksempel til tekster, bilder, oversettelser og programkode. Leverandøren går gjennom det som lages med KI, men garanterer ikke at tekster, bilder og annet innhold er korrekt eller fullstendig. Slikt innhold følger punkt 6.6. For programkode gjelder de vanlige reglene om feil i punkt 7. Leverandøren legger ikke personopplysninger eller fortrolige opplysninger fra Kunden inn i KI-verktøy som bruker opplysningene til å trene sine modeller.",
            title: "Bruk av kunstig intelligens."
          }
        ]
      },
      {
        num: "7",
        title: "Godkjenning og reklamasjon",
        blocks: [
          {
            kind: "clause",
            num: "7.1",
            text: "Når Leveransen er ferdig, varsler Leverandøren Kunden. Kunden skal teste og innen 10 arbeidsdager enten godkjenne Leveransen eller gi en skriftlig og konkret liste over feil."
          },
          {
            kind: "clause",
            num: "7.2",
            text: "Leveransen anses godkjent dersom Kunden ikke svarer innen fristen, eller ved Lansering."
          },
          {
            kind: "clause",
            num: "7.3",
            text: "Feil som ikke er en vesentlig avvikelse fra Tilbudet, er ikke til hinder for godkjenning. Leverandøren retter feil uten kostnad for Kunden innen rimelig tid. Retting av feil i den avtalte Leveransen trekkes ikke fra Endringstimene."
          },
          {
            kind: "clause",
            num: "7.4",
            text: "Leverandøren retter feil som Kunden varsler om innen 30 dager etter godkjenning. Feil må varsles skriftlig uten ugrunnet opphold etter at de er oppdaget, og senest innen 14 dager. Feil som ikke er varslet innen disse fristene, kan ikke gjøres gjeldende."
          },
          {
            kind: "clause",
            num: "7.5",
            text: "Endringer i design, innhold eller funksjoner etter godkjenning er endringer etter punkt 8, ikke feil. Det samme gjelder feil som skyldes Kundens materiale, Kundens egne endringer eller tredjeparter."
          }
        ]
      },
      {
        num: "8",
        title: "Endringer og tilleggsarbeid",
        blocks: [
          {
            kind: "clause",
            num: "8.1",
            text: "Endringer i Leveransen bestilles skriftlig av Kunden."
          },
          {
            kind: "clause",
            num: "8.2",
            text: "Inkluderer Tilbudet Endringstimer, gjelder de fra Lansering og bare for mindre endringer på eksisterende sider. Ubrukte timer faller bort ved månedsslutt og kan ikke overføres, byttes inn eller kreves refundert. Endringstimene brukes bare til oppgaver Kunden har bedt om. Nye sider og større utvidelser inngår ikke og avtales separat."
          },
          {
            kind: "clause",
            num: "8.3",
            text: "Arbeid utover Endringstimene, og arbeid utenfor Tilbudet, avklares med Kunden før arbeidet starter. Det faktureres etter avtalt pris eller etter timeprisen i Tilbudet. Står det ingen timepris i Tilbudet, gjelder Leverandørens til enhver tid gjeldende timepris. Tid regnes per påbegynte halvtime."
          }
        ]
      },
      {
        num: "9",
        title: "Rettigheter",
        blocks: [
          {
            kind: "clause",
            num: "9.1",
            text: "Kunden eier og har ansvar for Kundens materiale og for opplysningene Kunden gir. Kunden gir Leverandøren en vederlagsfri rett til å bruke, bearbeide og publisere Kundens materiale så langt det trengs for Leveransen, de Løpende tjenestene og referansebruk etter punkt 9.5. Kunden garanterer at den har nødvendige rettigheter og tillatelser til å publisere bilder, tekst, logoer, omtale av tredjeparter og annet innhold, og at innholdet ikke krenker andres rettigheter eller er ulovlig. Kunden holder Leverandøren skadesløs for krav fra tredjepart som skyldes Kundens materiale.",
            title: "Kundens materiale."
          },
          {
            kind: "clause",
            num: "9.2",
            text: "Med mindre Tilbudet sier noe annet, tilhører alle rettigheter til Leveransen Leverandøren inntil Kunden har betalt hele vederlaget for Bindingstiden. Frem til da har Kunden bare en bruksrett så lenge Avtalen løper. Når hele vederlaget for Bindingstiden er betalt, får Kunden en varig og ikke-eksklusiv bruksrett til nettsiden og designet som er laget særskilt for Kunden, og kan endre og videreutvikle nettsiden selv eller med andre leverandører. Driftskontoer, passord og API-nøkler følger ikke med.",
            title: "Leveransen."
          },
          {
            kind: "clause",
            num: "9.3",
            text: "Leverandøren beholder alle rettigheter til Leverandørens verktøy, også når det er tilpasset eller videreutviklet i prosjektet, og også når Kunden eier kildekoden. Kunden får en ikke-eksklusiv bruksrett til verktøyet som en integrert del av nettsiden, men kan ikke bruke det i andre løsninger, selge det eller lisensiere det videre. Programvare med åpen kildekode følger sine egne lisenser.",
            title: "Leverandørens verktøy."
          },
          {
            kind: "clause",
            num: "9.4",
            text: "Leverandøren kan bruke tredjeparts programvare, tillegg, fonter og bilder, som har egne lisensvilkår og kostnader. Kunden skal følge disse vilkårene. Kostnadene står i Tilbudet.",
            title: "Tredjepartsprodukter."
          },
          {
            kind: "clause",
            num: "9.5",
            text: "Leverandøren kan vise frem nettsiden og Kundens navn og logo som referanse i markedsføring, med mindre Kunden skriftlig reserverer seg mot det.",
            title: "Referanse."
          }
        ]
      },
      {
        num: "10",
        title: "Hosting, domene, e-post og drift",
        blocks: [
          {
            kind: "clause",
            num: "10.1",
            text: "Omfanget av Løpende tjenester står i Tilbudet."
          },
          {
            kind: "clause",
            num: "10.2",
            text: "Med mindre Tilbudet sier noe annet, eier, betaler for og fornyer Kunden sitt eget domene. Kundens e-postoppsett er Kundens ansvar. Leverandøren endrer bare de DNS-oppføringene som trengs for nettsiden, og bare etter avtale med Kunden. Leverandøren er ikke ansvarlig for følger av at domenet ikke fornyes, eller for Kundens e-posttjeneste.",
            title: "Domene og e-post."
          },
          {
            kind: "clause",
            num: "10.3",
            text: "Har nettsiden kontaktskjema, sendes henvendelsene til mottakeradressen i Tilbudet, eller som Kunden har godkjent skriftlig, via Leverandørens e-posttjeneste. Skjemaet har fast mottaker, validering og begrensning av innsendinger for å motvirke misbruk. Leverandøren tester at henvendelsene kommer frem før Lansering. Leverandøren er ikke ansvarlig for henvendelser som stoppes av søppelpostfilter eller går tapt i Kundens e-postsystem. Kunden skal straks varsle Leverandøren hvis mottakeradressen endres.",
            title: "Kontaktskjema."
          },
          {
            kind: "clause",
            num: "10.4",
            text: "Leverandøren skal drive tjenestene med rimelig omsorg og sørge for jevnlig sikkerhetskopiering og oppdateringer. Planlagt vedlikehold varsles der det er mulig."
          },
          {
            kind: "clause",
            num: "10.5",
            text: "Målet for tilgjengelighet er 99,5 % per måned, utenom planlagt vedlikehold og forhold utenfor Leverandørens kontroll. Dette er et mål, ikke en garanti."
          },
          {
            kind: "clause",
            num: "10.6",
            text: "Support ytes på hverdager kl. 08:00–16:00 via e-post, med mindre Tilbudet sier noe annet. Leverandøren svarer normalt innen 1 arbeidsdag."
          },
          {
            kind: "clause",
            num: "10.7",
            text: "Leverandøren kan bytte teknisk plattform, hostingleverandør, e-posttjeneste og verktøy, så lenge nettsidens funksjonalitet ikke blir vesentlig dårligere. Bytte av underdatabehandler skjer etter databehandleravtalen."
          },
          {
            kind: "clause",
            num: "10.8",
            text: "Kunden skal sikre egne passord og tilganger og varsle Leverandøren straks ved mistanke om misbruk."
          },
          {
            kind: "clause",
            num: "10.9",
            text: "Kunden skal ikke bruke nettsiden eller tjenestene til ulovlig innhold, søppelpost, skadevare, angrep eller annen bruk som kan skade Leverandøren, andre kunder eller tredjeparter. Leverandøren kan stenge nettsiden eller tjenestene helt eller delvis uten forhåndsvarsel ved misbruk, sikkerhetsrisiko, dataangrep eller pålegg fra myndighetene. Leverandøren skal varsle Kunden så snart som mulig. Skyldes stengningen forhold på Kundens side, løper vederlaget under stengningen.",
            title: "Misbruk og sikkerhet."
          }
        ]
      },
      {
        num: "11",
        title: "Personvern og informasjonssikkerhet",
        blocks: [
          {
            kind: "clause",
            num: "11.1",
            text: "Hver av partene skal følge personopplysningsloven og personvernforordningen (GDPR)."
          },
          {
            kind: "clause",
            num: "11.2",
            text: "Kunden er behandlingsansvarlig for personopplysninger som samles inn gjennom nettsiden, for eksempel henvendelser fra kontaktskjema, og har ansvar for hvordan de brukes og oppbevares. Når Leverandøren behandler personopplysninger på vegne av Kunden, for eksempel ved å drifte skjemaet og videresende henvendelsene, er Leverandøren databehandler. Behandlingen reguleres av databehandleravtalen, som er en del av Avtalen."
          },
          {
            kind: "clause",
            num: "11.3",
            text: "Kunden er ansvarlig for innholdet i personvernerklæringen, også når Leverandøren publiserer den på nettsiden, og for at den beskriver behandlingen av henvendelsene og eventuelle informasjonskapsler (cookies). Kunden er også ansvarlig for at personopplysninger Kunden registrerer, er lovlig innhentet. Leverandøren gir ikke juridisk rådgivning."
          },
          {
            kind: "clause",
            num: "11.4",
            text: "Leverandøren er behandlingsansvarlig for kontaktopplysninger om Kundens ansatte og behandler dem for å levere Avtalen, fakturere og følge opp kundeforholdet. Behandlingsgrunnlaget er Leverandørens berettigede interesse, jf. personvernforordningen artikkel 6 nr. 1 bokstav f."
          },
          {
            kind: "clause",
            num: "11.5",
            text: "Leverandøren skal ha rimelige tekniske og organisatoriske tiltak for informasjonssikkerhet, slik databehandleravtalen beskriver."
          }
        ]
      },
      {
        num: "12",
        title: "Ansvar",
        blocks: [
          {
            kind: "clause",
            num: "12.1",
            text: "Hver av partene er ansvarlig for direkte tap som skyldes eget kontraktsbrudd, etter alminnelige regler."
          },
          {
            kind: "clause",
            num: "12.2",
            text: "Leverandøren er ikke ansvarlig for indirekte tap, som tapt fortjeneste, tapt omsetning, tapte kunder, tapte henvendelser, tapte data, omdømmetap eller krav fra tredjeparter."
          },
          {
            kind: "clause",
            num: "12.3",
            text: "Leverandørens samlede ansvar etter Avtalen, databehandleravtalen medregnet, er begrenset til vederlaget som er fakturert Kunden de siste 6 månedene før kravet oppsto, etableringskostnaden medregnet. Er det ikke fakturert noe ennå, er ansvaret begrenset til etableringskostnaden i Tilbudet."
          },
          {
            kind: "clause",
            num: "12.4",
            text: "Krav mot Leverandøren må fremmes skriftlig senest 6 måneder etter at Kunden ble eller burde blitt kjent med forholdet. Ellers er kravet tapt."
          },
          {
            kind: "clause",
            num: "12.5",
            text: "Leverandøren er ikke ansvarlig for feil eller utfall hos tredjeparter som leverer standardtjenester (for eksempel domeneregistre, datasentre, skytjenester, e-posttjenester, betalingsløsninger eller søkemotorer), eller for resultater av søkemotoroptimalisering, annonser eller trafikk, med mindre noe annet er garantert skriftlig i Tilbudet. Dette begrenser ikke Leverandørens ansvar for underdatabehandlere etter databehandleravtalen, jf. personvernforordningen artikkel 28 nr. 4."
          },
          {
            kind: "clause",
            num: "12.6",
            text: "Ansvarsbegrensningene gjelder ikke ved grov uaktsomhet eller forsett, eller der loven ikke tillater begrensning."
          },
          {
            kind: "clause",
            num: "12.7",
            text: "Ingen av partene er ansvarlig for forsinkelse eller manglende oppfyllelse som skyldes forhold utenfor partens kontroll (force majeure), som naturkatastrofe, krig, streik, offentlige påbud, omfattende strømbrudd, nettverksutfall hos tredjepart eller dataangrep som ikke kunne vært unngått med rimelige tiltak. Kundens betalingsplikt suspenderes ikke av force majeure."
          }
        ]
      },
      {
        num: "13",
        title: "Mislighold og heving",
        blocks: [
          {
            kind: "clause",
            num: "13.1",
            text: "Misligholder en part Avtalen vesentlig, kan den andre parten skriftlig kreve at misligholdet rettes innen 14 dager."
          },
          {
            kind: "clause",
            num: "13.2",
            text: "Er misligholdet ikke rettet innen fristen, kan den andre parten heve Avtalen med umiddelbar virkning. Det samme gjelder, så langt loven tillater det, hvis den andre parten går konkurs, innleder rekonstruksjon eller gjeldsforhandling, eller avvikles."
          },
          {
            kind: "clause",
            num: "13.3",
            text: "Hever Leverandøren på grunn av Kundens mislighold, skal Kunden betale bruddgebyr beregnet etter punkt 4.4. Leverandøren kan i tillegg kreve erstatning for dokumentert tap som overstiger bruddgebyret."
          },
          {
            kind: "clause",
            num: "13.4",
            text: "Hever Kunden på grunn av Leverandørens mislighold, skal Leverandøren betale tilbake forskuddsbetalt vederlag for tjenester som ikke er levert, og Kunden får utlevert nettsiden og Kundens materiale slik det er på hevingstidspunktet."
          },
          {
            kind: "clause",
            num: "13.5",
            text: "Når Avtalen opphører, utleverer Leverandøren Kundens materiale og data i et vanlig filformat innen 14 dager. Nettsiden, designet og kildekoden utleveres bare når alt forfalt vederlag er betalt og Kunden har rett til dem etter punkt 9.2, punkt 4.4, punkt 4.6 eller Tilbudet. Personopplysninger returneres og slettes etter databehandleravtalen."
          },
          {
            kind: "clause",
            num: "13.6",
            text: "Når Avtalen opphører, stanser Leverandøren hosting og drift og tar ned nettsiden. Fra opphøret er Kunden selv ansvarlig for drift av nettsiden, og for å flytte den og endre DNS i tide. Leverandøren er ikke ansvarlig for nedetid eller tap som følge av at nettsiden ikke er flyttet innen opphøret."
          }
        ]
      },
      {
        num: "14",
        title: "Taushetsplikt",
        blocks: [
          {
            kind: "p",
            text: "Partene skal bevare taushet om den andre partens forretningshemmeligheter, tilganger, passord og andre fortrolige opplysninger de får kjennskap til gjennom Avtalen. Taushetsplikten gjelder også etter at Avtalen er avsluttet, uten tidsbegrensning. Den gjelder ikke opplysninger som er allment kjent, eller som en part er pålagt å gi ut etter lov eller pålegg fra myndighetene."
          }
        ]
      },
      {
        num: "15",
        title: "Overdragelse og endringer",
        blocks: [
          {
            kind: "clause",
            num: "15.1",
            text: "Kunden kan ikke overdra Avtalen uten skriftlig samtykke fra Leverandøren. Leverandøren kan overdra Avtalen, eller retten til betaling etter den, til et selskap som overtar hele eller deler av Leverandørens virksomhet, eller til et finansieringsselskap."
          },
          {
            kind: "clause",
            num: "15.2",
            text: "Endringer i Avtalen må være skriftlige og godkjent av begge parter. Unntatt er prisjustering etter punkt 5.6, tillegg for merverdiavgift etter punkt 5.2, bestillinger etter punkt 8 og endringer i vilkårene etter punkt 15.3."
          },
          {
            kind: "clause",
            num: "15.3",
            text: "Leverandøren kan endre disse vilkårene med 30 dagers skriftlig varsel. Endringer som er vesentlig til ugunst for Kunden, gjelder ikke i Bindingstiden, og deretter tidligst 3 måneder etter varselet, med mindre de skyldes endringer i lov, forskrift eller pålegg fra myndighetene."
          },
          {
            kind: "clause",
            num: "15.4",
            text: "Avtalen utgjør hele avtalen om Leveransen og erstatter tidligere tilbud, avtaler og muntlige forutsetninger."
          },
          {
            kind: "clause",
            num: "15.5",
            text: "Er en bestemmelse helt eller delvis ugyldig, gjelder resten av Avtalen. Bestemmelsen erstattes da av en gyldig bestemmelse som ligger nærmest mulig opp til det opprinnelige formålet."
          },
          {
            kind: "clause",
            num: "15.6",
            text: "Varsler til Leverandøren sendes skriftlig til post@itkompass.no. Varsler til Kunden sendes til e-postadressen for varsler i Tilbudet. Et varsel regnes som mottatt neste arbeidsdag etter at det er sendt. Et varsel som sendes til en annen adresse hos Leverandøren, regnes ikke som mottatt før det er videresendt til riktig adresse. Partene skal straks varsle hverandre om endrede e-postadresser."
          },
          {
            kind: "clause",
            num: "15.7",
            text: "At en part ikke straks gjør gjeldende et krav, betyr ikke at parten gir avkall på det."
          }
        ]
      },
      {
        num: "16",
        title: "Lovvalg og tvister",
        blocks: [
          {
            kind: "clause",
            num: "16.1",
            text: "Avtalen er underlagt norsk rett."
          },
          {
            kind: "clause",
            num: "16.2",
            text: "Tvister skal først søkes løst ved forhandlinger. Blir partene ikke enige innen 30 dager, kan hver av dem bringe saken inn for Buskerud tingrett, som er avtalt verneting. Kravet om forhandlinger gjelder ikke innkreving av forfalte fakturaer."
          }
        ]
      }
    ],
    appendix: {
      title: "Databehandleravtale",
      intro: "Avtale om IT Kompass AS sin behandling av personopplysninger på vegne av kunden, jf. personvernforordningen artikkel 28.",
      sections: [
        {
          num: "1",
          title: "Partene",
          blocks: [
            {
              kind: "def",
              term: "Behandlingsansvarlig",
              text: "kunden som har akseptert Leverandørens tilbud, slik kunden er angitt i tilbudet (heretter «Kunden»)."
            },
            {
              kind: "def",
              term: "Databehandler",
              text: "IT Kompass AS, org.nr. 937 441 614, Tuftveien 105, 3074 Sande i Vestfold (heretter «Leverandøren»)."
            }
          ]
        },
        {
          num: "2",
          title: "Bakgrunn og formål",
          blocks: [
            {
              kind: "clause",
              num: "2.1",
              text: "Leverandøren behandler personopplysninger på vegne av Kunden når Leverandøren hoster og drifter Kundens nettside etter avtalen mellom partene om nettside og drift, som består av Leverandørens tilbud og Vilkår for nettside og drift (heretter «Tjenesteavtalen»). Denne avtalen oppfyller kravene i personvernforordningen (GDPR) artikkel 28."
            },
            {
              kind: "clause",
              num: "2.2",
              text: "Behandlingen gjelder hosting og drift av Kundens nettside, og mottak og videresending av henvendelser fra kontaktskjemaet til mottakeradressen som står i tilbudet. Leverandøren lagrer nettsiden og tekniske logger, tar sikkerhetskopi, kontrollerer skjemainnsendinger mot misbruk og sender dem videre på e-post."
            },
            {
              kind: "clause",
              num: "2.3",
              text: "De registrerte er besøkende på nettsiden og personer som sender inn kontaktskjemaet. Opplysningene er det de registrerte fyller inn i skjemaet, som navn, kontaktopplysninger og melding, og tekniske opplysninger som IP-adresse og tidspunkt."
            },
            {
              kind: "clause",
              num: "2.4",
              text: "Leverandøren bruker henvendelsene bare til å sende dem videre til Kunden. Kopier som blir liggende hos Leverandøren eller underdatabehandlerne, for eksempel i logger, e-posttjenesten eller sikkerhetskopier, slettes etter tjenestenes faste frister, og senest etter punkt 11 når avtalen opphører."
            },
            {
              kind: "clause",
              num: "2.5",
              text: "Ved motstrid går denne avtalen foran Tjenesteavtalen i spørsmål om behandling av personopplysninger. Ellers gjelder Tjenesteavtalen, også om ansvar, lovvalg og verneting."
            }
          ]
        },
        {
          num: "3",
          title: "Kundens plikter",
          blocks: [
            {
              kind: "clause",
              num: "3.1",
              text: "Kunden er behandlingsansvarlig og avgjør formålet med behandlingen. Kunden har ansvar for at behandlingen har lovlig grunnlag, for at de registrerte får informasjon (blant annet i personvernerklæringen), og for hvordan henvendelsene brukes og oppbevares etter at de er mottatt hos Kunden."
            },
            {
              kind: "clause",
              num: "3.2",
              text: "Kunden skal ikke be om, eller legge opp skjemaet til å samle inn, særlige kategorier av personopplysninger (GDPR artikkel 9) eller opplysninger om straffbare forhold, uten skriftlig avtale med Leverandøren."
            },
            {
              kind: "clause",
              num: "3.3",
              text: "Kunden holder Leverandøren skadesløs for krav fra registrerte og andre tredjeparter som skyldes at Kunden ikke har oppfylt pliktene i punkt 3."
            }
          ]
        },
        {
          num: "4",
          title: "Leverandørens plikter",
          blocks: [
            {
              kind: "clause",
              num: "4.1",
              text: "Leverandøren behandler personopplysningene bare etter Kundens dokumenterte instrukser. Leverandøren kan likevel behandle opplysningene når lov krever det, og skal da varsle Kunden om kravet før behandlingen, med mindre loven forbyr slik varsling. Tjenesteavtalen og denne avtalen er Kundens fullstendige instruks. Nye eller endrede instrukser må være skriftlige, og arbeid de fører med seg, faktureres etter timeprisen i Tjenesteavtalen."
            },
            {
              kind: "clause",
              num: "4.2",
              text: "Mener Leverandøren at en instruks er i strid med personvernregelverket, skal Leverandøren si fra til Kunden straks."
            },
            {
              kind: "clause",
              num: "4.3",
              text: "Alle som behandler personopplysningene for Leverandøren, har taushetsplikt."
            },
            {
              kind: "clause",
              num: "4.4",
              text: "Leverandøren bistår Kunden, så langt det er rimelig og ut fra hvilke opplysninger Leverandøren har, med å svare på krav fra de registrerte og med å oppfylle pliktene i GDPR artikkel 32 til 36. Bistand utover det som følger av vanlig drift, faktureres etter timeprisen i Tjenesteavtalen."
            }
          ]
        },
        {
          num: "5",
          title: "Tilgang",
          blocks: [
            {
              kind: "clause",
              num: "5.1",
              text: "Bare personer hos Leverandøren som trenger det for drift, feilsøking eller sikkerhet, har tilgang til systemene der personopplysningene behandles. Tilgangen fjernes når behovet faller bort."
            },
            {
              kind: "clause",
              num: "5.2",
              text: "Leverandøren leser ikke innholdet i henvendelser, med mindre det trengs for feilsøking, for å håndtere et sikkerhetsbrudd eller fordi Kunden ber om det."
            },
            {
              kind: "clause",
              num: "5.3",
              text: "Underdatabehandlere har bare tilgang i den grad tjenesten de leverer krever det."
            }
          ]
        },
        {
          num: "6",
          title: "Logging",
          blocks: [
            {
              kind: "clause",
              num: "6.1",
              text: "Leverandøren og underdatabehandlerne logger det som trengs for drift og sikkerhet, for eksempel IP-adresse, tidspunkt og om e-post er levert. Loggene brukes bare til drift, feilsøking, å motvirke misbruk og å oppklare sikkerhetsbrudd."
            },
            {
              kind: "clause",
              num: "6.2",
              text: "Loggene slettes automatisk etter hosting- og e-postleverandørens faste frister. Leverandøren kan likevel ta vare på logger som trengs for å oppklare et konkret sikkerhetsbrudd, så lenge det trengs."
            }
          ]
        },
        {
          num: "7",
          title: "Sikkerhet og avvik",
          blocks: [
            {
              kind: "clause",
              num: "7.1",
              text: "Leverandøren har tekniske og organisatoriske sikkerhetstiltak som passer til risikoen, jf. GDPR artikkel 32. Det omfatter blant annet kryptert overføring (HTTPS), sterke passord, tofaktorautentisering for administrative tilganger der tjenesten støtter det, jevnlige sikkerhetsoppdateringer, beskyttelse av kontaktskjemaet mot misbruk og sikkerhetskopier. Leverandøren kan endre tiltakene så lenge sikkerhetsnivået ikke blir lavere."
            },
            {
              kind: "clause",
              num: "7.2",
              text: "Leverandøren varsler Kunden uten ugrunnet opphold etter å ha blitt kjent med et brudd på personopplysningssikkerheten som gjelder Kundens opplysninger. Varselet skal ha de opplysningene Leverandøren har, slik at Kunden kan vurdere å melde fra til Datatilsynet innen 72 timer. Det er Kunden som avgjør om bruddet skal meldes til Datatilsynet og de registrerte."
            }
          ]
        },
        {
          num: "8",
          title: "Underdatabehandlere",
          blocks: [
            {
              kind: "clause",
              num: "8.1",
              text: "Kunden gir en generell forhåndsgodkjenning til at Leverandøren bruker underdatabehandlere. Disse underdatabehandlerne er godkjent når avtalen signeres:"
            },
            {
              kind: "def",
              term: "Railway Corporation (USA)",
              text: "hosting av nettsiden, logger og sikkerhetskopier. Dataene lagres i Nederland (EU)."
            },
            {
              kind: "def",
              term: "Gigahost AS (Norge)",
              text: "e-post for henvendelser fra kontaktskjemaet, frem til overgangen til Microsoft."
            },
            {
              kind: "def",
              term: "Microsoft Ireland Operations Ltd (Irland)",
              text: "e-post for henvendelser fra kontaktskjemaet etter overgangen. Leverandøren kan bytte fra Gigahost til Microsoft uten varsel etter punkt 8.2."
            },
            {
              kind: "clause",
              num: "8.2",
              text: "Leverandøren varsler Kunden skriftlig minst 30 dager før en ny underdatabehandler tas i bruk eller en underdatabehandler byttes. Kunden kan innen fristen protestere skriftlig av saklige personverngrunner. Partene skal da forsøke å finne en løsning. Finner de ingen, kan Leverandøren velge å fortsette uten den nye underdatabehandleren, eller avslutte de Løpende tjenestene med 30 dagers varsel. Avslutter Leverandøren på dette grunnlaget, faller Kundens plikt til å betale for resten av Bindingstiden bort."
            },
            {
              kind: "clause",
              num: "8.3",
              text: "Leverandøren skal pålegge underdatabehandlerne de samme personvernpliktene som følger av denne avtalen, og er ansvarlig overfor Kunden for at de oppfyller dem, jf. GDPR artikkel 28 nr. 4."
            }
          ]
        },
        {
          num: "9",
          title: "Overføring ut av EØS",
          blocks: [
            {
              kind: "p",
              text: "Personopplysninger kan bare overføres til land utenfor EØS når det er lovlig grunnlag for det etter GDPR kapittel V, for eksempel en beslutning om tilstrekkelig beskyttelsesnivå (blant annet EU–US Data Privacy Framework) eller EUs standard personvernbestemmelser. Railway Corporation er et amerikansk selskap, og Microsoft kan gi tilgang fra USA. Slike overføringer skjer etter EU–US Data Privacy Framework eller EUs standard personvernbestemmelser i leverandørenes egne databehandleravtaler."
            }
          ]
        },
        {
          num: "10",
          title: "Kontroll",
          blocks: [
            {
              kind: "clause",
              num: "10.1",
              text: "Leverandøren gjør tilgjengelig den informasjonen Kunden trenger for å kontrollere at denne avtalen følges. Det gjøres normalt ved skriftlig redegjørelse og ved underdatabehandlernes egne sertifiseringer og rapporter."
            },
            {
              kind: "clause",
              num: "10.2",
              text: "Krever Kunden revisjon i tillegg, skal den varsles minst 30 dager i forveien, gjennomføres av en uavhengig revisor med taushetsplikt, og skje høyst én gang per år, med mindre det har vært et sikkerhetsbrudd. Kunden dekker egne kostnader og Leverandørens tid etter timeprisen i Tjenesteavtalen."
            }
          ]
        },
        {
          num: "11",
          title: "Varighet, retur og sletting",
          blocks: [
            {
              kind: "clause",
              num: "11.1",
              text: "Avtalen gjelder så lenge Leverandøren behandler personopplysninger for Kunden."
            },
            {
              kind: "clause",
              num: "11.2",
              text: "Når Tjenesteavtalen opphører, skal Leverandøren etter Kundens valg returnere eller slette personopplysningene innen 30 dager, med mindre loven krever at de oppbevares. Har Kunden ikke valgt innen 14 dager etter opphøret, sletter Leverandøren dem. Sikkerhetskopier slettes når de roteres ut, og senest innen 90 dager. Leverandøren bekrefter slettingen skriftlig hvis Kunden ber om det."
            }
          ]
        },
        {
          num: "12",
          title: "Ansvar",
          blocks: [
            {
              kind: "p",
              text: "Ansvaret mellom partene følger av Tjenesteavtalen, også ansvarsbegrensningene der, så langt loven tillater det. Avtalen begrenser ikke de registrertes rettigheter etter GDPR artikkel 82."
            }
          ]
        },
        {
          num: "13",
          title: "Inngåelse",
          blocks: [
            {
              kind: "p",
              text: "Kunden godtar denne avtalen ved å signere Leverandørens tilbud, som viser til den. Avtalen er bindende uten signatur fra Leverandøren."
            }
          ]
        }
      ]
    }
  },
];

export const getTerms = (slug: string, version: string) => termsDocuments.find((doc) => doc.slug === slug && doc.version === version);
