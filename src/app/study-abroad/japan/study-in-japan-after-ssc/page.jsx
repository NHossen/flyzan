import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/study-in-japan-after-ssc';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Study in Japan After SSC 2026 | Flyzan Holidays"
  },
  "description": "Can you study in Japan after SSC? Bangladeshi students in 2026: why SSC alone is not enough, HSC and KOSEN options, and next steps.",
  "keywords": [
    "study in Japan after SSC",
    "Japan after 10th grade",
    "Japan KOSEN Bangladesh"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/study-in-japan-after-ssc"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Study in Japan After SSC 2026 | Flyzan Holidays",
    "description": "Can you study in Japan after SSC? Bangladeshi students in 2026: why SSC alone is not enough, HSC and KOSEN options, and next steps.",
    "url": "https://www.flyzan.com/study-abroad/japan/study-in-japan-after-ssc",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Study in Japan After SSC 2026 | Flyzan Holidays"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Study in Japan After SSC 2026 | Flyzan Holidays",
    "description": "Can you study in Japan after SSC? Bangladeshi students in 2026: why SSC alone is not enough, HSC and KOSEN options, and next steps.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "After SSC", "href": "/study-abroad/japan/study-in-japan-after-ssc"}];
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
    "href": "/study-abroad/japan/study-in-japan-after-diploma",
    "title": "Study in Japan After Diploma in Engineering",
    "description": "Study in Japan after a Bangladesh diploma in 2026: bachelor's entry, KOSEN, vocational colleges, recognition and visa tips for diploma holders."
  },
  {
    "href": "/study-abroad/japan/kosen-and-vocational-colleges-in-japan",
    "title": "KOSEN and Vocational Colleges (Senmon Gakko) in Japan for Bangladeshi Students",
    "description": "KOSEN technical colleges and vocational colleges in Japan for Bangladeshi students in 2026: entry, Japanese level, MEXT categories, costs and career paths."
  },
  {
    "href": "/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students",
    "title": "Bachelor's Degree in Japan for Bangladeshi Students",
    "description": "Bachelor's degrees in Japan for Bangladeshi students in 2026: Japanese and English-taught options, entry requirements, fees in BDT and how to apply after HSC."
  },
  {
    "href": "/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students",
    "title": "Admission Requirements in Japan for Bangladeshi Students",
    "description": "Admission requirements for Japanese universities in 2026 for Bangladeshi students: HSC, bachelor's, language tests, EJU, entrance exams and documents."
  }
];
const FAQS = [
  {
    "q": "Can I go to Japan directly after SSC?",
    "a": "Normally no for university study; you need 12 years of schooling."
  },
  {
    "q": "Is there a KOSEN route?",
    "a": "MEXT has a KOSEN scholarship category with age limits; check the current guidelines."
  },
  {
    "q": "Can a diploma holder skip HSC?",
    "a": "Possibly for some programmes; confirm with the school."
  },
  {
    "q": "What if I only have SSC and a gap?",
    "a": "Complete further study first."
  },
  {
    "q": "Can I get MEXT after SSC?",
    "a": "MEXT KOSEN and specialised training categories may be options; check age and qualification rules."
  },
  {
    "q": "Which HSC subjects should I take?",
    "a": "Science for engineering and medicine; business or science for economics."
  },
  {
    "q": "Can I study Japanese after SSC?",
    "a": "Yes, language study is useful, but it does not replace the 12-year requirement."
  },
  {
    "q": "Is A-level accepted?",
    "a": "Generally yes if the school recognises it."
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
          "name": "After SSC",
          "item": "https://www.flyzan.com/study-abroad/japan/study-in-japan-after-ssc"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Study in Japan After SSC (2026): Pathway Options",
      "description": "Can you study in Japan after SSC? Bangladeshi students in 2026: why SSC alone is not enough, HSC and KOSEN options, and next steps.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/study-in-japan-after-ssc",
      "keywords": "study in Japan after SSC, Japan after 10th grade, Japan KOSEN Bangladesh",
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
          "name": "Can I go to Japan directly after SSC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Normally no for university study; you need 12 years of schooling."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a KOSEN route?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MEXT has a KOSEN scholarship category with age limits; check the current guidelines."
          }
        },
        {
          "@type": "Question",
          "name": "Can a diploma holder skip HSC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Possibly for some programmes; confirm with the school."
          }
        },
        {
          "@type": "Question",
          "name": "What if I only have SSC and a gap?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Complete further study first."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get MEXT after SSC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MEXT KOSEN and specialised training categories may be options; check age and qualification rules."
          }
        },
        {
          "@type": "Question",
          "name": "Which HSC subjects should I take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Science for engineering and medicine; business or science for economics."
          }
        },
        {
          "@type": "Question",
          "name": "Can I study Japanese after SSC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, language study is useful, but it does not replace the 12-year requirement."
          }
        },
        {
          "@type": "Question",
          "name": "Is A-level accepted?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally yes if the school recognises it."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Study in Japan After SSC (2026): Pathway Options</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">SSC alone is not enough for Japanese university study, but there are routes.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Japanese universities require 12 years of schooling, so HSC or equivalent is normally needed.</li><li>MEXT offers a KOSEN and specialised training college route, with age limits, for younger students.</li><li>Language schools also require 12 years of schooling in most cases.</li><li>Be cautious of agents promising direct entry after SSC.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#why-ssc-is-not-enough" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Why SSC is not enough</a></li><li><a href="#your-realistic-options" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Your realistic options</a></li><li><a href="#planning-while-finishing-hsc" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Planning while finishing HSC</a></li><li><a href="#what-to-avoid" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">What to avoid</a></li><li><a href="#a-sample-plan-from-ssc-to-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">A sample plan from SSC to Japan</a></li><li><a href="#why-not-rush" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Why not rush</a></li></ol>
          </nav>

          <article>
<section id="why-ssc-is-not-enough" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Why SSC is not enough</h2>
<p className="mt-4 leading-7 text-fg/80">SSC represents about ten years of schooling. Japanese universities and most language schools expect 12 years of school education, which in Bangladesh means HSC, A-levels or an accepted equivalent. See <Link href="/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">admission requirements</Link>.</p>
</section>
<section id="your-realistic-options" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Your realistic options</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Option</th><th scope="col" className="px-3 py-2 text-left font-bold">Suitable for</th><th scope="col" className="px-3 py-2 text-left font-bold">Note</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Finish HSC, then apply</td><td className="px-3 py-2 align-top">Most SSC students</td><td className="px-3 py-2 align-top">Cleanest route</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">KOSEN or technical routes</td><td className="px-3 py-2 align-top">Young technical students</td><td className="px-3 py-2 align-top">See <Link href="/study-abroad/japan/kosen-and-vocational-colleges-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">KOSEN and vocational</Link></td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Diploma in Engineering route</td><td className="px-3 py-2 align-top">Technical students</td><td className="px-3 py-2 align-top">See <Link href="/study-abroad/japan/study-in-japan-after-diploma" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">after diploma</Link></td></tr></tbody></table></div>
</section>
<section id="planning-while-finishing-hsc" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Planning while finishing HSC</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Choose subjects matching your target (science for engineering).</li><li>Start Japanese or English preparation early.</li><li>Research programmes through <Link href="/study-abroad/japan/top-universities-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">top universities</Link>.</li><li>Build a budget with <Link href="/study-abroad/japan/tuition-fees-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">tuition fees</Link>.</li></ul>
</section>
<section id="what-to-avoid" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">What to avoid</h2>
<p className="mt-4 leading-7 text-fg/80">Do not accept offers that skip academic requirements or ask for money before verification. See <Link href="/study-abroad/japan/student-visa-requirements-bangladesh" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">visa requirements</Link>.</p>
</section>
<section id="a-sample-plan-from-ssc-to-japan" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">A sample plan from SSC to Japan</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Stage</th><th scope="col" className="px-3 py-2 text-left font-bold">Action</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Year 1 of HSC</td><td className="px-3 py-2 align-top">Choose subjects and start Japanese basics</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Year 2 of HSC</td><td className="px-3 py-2 align-top">Prepare English, JLPT or JFT-Basic, and collect documents</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">After HSC</td><td className="px-3 py-2 align-top">Apply to universities, scholarships or language schools</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Admission</td><td className="px-3 py-2 align-top">COE and Student visa</td></tr></tbody></table></div>
</section>
<section id="why-not-rush" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Why not rush</h2>
<p className="mt-4 leading-7 text-fg/80">Completing HSC gives you a wider choice, better scholarship eligibility and a stronger visa file. Rushing into an unverified shortcut can lead to wasted fees and refusal. Use the time to build grades, language and a clear plan.</p>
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
