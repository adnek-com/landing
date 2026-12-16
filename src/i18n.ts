// The page's text in English and German. English is the source of truth; German is typed against it, so a
// missing or extra key fails `astro check`. German follows the app's style: short, neutral product German,
// terms as in the app (Besucher, Seitenaufrufe, Trichter, Website). Code snippets stay English.
// Strings marked "html" may contain links and <code>; they are written here, never built from user input.

export const GH = 'https://github.com/adnek-com/adnek'
export const doc = (path: string) => `${GH}/blob/main/${path}`
const a = (href: string, text: string) => `<a class="link" href="${href}">${text}</a>`

const en = {
  lang: 'en',
  ogLocale: 'en_US',
  path: '/',
  title: 'adnek: privacy-first web analytics you run yourself',
  description:
    'Open-source, cookieless web analytics on your own servers, with a REST API, a CLI and an MCP server for AI assistants built in.',
  ogAlt: 'The adnek wordmark and the line: privacy-first web analytics you run yourself.',
  skip: 'Skip to content',
  home: 'adnek home',
  nav: { label: 'Main', privacy: 'Privacy', features: 'Features', install: 'Install', docs: 'Docs' },
  name: 'English',
  prefs: { language: 'Language', appearance: 'Appearance', themes: { system: 'System', light: 'Light', dark: 'Dark' } },

  hero: {
    title: 'Web analytics without cookies, on servers you own.',
    lead: 'adnek is open-source analytics for websites and apps. It counts visits without cookies and without storing IP addresses, keeps every event in your own database, and gives the same answers in the dashboard, over the API, on the command line and to AI assistants over MCP.',
    install: 'Install adnek',
    source: 'Source on GitHub',
    note: 'Open source under AGPL-3.0. Version 0.0.2 is an early release.',
  },

  specimen: {
    title: 'One pageview, before and after adnek',
    sent: 'The browser sends',
    stored: 'adnek stores',
    notStored: 'not stored',
    sentLabels: { ip: 'IP', device: 'Device', page: 'Page', from: 'From', cookie: 'Cookie' },
    storedLabels: { location: 'Location', device: 'Device', page: 'Page', channel: 'Channel', visitor: 'Visitor' },
    location: 'Berlin, Germany',
    device: 'Firefox 133, macOS',
    channel: 'Search, Google',
    none: 'none',
    daily: 'new every day',
    /* html */ foot: `The IP address, the full user agent and the email address never reach your database. Without consent, nothing is read from or stored on the visitor’s device. Every field: ${a(doc('docs/privacy/data-inventory.md'), 'data inventory')}.`,
  },

  overview: {
    title: 'Numbers come with their comparison.',
    body: 'Figures are compared with the previous period by default, and rows lead to the next report.',
    caption: 'A demo shop over 14 days, compared with the 14 days before.',
    alt: 'The adnek Overview for a demo shop over 14 days: 3,743 visitors, up 24% on the previous period, with visits, pageviews, bounce rate, revenue and orders, a daily visitors chart against the previous period, and tables of channels and pages.',
  },

  funnel: {
    title: 'Ask a new question of old data.',
    p1: 'Goals, funnels and segments are computed from the events you already have. This checkout funnel was set up today and still covers the two weeks before it.',
    p2: 'The Explorer breaks any metric down by up to two dimensions, with the comparison period beside it. AI assistants show up as a channel of their own.',
    alt: 'A checkout funnel in adnek for a demo shop, Nov 27 to Dec 10: 4,119 visits viewed a product page, 465 reached the cart, 200 reached checkout and 200 ordered, a 4.9% conversion rate, with the change against the previous period for every step.',
  },

  layer: {
    title: 'One number, wherever you ask.',
    body: 'The dashboard, the REST API, the adnek command line and the MCP server answer from one semantic layer, under the same permissions. The 3,743 visitors on the dashboard are the 3,743 an assistant reports.',
    dashboard: 'Dashboard',
    kpi: 'Visitors',
    value: '3,743',
    delta: '24%',
    deltaLabel: 'up 24% on the previous period',
    vs: 'vs previous period',
    range: 'Nov 27 – Dec 10',
    cli: 'Command line',
    api: 'REST API',
    mcp: 'AI assistant over MCP',
    you: 'You',
    assistant: 'Assistant',
    question: 'How many visitors did the demo shop have from Nov 27 to Dec 10?',
    answer: '3,743 visitors, 24% more than in the 14 days before. Search brought the most: 1,550.',
    /* html */ tool: 'Answered with <code>query</code> on your adnek instance',
    connect: 'Connect Claude Code over MCP',
    guide: 'Read the API and MCP guide',
  },

  features: {
    title: 'What adnek does.',
    intro: 'Everything here is in version 0.0.2.',
    rows: [
      { term: 'Tracker', body: 'About 3.6 KB gzipped. Single-page apps, custom events with properties, outlinks, downloads, 404s, campaigns, ecommerce and an opt-out.', link: 'Tracking', href: doc('docs/tracking/README.md') },
      { term: 'Privacy', body: 'Cookieless by default. Do Not Track and Global Privacy Control honored. Presets for common rule sets, retention, IP and parameter exclusions, and tools to find, export and delete a person’s data.', link: 'Privacy and compliance', href: doc('docs/privacy-and-compliance.md') },
      { term: 'Apps', body: 'SDKs for Flutter, Android, iOS and React Native send screens, events, installs, updates and crashes to the same adnek, with app reports for versions, active users and crashes.', link: 'Mobile and desktop apps', href: doc('docs/tracking/mobile-apps.md') },
      { term: 'Reports', body: 'Pages, sources and channels (AI assistants included), locations, devices, events, goals, funnels, transitions, ecommerce, realtime, a visits log, dashboards and an Explorer for any metric by up to two dimensions.' },
      { term: 'Interfaces', body: 'The web UI, a REST API with an OpenAPI 3.1 spec, the adnek command line, server-side tracking and an MCP server: OAuth 2.1, read-only by default, with the permissions of the person who connected it.', link: 'API, MCP and CLI', href: doc('docs/api-and-mcp.md') },
      { term: 'Automation', body: 'Alerts and scheduled email and PDF reports, signed webhooks, Slack and Teams channels, embeddable public dashboards.' },
      { term: 'Teams', body: 'Organizations with roles and access per website or app, passkeys and authenticator apps, single sign-on with OIDC or SAML, scoped API tokens and an audit log.', link: 'Users, roles and SSO', href: doc('docs/sso-and-users.md') },
      { term: 'Runs on', body: 'One binary or one signed container image for amd64 and arm64, with PostgreSQL and ClickHouse. Docker Compose with automatic HTTPS, or a Helm chart for high availability. Prometheus metrics.', link: 'Installing adnek', href: doc('docs/install/README.md') },
      { term: 'Languages', body: 'The interface is in English and German.' },
    ],
  },

  install: {
    title: 'Install it where you already run things.',
    body: 'Every path runs the same container image with PostgreSQL and ClickHouse. Start on one server and move to Kubernetes when you need to.',
    quickstart: 'Try it on your machine with Docker Compose',
    /* html */ note: `Needs Docker with the compose plugin, <code>git</code> and <code>openssl</code>. <code>bootstrap</code> prints a one-time link to set your password and the tracking snippet for your website. The full walkthrough is in ${a(doc('docs/getting-started.md'), 'Getting started')}.`,
    caption: 'Ways to install adnek',
    production: 'For production',
    head: { guide: 'Guide', fit: 'Best for', scale: 'Scale' },
    paths: [
      { name: 'Docker Compose on a VPS', fit: 'Most websites and apps, up to about 50M events a month', scale: 'One server, automatic HTTPS', path: 'docker-compose-vps.md' },
      { name: 'Coolify', fit: 'You already run Coolify', scale: 'One server', path: 'coolify.md' },
      { name: 'Dokploy', fit: 'You already run Dokploy', scale: 'One server', path: 'dokploy.md' },
      { name: 'k3s', fit: 'Single-node Kubernetes with room to grow', scale: 'High availability once you add nodes', path: 'k3s.md' },
      { name: 'Kubernetes with Helm', fit: 'Teams with a cluster, or more than 50M events a month', scale: 'High availability: roles split, autoscaling, zone spread', path: 'kubernetes-helm.md' },
    ],
  },

  oss: {
    title: 'Open source, AGPL-3.0.',
    body: 'Read the code, run it, change it. If you run a modified adnek as a network service, offer its source to your users. Bug reports, documentation fixes and code are welcome.',
    links: [
      { text: 'Contributing guide', href: doc('CONTRIBUTING.md') },
    ],
    limitsTitle: 'Known limitations of 0.0.2.',
    /* html */ limitsBody: `It works and is tested, but it is young. Pin the version you run and read the ${a(doc('CHANGELOG.md'), 'changelog')} before you upgrade.`,
    limits: [
      'Any release before 1.0 may change the API, configuration or Helm values.',
      'Performance was measured on a developer laptop, not yet on production-size hardware.',
      'The Helm chart was tested on kind clusters, not yet on a production cluster.',
      'Reports from other analytics tools cannot be imported yet; web server logs can.',
    ],
  },

  footer: {
    tagline: 'Privacy-first web analytics you run yourself.',
    nav: 'Footer',
    links: { github: 'GitHub', docs: 'Documentation', changelog: 'Changelog', security: 'Security', license: 'License' },
    /* html */ note: (fontsHref: string) =>
      `This page sets no cookies and loads nothing from third parties; an appearance you pick stays in this browser. The code of this page is under MIT, Geist under the ${a(fontsHref, 'SIL Open Font License')}.`,
  },

  copy: { copy: 'Copy', copied: 'Copied', prefix: 'Copy:', status: 'Copied to the clipboard' },
}

export type Dict = typeof en
type DeepString<T> = T extends string
  ? string
  : T extends (...args: infer A) => string
    ? (...args: A) => string
    : T extends readonly (infer U)[]
      ? readonly DeepString<U>[]
      : { [K in keyof T]: DeepString<T[K]> }

const de: DeepString<Dict> = {
  lang: 'de',
  ogLocale: 'de_DE',
  path: '/de/',
  title: 'adnek: datenschutzfreundliche Webanalyse auf eigenen Servern',
  description:
    'Open-Source-Webanalyse ohne Cookies auf eigenen Servern, mit REST-API, Kommandozeile und MCP-Server für KI-Assistenten.',
  ogAlt: 'Der adnek-Schriftzug und die englische Zeile: privacy-first web analytics you run yourself.',
  skip: 'Zum Inhalt springen',
  home: 'adnek Startseite',
  nav: { label: 'Haupt', privacy: 'Datenschutz', features: 'Funktionen', install: 'Installation', docs: 'Doku' },
  name: 'Deutsch',
  prefs: { language: 'Sprache', appearance: 'Darstellung', themes: { system: 'System', light: 'Hell', dark: 'Dunkel' } },

  hero: {
    title: 'Webanalyse ohne Cookies, auf eigenen Servern.',
    lead: 'adnek ist Open-Source-Analyse für Websites und Apps. Es zählt Besuche ohne Cookies und ohne IP-Adressen zu speichern, behält jedes Event in der eigenen Datenbank und liefert dieselben Antworten im Dashboard, über die API, auf der Kommandozeile und an KI-Assistenten über MCP.',
    install: 'adnek installieren',
    source: 'Quellcode auf GitHub',
    note: 'Open Source unter AGPL-3.0. Version 0.0.2 ist ein früher Release.',
  },

  specimen: {
    title: 'Ein Seitenaufruf, vor und nach adnek',
    sent: 'Der Browser sendet',
    stored: 'adnek speichert',
    notStored: 'nicht gespeichert',
    sentLabels: { ip: 'IP', device: 'Gerät', page: 'Seite', from: 'Von', cookie: 'Cookie' },
    storedLabels: { location: 'Ort', device: 'Gerät', page: 'Seite', channel: 'Kanal', visitor: 'Besucher' },
    location: 'Berlin, Deutschland',
    device: 'Firefox 133, macOS',
    channel: 'Suche, Google',
    none: 'keins',
    daily: 'jeden Tag neu',
    foot: `IP-Adresse, vollständiger User-Agent und E-Mail-Adresse erreichen die Datenbank nie. Ohne Einwilligung wird auf dem Gerät nichts gelesen oder gespeichert. Alle Felder: ${a(doc('docs/privacy/data-inventory.md'), 'Datenverzeichnis')} (Englisch).`,
  },

  overview: {
    title: 'Zahlen mit ihrem Vergleich.',
    body: 'Zahlen werden standardmäßig mit dem Vorzeitraum verglichen, und Zeilen führen zum nächsten Bericht.',
    caption: 'Ein Demo-Shop über 14 Tage, verglichen mit den 14 Tagen davor (Oberfläche auf Englisch).',
    alt: 'Die adnek-Übersicht für einen Demo-Shop über 14 Tage: 3.743 Besucher, 24 % mehr als im Vorzeitraum, mit Besuchen, Seitenaufrufen, Absprungrate, Umsatz und Bestellungen, einem Tagesdiagramm der Besucher gegen den Vorzeitraum und Tabellen der Kanäle und Seiten.',
  },

  funnel: {
    title: 'Neue Fragen an alte Daten.',
    p1: 'Ziele, Trichter und Segmente werden aus den vorhandenen Events berechnet. Dieser Checkout-Trichter wurde heute angelegt und deckt trotzdem die zwei Wochen davor ab.',
    p2: 'Der Explorer schlüsselt jede Kennzahl nach bis zu zwei Dimensionen auf, mit dem Vergleichszeitraum daneben. KI-Assistenten erscheinen als eigener Kanal.',
    alt: 'Ein Checkout-Trichter in adnek für einen Demo-Shop, 27. Nov. bis 10. Dez.: 4.119 Besuche sahen eine Produktseite, 465 erreichten den Warenkorb, 200 den Checkout und 200 bestellten, eine Conversion-Rate von 4,9 %, mit der Veränderung gegenüber dem Vorzeitraum für jeden Schritt.',
  },

  layer: {
    title: 'Eine Zahl, überall dieselbe.',
    body: 'Dashboard, REST-API, die adnek-Kommandozeile und der MCP-Server antworten aus einer semantischen Schicht, mit denselben Berechtigungen. Die 3.743 Besucher im Dashboard sind die 3.743, die ein Assistent nennt.',
    dashboard: 'Dashboard',
    kpi: 'Besucher',
    value: '3.743',
    delta: '24 %',
    deltaLabel: '24 % mehr als im Vorzeitraum',
    vs: 'ggü. Vorzeitraum',
    range: '27. Nov. – 10. Dez.',
    cli: 'Kommandozeile',
    api: 'REST-API',
    mcp: 'KI-Assistent über MCP',
    you: 'Frage',
    assistant: 'Assistent',
    question: 'Wie viele Besucher hatte der Demo-Shop vom 27. November bis 10. Dezember?',
    answer: '3.743 Besucher, 24 % mehr als in den 14 Tagen davor. Die meisten kamen über die Suche: 1.550.',
    tool: 'Beantwortet mit <code>query</code> auf der eigenen adnek-Instanz',
    connect: 'Claude Code über MCP verbinden',
    guide: 'Zur API- und MCP-Anleitung (Englisch)',
  },

  features: {
    title: 'Was adnek kann.',
    intro: 'Alles hier ist in Version 0.0.2 enthalten.',
    rows: [
      { term: 'Tracker', body: 'Etwa 3,6 KB gzip. Single-Page-Apps, eigene Events mit Eigenschaften, ausgehende Links, Downloads, 404-Seiten, Kampagnen, E-Commerce und ein Opt-out.', link: 'Tracking', href: doc('docs/tracking/README.md') },
      { term: 'Datenschutz', body: 'Standardmäßig ohne Cookies. Do Not Track und Global Privacy Control werden beachtet. Voreinstellungen für gängige Regelwerke, Aufbewahrung, IP- und Parameter-Ausschlüsse und Werkzeuge, um die Daten einer Person zu finden, zu exportieren und zu löschen.', link: 'Datenschutz und Compliance', href: doc('docs/privacy-and-compliance.md') },
      { term: 'Apps', body: 'SDKs für Flutter, Android, iOS und React Native senden Bildschirme, Events, Installationen, Updates und Abstürze an dasselbe adnek, mit App-Berichten zu Versionen, aktiven Nutzern und Abstürzen.', link: 'Mobile und Desktop-Apps', href: doc('docs/tracking/mobile-apps.md') },
      { term: 'Berichte', body: 'Seiten, Quellen und Kanäle (inklusive KI-Assistenten), Standorte, Geräte, Events, Ziele, Trichter, Übergänge, E-Commerce, Echtzeit, Besuchsprotokoll, Dashboards und ein Explorer für jede Kennzahl nach bis zu zwei Dimensionen.' },
      { term: 'Schnittstellen', body: 'Die Weboberfläche, eine REST-API mit OpenAPI-3.1-Spezifikation, die adnek-Kommandozeile, serverseitiges Tracking und ein MCP-Server: OAuth 2.1, standardmäßig nur lesend, mit den Berechtigungen der Person, die ihn verbunden hat.', link: 'API, MCP und CLI', href: doc('docs/api-and-mcp.md') },
      { term: 'Automatisierung', body: 'Alarme und geplante Berichte per E-Mail und PDF, signierte Webhooks, Slack- und Teams-Kanäle, einbettbare öffentliche Dashboards.' },
      { term: 'Teams', body: 'Organisationen mit Rollen und Zugriff pro Website oder App, Passkeys und Authenticator-Apps, Single Sign-on mit OIDC oder SAML, eingeschränkte API-Tokens und ein Audit-Log.', link: 'Benutzer, Rollen und SSO', href: doc('docs/sso-and-users.md') },
      { term: 'Betrieb', body: 'Ein Binary oder ein signiertes Container-Image für amd64 und arm64, mit PostgreSQL und ClickHouse. Docker Compose mit automatischem HTTPS oder ein Helm-Chart für Hochverfügbarkeit. Prometheus-Metriken.', link: 'adnek installieren', href: doc('docs/install/README.md') },
      { term: 'Sprachen', body: 'Die Oberfläche gibt es auf Englisch und Deutsch.' },
    ],
  },

  install: {
    title: 'Installieren, wo schon alles läuft.',
    body: 'Jeder Weg nutzt dasselbe Container-Image mit PostgreSQL und ClickHouse. Auf einem Server beginnen und bei Bedarf zu Kubernetes wechseln.',
    quickstart: 'Lokal mit Docker Compose ausprobieren',
    note: `Benötigt Docker mit dem Compose-Plugin, <code>git</code> und <code>openssl</code>. <code>bootstrap</code> gibt einen einmaligen Link zum Setzen des Passworts und das Tracking-Snippet der Website aus. Die ganze Anleitung steht unter ${a(doc('docs/getting-started.md'), 'Getting started')} (Englisch).`,
    caption: 'Wege, adnek zu installieren',
    production: 'Für den Produktivbetrieb',
    head: { guide: 'Anleitung', fit: 'Geeignet für', scale: 'Skalierung' },
    paths: [
      { name: 'Docker Compose auf einem VPS', fit: 'Die meisten Websites und Apps, bis etwa 50 Mio. Events im Monat', scale: 'Ein Server, automatisches HTTPS', path: 'docker-compose-vps.md' },
      { name: 'Coolify', fit: 'Coolify läuft bereits', scale: 'Ein Server', path: 'coolify.md' },
      { name: 'Dokploy', fit: 'Dokploy läuft bereits', scale: 'Ein Server', path: 'dokploy.md' },
      { name: 'k3s', fit: 'Kubernetes auf einem Knoten, mit Luft nach oben', scale: 'Hochverfügbar, sobald Knoten dazukommen', path: 'k3s.md' },
      { name: 'Kubernetes mit Helm', fit: 'Teams mit Cluster oder mehr als 50 Mio. Events im Monat', scale: 'Hochverfügbar: getrennte Rollen, Autoscaling, Verteilung über Zonen', path: 'kubernetes-helm.md' },
    ],
  },

  oss: {
    title: 'Open Source, AGPL-3.0.',
    body: 'Code lesen, betreiben, ändern. Wer ein verändertes adnek als Netzwerkdienst betreibt, bietet den Nutzern dessen Quellcode an. Fehlerberichte, Doku-Korrekturen und Code sind willkommen.',
    links: [
      { text: 'Beitragsleitfaden', href: doc('CONTRIBUTING.md') },
    ],
    limitsTitle: 'Bekannte Grenzen von 0.0.2.',
    limitsBody: `Es funktioniert und ist getestet, aber jung. Die eingesetzte Version festschreiben und vor jedem Upgrade den ${a(doc('CHANGELOG.md'), 'Changelog')} lesen.`,
    limits: [
      'Jeder Release vor 1.0 kann API, Konfiguration oder Helm-Werte ändern.',
      'Die Performance wurde auf einem Entwickler-Laptop gemessen, noch nicht auf Produktionshardware.',
      'Das Helm-Chart wurde auf kind-Clustern getestet, noch nicht auf einem Produktionscluster.',
      'Berichte aus anderen Analyse-Tools lassen sich noch nicht importieren; Webserver-Logs schon.',
    ],
  },

  footer: {
    tagline: 'Datenschutzfreundliche Webanalyse auf eigenen Servern.',
    nav: 'Fußzeile',
    links: { github: 'GitHub', docs: 'Dokumentation', changelog: 'Changelog', security: 'Sicherheit', license: 'Lizenz' },
    note: (fontsHref: string) =>
      `Diese Seite setzt keine Cookies und lädt nichts von Dritten; eine gewählte Darstellung bleibt nur in diesem Browser. Der Code dieser Seite steht unter MIT, Geist unter der ${a(fontsHref, 'SIL Open Font License')}.`,
  },

  copy: { copy: 'Kopieren', copied: 'Kopiert', prefix: 'Kopieren:', status: 'In die Zwischenablage kopiert' },
}

export const dicts = { en, de: de as Dict }
export type Lang = keyof typeof dicts
