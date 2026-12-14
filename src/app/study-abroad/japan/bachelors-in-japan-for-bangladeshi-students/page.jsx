import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Bachelor's Degree in Japan for Bangladeshi Students 2026"
  },
  "description": "Bachelor's degrees in Japan for Bangladeshi students in 2026: Japanese and English-taught options, entry requirements, fees in BDT and how to apply after HSC.",
  "keywords": [
    "bachelor in Japan",
    "Japan undergraduate Bangladeshi students",
    "BSc Japan English",
    "study Japan after HSC"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Bachelor's Degree in Japan for Bangladeshi Students 2026",
    "description": "Bachelor's degrees in Japan for Bangladeshi students in 2026: Japanese and English-taught options, entry requirements, fees in BDT and how to apply after HSC.",
    "url": "https://www.flyzan.com/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Bachelor's Degree in Japan for Bangladeshi Students 2026"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Bachelor's Degree in Japan for Bangladeshi Students 2026",
    "description": "Bachelor's degrees in Japan for Bangladeshi students in 2026: Japanese and English-taught options, entry requirements, fees in BDT and how to apply after HSC.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "Bachelor's Degrees", "href": "/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students"}];
const NAV = [
  {
    "label": "Japan Hub",
    "pages": [
      {
        "href": "/study-abroad/japan",
        "label": "Study in Japan Hub"
      }
    ]
  },
  {
    "label": "Guides, Costs & Admission",
    "pages": [
      {
        "href": "/study-abroad/japan/study-in-japan-from-bangladesh",
        "label": "Study from Bangladesh"
      },
      {
        "href": "/study-abroad/japan/study-in-japan-in-english-without-japanese",
        "label": "English & Without Japanese"
      },
      {
        "href": "/study-abroad/japan/tuition-fees-in-japan-for-bangladeshi-students",
        "label": "Tuition Fees"
      },
      {
        "href": "/study-abroad/japan/cost-of-living-in-japan-for-bangladeshi-students",
        "label": "Cost of Living"
      },
      {
        "href": "/study-abroad/japan/affordable-universities-in-japan",
        "label": "Affordable Universities"
      },
      {
        "href": "/study-abroad/japan/top-universities-in-japan",
        "label": "Top Universities"
      },
      {
        "href": "/study-abroad/japan/national-vs-private-universities-in-japan",
        "label": "National vs Private Universities"
      },
      {
        "href": "/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students",
        "label": "Admission Requirements"
      },
      {
        "href": "/study-abroad/japan/study-gap-and-japan-student-visa",
        "label": "Study Gap & Japan Visa"
      },
      {
        "href": "/study-abroad/japan/study-in-japan-after-ssc",
        "label": "After SSC"
      },
      {
        "href": "/study-abroad/japan/study-in-japan-after-diploma",
        "label": "After Diploma"
      },
      {
        "href": "/study-abroad/japan/japan-intake-dates",
        "label": "Intake Dates"
      },
      {
        "href": "/study-abroad/japan/japan-vs-south-korea-vs-germany-for-bangladeshi-students",
        "label": "Japan vs South Korea vs Germany"
      }
    ]
  },
  {
    "label": "Scholarships & Funding",
    "pages": [
      {
        "href": "/study-abroad/japan/scholarships-in-japan-for-bangladeshi-students",
        "label": "Scholarships Overview"
      },
      {
        "href": "/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students",
        "label": "MEXT Scholarship Guide"
      },
      {
        "href": "/study-abroad/japan/mext-eligibility-and-deadlines",
        "label": "MEXT Eligibility & Deadlines"
      },
      {
        "href": "/study-abroad/japan/mext-embassy-vs-university-recommendation",
        "label": "Embassy vs University Recommendation"
      },
      {
        "href": "/study-abroad/japan/jasso-and-university-scholarships-in-japan",
        "label": "JASSO & University Scholarships"
      }
    ]
  },
  {
    "label": "Programs & Pathways",
    "pages": [
      {
        "href": "/study-abroad/japan/how-to-apply-to-japanese-universities",
        "label": "How to Apply (Step by Step)"
      },
      {
        "href": "/study-abroad/japan/degree-recognition-and-eligibility-in-japan",
        "label": "Degree Recognition & Eligibility"
      },
      {
        "href": "/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students",
        "label": "Bachelor's Degrees"
      },
      {
        "href": "/study-abroad/japan/masters-and-phd-in-japan-for-bangladeshi-students",
        "label": "Master's & PhD"
      },
      {
        "href": "/study-abroad/japan/english-taught-programs-in-japan",
        "label": "English-Taught Programmes"
      },
      {
        "href": "/study-abroad/japan/japanese-language-schools-in-japan",
        "label": "Japanese Language Schools"
      },
      {
        "href": "/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students",
        "label": "Japanese Language Requirements"
      },
      {
        "href": "/study-abroad/japan/cse-and-it-courses-in-japan",
        "label": "CSE & IT Courses"
      },
      {
        "href": "/study-abroad/japan/engineering-courses-in-japan",
        "label": "Engineering Courses"
      },
      {
        "href": "/study-abroad/japan/mba-and-business-degrees-in-japan",
        "label": "MBA & Business"
      },
      {
        "href": "/study-abroad/japan/kosen-and-vocational-colleges-in-japan",
        "label": "KOSEN & Vocational Colleges"
      },
      {
        "href": "/study-abroad/japan/sop-and-study-plan-for-japan",
        "label": "SOP & Study Plan"
      },
      {
        "href": "/study-abroad/japan/eju-exam-for-japanese-universities",
        "label": "EJU Exam"
      }
    ]
  },
  {
    "label": "Cities & Student Life",
    "pages": [
      {
        "href": "/study-abroad/japan/student-accommodation-in-japan",
        "label": "Student Accommodation"
      },
      {
        "href": "/study-abroad/japan/study-in-tokyo",
        "label": "Study in Tokyo"
      },
      {
        "href": "/study-abroad/japan/study-in-osaka-and-kyoto",
        "label": "Osaka & Kyoto"
      },
      {
        "href": "/study-abroad/japan/study-in-fukuoka-and-other-cities",
        "label": "Fukuoka & Other Cities"
      },
      {
        "href": "/study-abroad/japan/health-insurance-for-students-in-japan",
        "label": "Health Insurance"
      },
      {
        "href": "/study-abroad/japan/halal-food-and-bangladeshi-community-in-japan",
        "label": "Halal Food & Community"
      },
      {
        "href": "/study-abroad/japan/life-in-japan-for-international-students",
        "label": "Life in Japan"
      },
      {
        "href": "/study-abroad/japan/japan-bank-account-phone-and-residence-card",
        "label": "Bank, Phone & Residence Card"
      }
    ]
  },
  {
    "label": "Visa, COE & Work Rules",
    "pages": [
      {
        "href": "/study-abroad/japan/student-visa-requirements-bangladesh",
        "label": "Student Visa Requirements"
      },
      {
        "href": "/study-abroad/japan/certificate-of-eligibility-coe-guide",
        "label": "COE Guide"
      },
      {
        "href": "/study-abroad/japan/japan-student-visa-application-guide-dhaka",
        "label": "Dhaka Visa Application Guide"
      },
      {
        "href": "/study-abroad/japan/japan-student-documents-checklist",
        "label": "Documents Checklist"
      },
      {
        "href": "/study-abroad/japan/financial-proof-requirements-for-japan-student-visa",
        "label": "Financial Proof"
      },
      {
        "href": "/study-abroad/japan/student-visa-processing-time-and-cost",
        "label": "Visa Time & Cost"
      },
      {
        "href": "/study-abroad/japan/japan-student-visa-refusal-reasons",
        "label": "Visa Refusal Reasons"
      },
      {
        "href": "/study-abroad/japan/part-time-job-rules-for-students-in-japan",
        "label": "Part-Time Job Rules"
      },
      {
        "href": "/study-abroad/japan/post-study-work-and-job-hunting-visa-in-japan",
        "label": "Post-Study Work & Job Hunting"
      },
      {
        "href": "/study-abroad/japan/bring-family-to-japan-as-a-student",
        "label": "Family & Dependents"
      }
    ]
  },
  {
    "label": "Bangladesh Locations",
    "pages": [
      {
        "href": "/study-abroad/japan/bangladesh-offices",
        "label": "Bangladesh Offices & Support"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-dhaka",
        "label": "Dhaka Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-uttara-dhaka",
        "label": "Uttara Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-dhanmondi-dhaka",
        "label": "Dhanmondi Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-mirpur-dhaka",
        "label": "Mirpur Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-chattogram",
        "label": "Chattogram Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-sylhet",
        "label": "Sylhet Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-rajshahi",
        "label": "Rajshahi Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-khulna",
        "label": "Khulna Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-barishal",
        "label": "Barishal Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-rangpur",
        "label": "Rangpur Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-mymensingh",
        "label": "Mymensingh Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-cumilla",
        "label": "Cumilla Consultancy"
      },
      {
        "href": "/study-abroad/japan/consultancy-in-bogura",
        "label": "Bogura Consultancy"
      }
    ]
  }
];
const RELATED = [
  {
    "href": "/study-abroad/japan/study-in-japan-after-ssc",
    "title": "Study in Japan After SSC: Pathway Options",
    "description": "Can you study in Japan after SSC? Bangladeshi students in 2026: why SSC alone is not enough, HSC and KOSEN options, and next steps."
  },
  {
    "href": "/study-abroad/japan/cse-and-it-courses-in-japan",
    "title": "CSE and IT Courses in Japan for Bangladeshi Students",
    "description": "CSE and IT courses in Japan for Bangladeshi students in 2026: computer science, AI and engineering programmes, English tracks, fees and careers."
  },
  {
    "href": "/study-abroad/japan/tuition-fees-in-japan-for-bangladeshi-students",
    "title": "Tuition Fees in Japan for Bangladeshi Students in JPY and BDT",
    "description": "Tuition fees in Japan for Bangladeshi students in 2026: national and private universities, graduate school and language schools in yen and BDT."
  },
  {
    "href": "/study-abroad/japan/how-to-apply-to-japanese-universities",
    "title": "How to Apply to Japanese Universities from Bangladesh: Step-by-Step Guide",
    "description": "How to apply to Japanese universities from Bangladesh in 2026: direct applications, EJU, English programmes, MEXT routes, documents, fees and offers."
  }
];
const FAQS = [
  {
    "q": "How long is a bachelor's in Japan?",
    "a": "Usually four years; medicine and some fields are longer."
  },
  {
    "q": "Can I study a bachelor's in English?",
    "a": "Yes at selected universities, but choices are limited."
  },
  {
    "q": "Is HSC science required for engineering?",
    "a": "Usually science subjects, especially maths and physics."
  },
  {
    "q": "Can I work during a bachelor's?",
    "a": "Yes with permission, up to 28 hours a week."
  },
  {
    "q": "Is a scholarship available for bachelor's?",
    "a": "MEXT undergraduate and some university awards exist."
  },
  {
    "q": "Can I transfer credits from Bangladesh?",
    "a": "Sometimes at the university's discretion."
  },
  {
    "q": "Do I need Japanese for an English programme?",
    "a": "Not for classes, but it helps greatly in daily life."
  },
  {
    "q": "When does the academic year start?",
    "a": "April for most universities; October for some programmes."
  }
];
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.flyzan.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Study",
          "item": "https://www.flyzan.com/study"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Japan",
          "item": "https://www.flyzan.com/study-abroad/japan"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Bachelor's Degrees",
          "item": "https://www.flyzan.com/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Bachelor's Degree in Japan for Bangladeshi Students (2026)",
      "description": "Bachelor's degrees in Japan for Bangladeshi students in 2026: Japanese and English-taught options, entry requirements, fees in BDT and how to apply after HSC.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students",
      "keywords": "bachelor in Japan, Japan undergraduate Bangladeshi students, BSc Japan English, study Japan after HSC",
      "author": {
        "@type": "Organization",
        "name": "Flyzan Holidays"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Flyzan Holidays",
        "url": "https://www.flyzan.com"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long is a bachelor's in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually four years; medicine and some fields are longer."
          }
        },
        {
          "@type": "Question",
          "name": "Can I study a bachelor's in English?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes at selected universities, but choices are limited."
          }
        },
        {
          "@type": "Question",
          "name": "Is HSC science required for engineering?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually science subjects, especially maths and physics."
          }
        },
        {
          "@type": "Question",
          "name": "Can I work during a bachelor's?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes with permission, up to 28 hours a week."
          }
        },
        {
          "@type": "Question",
          "name": "Is a scholarship available for bachelor's?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MEXT undergraduate and some university awards exist."
          }
        },
        {
          "@type": "Question",
          "name": "Can I transfer credits from Bangladesh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sometimes at the university's discretion."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need Japanese for an English programme?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not for classes, but it helps greatly in daily life."
          }
        },
        {
          "@type": "Question",
          "name": "When does the academic year start?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "April for most universities; October for some programmes."
          }
        }
      ]
    }
  ]
};

const linkClass = 'text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover';

export default function Page() {
  const whatsapp = `https://wa.me/${AGENCY.phone.replace(/\D/g, '')}`;
  return (
    <main id="main" className="bg-alt text-fg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      <nav aria-label="Breadcrumb" className="border-b border-line bg-card">
        <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-sm text-muted">
          {BREADCRUMBS.map((b, i) => (
            <li key={b.href} className="flex items-center gap-2">
              {i === BREADCRUMBS.length - 1 ? (
                <span aria-current="page" className="font-semibold text-fg">{b.name}</span>
              ) : (
                <Link href={b.href} className="hover:text-link hover:underline">{b.name}</Link>
              )}
              {i < BREADCRUMBS.length - 1 && <span aria-hidden="true">/</span>}
            </li>
          ))}
        </ol>
      </nav>

      <header className="bg-secondary text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
          <span className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">Study in Japan 2026</span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Bachelor&apos;s Degree in Japan for Bangladeshi Students (2026)</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">Four-year bachelor&apos;s programmes are open after HSC, but language and exams decide your route.</p>
          <p className="mt-3 text-sm text-white/60">By {AGENCY.name} counseling team &middot; Updated <time dateTime="2026-11-22">November 2026</time></p>
        </div>
      </header>

      <div className="mx-auto grid grid-cols-[minmax(0,1fr)] max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-[calc(var(--header-h)+1rem)] lg:self-start" aria-label="All Study in Japan guides">
          <details className="rounded-xl border border-line bg-card p-3 shadow-sm lg:open:block" open>
            <summary className="cursor-pointer list-none rounded-lg bg-secondary px-4 py-3 text-sm font-bold text-white lg:pointer-events-none">Browse all 64 Japan guides</summary>
            <div className="mt-3 max-h-[70vh] overflow-y-auto">
              {NAV.map((g) => (
                <details key={g.label} className="mb-1" open={g.pages.some((p) => p.href === PAGE_HREF)}>
                  <summary className="cursor-pointer rounded-md px-2 py-2 text-sm font-bold text-fg hover:bg-brand/12">{g.label} ({g.pages.length})</summary>
                  <ul className="mb-2 ml-2 border-l border-line pl-2">
                    {g.pages.map((p) => (
                      <li key={p.href}>
                        <Link
                          href={p.href}
                          aria-current={p.href === PAGE_HREF ? 'page' : undefined}
                          className={`block rounded-md px-2 py-1.5 text-sm ${p.href === PAGE_HREF ? 'bg-brand font-bold text-white' : 'text-fg/80 hover:bg-brand/12 hover:text-link'}`}
                        >
                          {p.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </details>
        </aside>

        <div>
          <section aria-labelledby="takeaways-heading" className="rounded-xl border-l-4 border-accent bg-card p-5 shadow-sm">
            <h2 id="takeaways-heading" className="text-lg font-bold text-fg">Key takeaways</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Standard bachelor&apos;s programmes last four years; medicine and some others last six.</li><li>Japanese-taught programmes need high Japanese proficiency, often JLPT N2.</li><li>English-taught undergraduate programmes exist but are limited.</li><li>Public universities cost much less than private ones.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#routes-into-a-bachelor-s" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Routes into a bachelor&apos;s</a></li><li><a href="#popular-bachelor-s-fields" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Popular bachelor&apos;s fields</a></li><li><a href="#cost-snapshot" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Cost snapshot</a></li><li><a href="#how-to-apply" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How to apply</a></li><li><a href="#first-year-tips" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">First-year tips</a></li><li><a href="#choosing-between-japanese-taught-and-english-taught" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Choosing between Japanese-taught and English-taught</a></li></ol>
          </nav>

          <article>
<section id="routes-into-a-bachelor-s" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Routes into a bachelor&apos;s</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Route</th><th scope="col" className="px-3 py-2 text-left font-bold">Requirement</th><th scope="col" className="px-3 py-2 text-left font-bold">Note</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Japanese-taught programme</td><td className="px-3 py-2 align-top">JLPT N2 or equivalent plus EJU or university exam</td><td className="px-3 py-2 align-top">Most programmes</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">English-taught programme</td><td className="px-3 py-2 align-top">IELTS/TOEFL, sometimes SAT/EJU</td><td className="px-3 py-2 align-top">Fewer programmes; competitive</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Language school then university</td><td className="px-3 py-2 align-top">A1 Japanese to enter language school, then N2 for entry</td><td className="px-3 py-2 align-top">Takes about 1.5–2 years before degree</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">MEXT undergraduate</td><td className="px-3 py-2 align-top">Embassy recommendation; includes Japanese training</td><td className="px-3 py-2 align-top">Highly competitive</td></tr></tbody></table></div>
</section>
<section id="popular-bachelor-s-fields" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Popular bachelor&apos;s fields</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Engineering and information technology.</li><li>Business, economics and international studies.</li><li>Natural sciences and agriculture.</li><li>Design and architecture.</li></ul><p className="mt-4 leading-7 text-fg/80">See <Link href="/study-abroad/japan/cse-and-it-courses-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">CSE and IT</Link>, <Link href="/study-abroad/japan/engineering-courses-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">engineering</Link> and <Link href="/study-abroad/japan/mba-and-business-degrees-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">business</Link>.</p>
</section>
<section id="cost-snapshot" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Cost snapshot</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Item</th><th scope="col" className="px-3 py-2 text-left font-bold">JPY (per year)</th><th scope="col" className="px-3 py-2 text-left font-bold">BDT approx. (per year)</th><th scope="col" className="px-3 py-2 text-left font-bold">What to check</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Tuition at public university</td><td className="px-3 py-2 align-top">JPY 540,000 – 650,000</td><td className="px-3 py-2 align-top">Tk 4,32,000 – 5,20,000</td><td className="px-3 py-2 align-top">Plus admission fee in year one</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Tuition at private university</td><td className="px-3 py-2 align-top">JPY 1,000,000 – 1,800,000</td><td className="px-3 py-2 align-top">Tk 8,00,000 – 14,40,000</td><td className="px-3 py-2 align-top">Varies by field</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Living (12 months)</td><td className="px-3 py-2 align-top">JPY 1,080,000 – 1,800,000</td><td className="px-3 py-2 align-top">Tk 8,64,000 – 14,40,000</td><td className="px-3 py-2 align-top">City dependent</td></tr></tbody></table></div><p className="mt-5 rounded-lg border-l-4 border-accent bg-accent/10 p-4 text-sm leading-6 text-fg/80">Figures use assumed rates of 1 JPY = about Tk 0.80 (roughly USD 1 = JPY 150) and are indicative planning estimates for 2026–2027, based on published university pages and Japanese official guidance. Fees, funds rules and exchange rates change, so always confirm with the school, the Immigration Services Agency of Japan (moj.go.jp/isa), the Embassy of Japan in Dhaka and an Flyzan Holidays counselor before paying anything.</p>
</section>
<section id="how-to-apply" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How to apply</h2>
<p className="mt-4 leading-7 text-fg/80">Follow the <Link href="/study-abroad/japan/how-to-apply-to-japanese-universities" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">application guide</Link>, consider <Link href="/study-abroad/japan/eju-exam-for-japanese-universities" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">EJU</Link> and the <Link href="/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">MEXT route</Link>. If you need Japanese first, see <Link href="/study-abroad/japan/japanese-language-schools-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">language schools</Link>.</p>
</section>
<section id="first-year-tips" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">First-year tips</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Attend orientation and register with the international office.</li><li>Learn the credit and attendance rules.</li><li>Join study groups and Japanese classes.</li><li>Keep your residence card and insurance up to date.</li></ul>
</section>
<section id="choosing-between-japanese-taught-and-english-taught" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Choosing between Japanese-taught and English-taught</h2>
<p className="mt-4 leading-7 text-fg/80">Japanese-taught programmes offer more choice and often lower fees but need N2-level Japanese. English-taught programmes are fewer but remove the language barrier at admission. Whichever you choose, plan to study Japanese for daily life and jobs.</p>
</section>
          </article>

          <section className="mt-12" aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="text-xl font-bold text-fg">Official sources to verify before you pay or apply</h2>
            <ul className="mt-3 list-disc space-y-1 pl-6 text-sm leading-6 text-fg/80"><li><a href="https://www.studyinjapan.go.jp/en/" target="_blank" rel="noopener noreferrer" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Study in Japan – official portal (JASSO)</a></li><li><a href="https://www.bd.emb-japan.go.jp/en/visa/visainfohowto.html" target="_blank" rel="noopener noreferrer" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Embassy of Japan in Bangladesh – visa information</a></li><li><a href="https://www.moj.go.jp/isa/" target="_blank" rel="noopener noreferrer" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Immigration Services Agency of Japan</a></li><li><a href="https://visa.vfsglobal.com/bgd/en/jpn" target="_blank" rel="noopener noreferrer" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">VFS Global – Japan visa application centre, Dhaka</a></li><li><a href="https://www.bd.emb-japan.go.jp/itpr_en/scholarshipnotice.html" target="_blank" rel="noopener noreferrer" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Embassy of Japan in Bangladesh – scholarships (MEXT)</a></li></ul>
            <p className="mt-3 text-sm leading-6 text-muted">Flyzan Holidays is a counseling service, not a government body, and cannot guarantee admission, a scholarship or a visa. Rules and fees change; the official sources above always override this page.</p>
          </section>

          <section className="mt-14" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-bold text-fg">Frequently Asked Questions</h2>
            <div className="mt-5 divide-y divide-line rounded-xl border border-line bg-card">
              {FAQS.map((f, i) => (
                <details key={f.q} className="group px-5 py-4" open={i === 0}>
                  <summary className="cursor-pointer list-none font-semibold text-fg"><h3 className="inline text-base font-semibold">{f.q}</h3></summary>
                  <p className="mt-3 leading-7 text-fg/80">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="related-heading" className="mt-14">
            <h2 id="related-heading" className="text-2xl font-bold text-fg">Related Japan Study Guides</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {RELATED.map((r) => (
                <Link key={r.href} href={r.href} className="rounded-xl border border-line bg-card p-5 shadow-sm transition hover:border-accent hover:shadow-md">
                  <h3 className="text-lg font-bold text-fg">{r.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{r.description}</p>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-14 rounded-2xl bg-secondary p-6 text-white shadow-lg sm:p-8" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="text-2xl font-bold">Talk to {AGENCY.name} About Studying in Japan</h2>
            <p className="mt-3 max-w-2xl leading-7 text-white/85">Get a free profile review, university and scholarship shortlist, visa guidance and a realistic budget in BDT. Walk in at our Dhaka desk or apply online from anywhere in Bangladesh.</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-lg bg-brand px-6 py-3 font-bold text-white transition hover:bg-accent-strong">Book Free Counseling with Flyzan Holidays</a>
            <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
              <li><a href={`tel:${AGENCY.phone}`} className="hover:underline">Call / WhatsApp: {AGENCY.phone}</a></li>
              <li><a href={`mailto:${AGENCY.email}`} className="hover:underline">{AGENCY.email}</a></li>
              <li>{AGENCY.address}</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
