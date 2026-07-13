# Study Tracker Premium Design

_Started 2026-07-13 21:47 UTC_

---

## User

Sto progettando uno study tracker per studenti universitari. Ho già creato un prototipo skeleton/low-fidelity su Figma con la struttura base e il layout dei componenti.
Voglio trasformarlo in un design high-fidelity, minimalista e premium, con uno stile ispirato ai siti premiati su Awwwards (design minimal, attenzione alla tipografia, spazi negativi generosi, microinterazioni eleganti).

Requisiti specifici:

Palette: toni neutri (grigi, bianchi, neri) con un colore accento sobrio (es. blu petrolio o verde salvia) per stati attivi e progressi

Tipografia: font sans-serif geometrica (es. Inter, Suisse, o Satoshi), gerarchia chiara con forte contrasto tra titoli e body text

Layout: card-based, spaziatura generosa (24–32px), bordi arrotondati sottili (8–12px), ombre molto soft per la profondità

Componenti principali: dashboard riepilogativa, lista materie/esami, timer di sessione studio, calendario settimanale, grafico progresso

Microinterazioni: stati hover fluidi, transizioni tra schermate (smart animate), skeleton loading che si dissolve in contenuto reale, feedback tattile sui pulsanti

Stile: flat design con elementi quasi glassmorphism leggerissimo, niente gradienti aggressivi, niente ombre pesanti

Forniscimi:

Un design system coerente (colori, tipografia, spaziatura, componenti base)

La homepage/dashboard in versione high-fidelity

Un esempio di microinterazione (es. completamento di una sessione di studio con animazione progresso)

L'obiettivo è un'interfaccia che sembri finalizzata e pronta per lo sviluppo, non più un wireframe.

## Assistant

_[tool: questions_v2]_

## User

Questions answered:
- accent: 0
- font: General Sans (stile Satoshi)
- theme: Light + dark mode
- scope: Dashboard/home (richiesta), Calendario settimanale, Timer sessione di studio (schermo dedicato), Vista lista materie/esami
- interactivity: Mockup statico high-fidelity + 1 microinterazione dimostrativa (come richiesto)
- language: Inglese (come lo skeleton)
- chart: Decidi tu
- data: Sostituisci con set più ricco (voti, crediti, scadenze esami)
- cards: Flat pulito, bordi sottili, ombre minime

## Assistant

_[tool: dc_write]_

_[tool: ready_for_verification]_

Design system + dashboard + subjects/calendar/timer screens built as one Design Component, with a working timer→completion microinteraction (ring fill + skeleton-to-real dissolve). Tweaks: accent color, weekly goal hours, default session length. Light/dark toggle in sidebar.

