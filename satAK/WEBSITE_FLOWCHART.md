# Satori Akademie - Website Architecture & User Flow

## 🌊 CURRENT USER JOURNEY (Updated Architecture)

```
┌─────────────────────────────────────────────────────────────────┐
│                    MAIN USER JOURNEY                           │
│                                                                 │
│  1. LANDING PAGE (index.html)                                  │
│     Hero Section → "SYSTEM STATT SYMPTOM"                      │
│     CTA: "Machen Sie den Resilienz-Check"                      │
│     ↓                                                           │
│                                                                 │
│  2. RESILIENZ CHECK (resilienz-check.html) - SEPARATE PAGE     │
│     ┌───────────────────────────────────────────────────────┐   │
│     │ 2a. TARGET SELECTION CAROUSEL                       │   │
│     │     • 1zu1 (Individual coaching)                   │   │
│     │     • Eltern (Parents & children)                  │   │
│     │     • Schulen (Educational institutions)           │   │
│     │     • Unternehmen (Corporate training)             │   │
│     │     • Blaulicht (Emergency services)               │   │
│     │     ↓                                               │   │
│     │ 2b. INTERACTIVE ASSESSMENT                          │   │
│     │     Target-specific quiz questions                 │   │
│     │     Dynamic evaluation & recommendations           │   │
│     │     ↓                                               │   │
│     │ 2c. RESULTS & CTA                                   │   │
│     │     Personalized recommendations                   │   │
│     │     Target-specific contact buttons               │   │
│     └───────────────────────────────────────────────────────┘   │
│     ↓                                                           │
│                                                                 │
│  3. RETURN TO LANDING PAGE (Educational Content)               │
│     ↓                                                           │
│                                                                 │
│  4. 5 SÄULEN CAROUSEL (Foundation Education)                   │
│     • Atmung (Breathing techniques)                             │
│     • Schlaf (Sleep optimization)                              │
│     • Ernährung (Soil-to-table nutrition)                      │
│     • Bewegung (Movement & exercise)                           │
│     • Geist (Mental strength)                                  │
│     ↓                                                           │
│                                                                 │
│  5. VEHIKEL SECTION (Implementation Methods)                   │
│     • Waldseilgarten (High ropes course)                       │
│     • Soil-to-Table & Permakultur                              │
│     • Kampfkunst & Fokus                                       │
│     • Werkstatt & Labor                                        │
│     ↓                                                           │
│                                                                 │
│  6. SATORI PROTOKOLL (4 Separate Carousels)                   │
│     • I. Das Fundament (5 foundational elements)               │
│     • II. Das Betriebssystem (5 mental principles)             │
│     • III. Der Weg der Kultivierung (10 development steps)     │
│     • IV. Die Schmiedefeuer (4 practice fields)                │
│     ↓                                                           │
│                                                                 │
│  7. CONTACT & CONVERSION                                        │
│     Secure contact form with FormSubmit integration            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 NAVIGATION ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────────┐
│                    NAVIGATION STRUCTURE                         │
│                                                                 │
│  MAIN NAVIGATION (Header):                                      │
│  ├── Resilienz Check → resilienz-check.html (NEW PAGE)         │
│  ├── 5 Säulen → Scroll to carousel section                     │
│  ├── Journey → journey/journey/sprachreisen.html (NEW PAGE)    │
│  ├── Das Protokoll → Scroll to 4 carousels                     │
│  └── Kontakt → Scroll to contact form                          │
│                                                                 │
│  RESILIENZ CHECK PAGE FLOW:                                    │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │ Target Selection → Quiz → Results → Back to Main Site   │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                 │
│  CAROUSEL SYSTEMS:                                             │
│  ├── Target Selection Carousel (resilienz-check.html)          │
│  ├── 5 Säulen Carousel (index.html)                            │
│  ├── Fundament Carousel (index.html)                           │
│  ├── Betriebssystem Carousel (index.html)                      │
│  ├── Kultivierung Carousel (index.html)                        │
│  └── Schmiedefeuer Carousel (index.html)                       │
└─────────────────────────────────────────────────────────────────┘
```

## 🧠 CONCEPTUAL FRAMEWORK

```
┌─────────────────────────────────────────────────────────────────┐
│                 SATORI AKADEMIE CONCEPT                        │
│                                                                │
│  CORE PRINCIPLE: "System statt Symptom"                       │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                                                         │   │
│  │  BIOLOGICAL FOUNDATION (5 Säulen)                      │   │
│  │  ├── Atmung (Nervous system regulation)                │   │
│  │  ├── Schlaf (Recovery & regeneration)                  │   │
│  │  ├── Ernährung (Soil-to-table approach)                │   │
│  │  ├── Bewegung (Physical wellness)                      │   │
│  │  └── Geist (Mental strength & focus)                   │   │
│  │                                                         │   │
│  │  ↓ STABLE FOUNDATION ENABLES ↓                         │   │
│  │                                                         │   │
│  │  MENTAL FRAMEWORK (Betriebssystem)                     │   │
│  │  ├── Ikigai (Purpose & meaning)                        │   │
│  │  ├── Kaizen (1% continuous improvement)                │   │
│  │  ├── Hara Hachi Bu (Moderation principle)              │   │
│  │  ├── Wabi-Sabi (Acceptance of imperfection)            │   │
│  │  └── Gambaru (Perseverance & resilience)               │   │
│  │                                                         │   │
│  │  ↓ LEADS TO 10-STEP DEVELOPMENT PATH ↓                 │   │
│  │                                                         │   │
│  │  KULTIVIERUNG (Personal Development)                   │   │
│  │  01 KIBAN → 02 KIZUKI → 03 MAAI → 04 JISHIN →          │   │
│  │  05 SHOSHIN → 06 NANAKOROBI → 07 SEKININ →             │   │
│  │  08 GI → 09 TENMEI → 10 MAKOTO                         │   │
│  │                                                         │   │
│  │  ↓ PRACTICED IN 4 ENVIRONMENTS ↓                       │   │
│  │                                                         │   │
│  │  SCHMIEDEFEUER (Practice Fields)                       │   │
│  │  • Waldseilgarten (Challenge & trust)                  │   │
│  │  • Natur (Natural healing)                             │   │
│  │  • Dōjō (Structured training)                          │   │
│  │  • Küche (Mindful preparation)                         │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 TECHNICAL IMPLEMENTATION

```
┌─────────────────────────────────────────────────────────────────┐
│                 CURRENT TECHNICAL ARCHITECTURE                 │
│                                                                │
│  FILE STRUCTURE:                                              │
│  ├── index.html (Main landing page)                           │
│  ├── resilienz-check.html (Assessment system)                 │
│  ├── css/                                                     │
│  │   ├── styles.css (Bootstrap base)                          │
│  │   ├── custom.min.css (Minified custom styles)              │
│  │   ├── additional.css (Carousel & components)               │
│  │   └── resilienz-check.css (Quiz-specific styles)           │
│  ├── js/                                                      │
│  │   ├── scripts.js (Bootstrap JavaScript)                    │
│  │   ├── app.js (Main site functionality)                     │
│  │   └── resilienz-check.js (Quiz system logic)               │
│  └── assets/img/ (Optimized images)                           │
│                                                                │
│  CAROUSEL SYSTEMS IMPLEMENTED:                                │
│  ├── Target Selection (5 user groups)                         │
│  ├── 5 Säulen (5 foundation pillars)                          │
│  ├── Fundament (5 elements)                                   │
│  ├── Betriebssystem (5 principles)                            │
│  ├── Kultivierung (10 development steps)                      │
│  └── Schmiedefeuer (4 practice fields)                        │
│                                                                │
│  KEY JAVASCRIPT FUNCTIONS:                                    │
│  ├── moveSaulenCarousel() - 5 Säulen navigation               │
│  ├── moveFundamentCarousel() - Fundament navigation           │
│  ├── moveBetriebssystemCarousel() - Betriebssystem nav        │
│  ├── moveKultivierungCarousel() - Kultivierung navigation     │
│  ├── moveSchmiedefeuerCarousel() - Schmiedefeuer nav          │
│  ├── selectTarget() - Target group selection                  │
│  ├── toggleCheck() - Quiz interactions                        │
│  ├── showResult() - Quiz results display                      │
│  ├── toggleVehikel() - Vehikel section expansion              │
│  └── toggleMenu() - Mobile menu toggle                        │
│                                                                │
│  DESIGN SYSTEM:                                               │
│  ├── Green gradient theme (#2d5a27 to #4a7c59)                │
│  ├── Nature-inspired color palette                            │
│  ├── Mobile-first responsive design                           │
│  ├── Touch-friendly carousel navigation                       │
│  └── Consistent component styling                             │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 CONVERSION STRATEGY

```
┌─────────────────────────────────────────────────────────────────┐
│                    CONVERSION FUNNEL                           │
│                                                                │
│  AWARENESS → ASSESSMENT → EDUCATION → ACTION                   │
│                                                                │
│  Landing Page    Resilienz Check   Educational     Contact     │
│  Hero Message    (Separate Page)   Content         Form        │
│  "System statt   ↓                 ↓               ↓           │
│  Symptom"        Target Selection  5 Säulen        Target-     │
│                  ↓                 Vehikel         specific    │
│                  Personalized      Protokoll       CTAs        │
│                  Assessment        Carousels                   │
│                  ↓                                             │
│                  Results &                                     │
│                  Recommendations                               │
│                                                                │
│  TARGET-SPECIFIC CONVERSION PATHS:                            │
│  • 1zu1: Individual coaching inquiry                          │
│  • Eltern: Family consultation request                        │
│  • Schulen: Educational program discussion                    │
│  • Unternehmen: Corporate training strategy                   │
│  • Blaulicht: Emergency services resilience program          │
│                                                                │
│  EDUCATIONAL REINFORCEMENT:                                   │
│  Each carousel system reinforces the core methodology         │
│  while providing specific, actionable insights for            │
│  different aspects of human development and resilience.       │
└─────────────────────────────────────────────────────────────────┘
```

This updated flowchart reflects the current two-page architecture with the standalone Resilienz Check system and comprehensive carousel-based educational content on the main landing page.