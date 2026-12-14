import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/study-in-japan-after-diploma';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Study in Japan After Diploma 2026 | Flyzan Holidays"
  },
  "description": "Study in Japan after a Bangladesh diploma in 2026: bachelor's entry, KOSEN, vocational colleges, recognition and visa tips for diploma holders.",
  "keywords": [
    "study in Japan after diploma",
    "diploma holders Japan",
    "Bangladesh diploma engineering Japan"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/study-in-japan-after-diploma"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Study in Japan After Diploma 2026 | Flyzan Holidays",
    "description": "Study in Japan after a Bangladesh diploma in 2026: bachelor's entry, KOSEN, vocational colleges, recognition and visa tips for diploma holders.",
    "url": "https://www.flyzan.com/study-abroad/japan/study-in-japan-after-diploma",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Study in Japan After Diploma 2026 | Flyzan Holidays"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Study in Japan After Diploma 2026 | Flyzan Holidays",
    "description": "Study in Japan after a Bangladesh diploma in 2026: bachelor's entry, KOSEN, vocational colleges, recognition and visa tips for diploma holders.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "After Diploma", "href": "/study-abroad/japan/study-in-japan-after-diploma"}];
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
    "href": "/study-abroad/japan/kosen-and-vocational-colleges-in-japan",
    "title": "KOSEN and Vocational Colleges (Senmon Gakko) in Japan for Bangladeshi Students",
    "description": "KOSEN technical colleges and vocational colleges in Japan for Bangladeshi students in 2026: entry, Japanese level, MEXT categories, costs and career paths."
  },
  {
    "href": "/study-abroad/japan/engineering-courses-in-japan",
    "title": "Engineering Courses in Japan for Bangladeshi Students",
    "description": "Engineering courses in Japan for Bangladeshi students in 2026: mechanical, electrical, civil and materials programmes, KOSEN, universities and fees."
  },
  {
    "href": "/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students",
    "title": "Bachelor's Degree in Japan for Bangladeshi Students",
    "description": "Bachelor's degrees in Japan for Bangladeshi students in 2026: Japanese and English-taught options, entry requirements, fees in BDT and how to apply after HSC."
  }
];
const FAQS = [
  {
    "q": "Can diploma holders study in Japan?",
    "a": "Often yes, subject to school rules and recognition."
  },
  {
    "q": "Will I get credit for my diploma?",
    "a": "Credit depends on the school."
  },
  {
    "q": "Is a diploma enough for a master's?",
    "a": "No. A master's needs a bachelor's degree."
  },
  {
    "q": "Which fields suit diploma holders?",
    "a": "Engineering, IT and applied technical programmes."
  },
  {
    "q": "Do I need HSC as well?",
    "a": "Some schools may ask for HSC in addition."
  },
  {
    "q": "Can I get MEXT with a diploma?",
    "a": "Check MEXT KOSEN or specialised categories and age limits."
  },
  {
    "q": "Is Japanese needed?",
    "a": "Usually yes for technical routes."
  },
  {
    "q": "How long will my bachelor's take?",
    "a": "It depends on credit recognition."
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
          "name": "After Diploma",
          "item": "https://www.flyzan.com/study-abroad/japan/study-in-japan-after-diploma"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Study in Japan After Diploma in Engineering (2026)",
      "description": "Study in Japan after a Bangladesh diploma in 2026: bachelor's entry, KOSEN, vocational colleges, recognition and visa tips for diploma holders.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/study-in-japan-after-diploma",
      "keywords": "study in Japan after diploma, diploma holders Japan, Bangladesh diploma engineering Japan",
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
          "name": "Can diploma holders study in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often yes, subject to school rules and recognition."
          }
        },
        {
          "@type": "Question",
          "name": "Will I get credit for my diploma?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Credit depends on the school."
          }
        },
        {
          "@type": "Question",
          "name": "Is a diploma enough for a master's?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A master's needs a bachelor's degree."
          }
        },
        {
          "@type": "Question",
          "name": "Which fields suit diploma holders?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Engineering, IT and applied technical programmes."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need HSC as well?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Some schools may ask for HSC in addition."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get MEXT with a diploma?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Check MEXT KOSEN or specialised categories and age limits."
          }
        },
        {
          "@type": "Question",
          "name": "Is Japanese needed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually yes for technical routes."
          }
        },
        {
          "@type": "Question",
          "name": "How long will my bachelor's take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on credit recognition."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Study in Japan After Diploma in Engineering (2026)</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">Diploma holders can aim at technical study in Japan, but recognition decides the route.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Four-year diploma holders may qualify for some bachelor&apos;s or vocational routes.</li><li>Recognition and subject match decide eligibility.</li><li>Admission is decided by each school.</li><li>Prepare transcripts, syllabus and practical records.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#how-a-diploma-is-viewed" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How a diploma is viewed</a></li><li><a href="#options-for-diploma-holders" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Options for diploma holders</a></li><li><a href="#documents-to-prepare" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Documents to prepare</a></li><li><a href="#visa-angle" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Visa angle</a></li><li><a href="#typical-diploma-pathways" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Typical diploma pathways</a></li><li><a href="#what-a-strong-diploma-application-includes" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">What a strong diploma application includes</a></li></ol>
          </nav>

          <article>
<section id="how-a-diploma-is-viewed" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How a diploma is viewed</h2>
<p className="mt-4 leading-7 text-fg/80">A four-year Diploma in Engineering is a technical qualification after SSC. Some Japanese schools may consider it for admission to vocational colleges or bachelor&apos;s programmes, but acceptance and credit transfer vary. See <Link href="/study-abroad/japan/degree-recognition-and-eligibility-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">degree recognition</Link>.</p>
</section>
<section id="options-for-diploma-holders" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Options for diploma holders</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Apply to a bachelor&apos;s programme in a related field.</li><li>Consider <Link href="/study-abroad/japan/kosen-and-vocational-colleges-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">vocational colleges</Link>.</li><li>Study Japanese in a <Link href="/study-abroad/japan/japanese-language-schools-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">language school</Link>.</li><li>Explore <Link href="/study-abroad/japan/engineering-courses-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">engineering</Link> and <Link href="/study-abroad/japan/cse-and-it-courses-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">CSE and IT</Link>.</li></ul>
</section>
<section id="documents-to-prepare" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Documents to prepare</h2>
<p className="mt-4 leading-7 text-fg/80">Prepare the diploma, transcripts, syllabus, SSC certificate, language test results and a study plan. See <Link href="/study-abroad/japan/japan-student-documents-checklist" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">documents checklist</Link>.</p>
</section>
<section id="visa-angle" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Visa angle</h2>
<p className="mt-4 leading-7 text-fg/80">Officers look for a logical academic path. Explain how your diploma leads to the chosen programme and show funds under <Link href="/study-abroad/japan/financial-proof-requirements-for-japan-student-visa" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">financial proof</Link>.</p>
</section>
<section id="typical-diploma-pathways" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Typical diploma pathways</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Diploma field</th><th scope="col" className="px-3 py-2 text-left font-bold">Likely Japanese match</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Computer technology</td><td className="px-3 py-2 align-top">Informatics, software, vocational IT programmes</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Electrical technology</td><td className="px-3 py-2 align-top">Electrical engineering, electronics</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Civil technology</td><td className="px-3 py-2 align-top">Civil engineering, construction</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Mechanical technology</td><td className="px-3 py-2 align-top">Mechanical engineering, manufacturing</td></tr></tbody></table></div>
</section>
<section id="what-a-strong-diploma-application-includes" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">What a strong diploma application includes</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Detailed transcripts with subjects and grades.</li><li>Syllabus summaries.</li><li>Project and workshop evidence.</li><li>Japanese or English proof.</li><li>A clear explanation of why you want further study in Japan.</li></ul>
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
