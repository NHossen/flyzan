import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/top-universities-in-japan';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Top Universities in Japan for International Students 2026"
  },
  "description": "Top universities in Japan for Bangladeshi students in 2026: Tokyo, Kyoto, Osaka, Tohoku, Nagoya, Waseda, Keio and Institute of Science Tokyo.",
  "keywords": [
    "top universities in Japan",
    "best universities in Japan for international students",
    "University of Tokyo Kyoto Osaka Tohoku"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/top-universities-in-japan"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Top Universities in Japan for International Students 2026",
    "description": "Top universities in Japan for Bangladeshi students in 2026: Tokyo, Kyoto, Osaka, Tohoku, Nagoya, Waseda, Keio and Institute of Science Tokyo.",
    "url": "https://www.flyzan.com/study-abroad/japan/top-universities-in-japan",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Top Universities in Japan for International Students 2026"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Top Universities in Japan for International Students 2026",
    "description": "Top universities in Japan for Bangladeshi students in 2026: Tokyo, Kyoto, Osaka, Tohoku, Nagoya, Waseda, Keio and Institute of Science Tokyo.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "Top Universities", "href": "/study-abroad/japan/top-universities-in-japan"}];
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
    "href": "/study-abroad/japan/affordable-universities-in-japan",
    "title": "Affordable Universities in Japan for Bangladeshi Students",
    "description": "How to find affordable universities in Japan in 2026: national and public universities, regional cities, tuition reductions and hidden costs for Bangladeshis."
  },
  {
    "href": "/study-abroad/japan/national-vs-private-universities-in-japan",
    "title": "National vs Private Universities in Japan: Fees, Entry and Recognition",
    "description": "National, public and private universities in Japan explained for Bangladeshi students: tuition, admission, scholarships and visa considerations."
  },
  {
    "href": "/study-abroad/japan/english-taught-programs-in-japan",
    "title": "English-Taught Degree Programs in Japan for Bangladeshi Students",
    "description": "English-taught degree programs in Japan in 2026 for Bangladeshi students: universities, undergraduate and graduate options, requirements and scholarships."
  },
  {
    "href": "/study-abroad/japan/cse-and-it-courses-in-japan",
    "title": "CSE and IT Courses in Japan for Bangladeshi Students",
    "description": "CSE and IT courses in Japan for Bangladeshi students in 2026: computer science, AI and engineering programmes, English tracks, fees and careers."
  }
];
const FAQS = [
  {
    "q": "Which is the best university in Japan?",
    "a": "There is no single best. The University of Tokyo and Kyoto University are most famous; fit depends on your field."
  },
  {
    "q": "Which Japanese university is best for IT?",
    "a": "Several, including the University of Tokyo, Institute of Science Tokyo, Osaka University and Waseda; compare programmes."
  },
  {
    "q": "Is it hard to get into top universities?",
    "a": "Yes, they are very competitive."
  },
  {
    "q": "Do I need Japanese for top universities?",
    "a": "Many programmes are in Japanese, but some are in English."
  },
  {
    "q": "Do rankings matter for visas?",
    "a": "No, but genuine study intent and a recognised school do."
  },
  {
    "q": "Can I switch universities after arriving?",
    "a": "Possible but needs approval and may affect your status."
  },
  {
    "q": "Are Japanese degrees recognised in Bangladesh?",
    "a": "Generally yes for general study; regulated professions have specific rules."
  },
  {
    "q": "Is Waseda or Keio better than national universities?",
    "a": "It depends on field and cost; they are strong but more expensive."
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
          "name": "Top Universities",
          "item": "https://www.flyzan.com/study-abroad/japan/top-universities-in-japan"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Top Universities in Japan for Bangladeshi Students (2026)",
      "description": "Top universities in Japan for Bangladeshi students in 2026: Tokyo, Kyoto, Osaka, Tohoku, Nagoya, Waseda, Keio and Institute of Science Tokyo.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/top-universities-in-japan",
      "keywords": "top universities in Japan, best universities in Japan for international students, University of Tokyo Kyoto Osaka Tohoku",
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
          "name": "Which is the best university in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no single best. The University of Tokyo and Kyoto University are most famous; fit depends on your field."
          }
        },
        {
          "@type": "Question",
          "name": "Which Japanese university is best for IT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Several, including the University of Tokyo, Institute of Science Tokyo, Osaka University and Waseda; compare programmes."
          }
        },
        {
          "@type": "Question",
          "name": "Is it hard to get into top universities?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, they are very competitive."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need Japanese for top universities?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many programmes are in Japanese, but some are in English."
          }
        },
        {
          "@type": "Question",
          "name": "Do rankings matter for visas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, but genuine study intent and a recognised school do."
          }
        },
        {
          "@type": "Question",
          "name": "Can I switch universities after arriving?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Possible but needs approval and may affect your status."
          }
        },
        {
          "@type": "Question",
          "name": "Are Japanese degrees recognised in Bangladesh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally yes for general study; regulated professions have specific rules."
          }
        },
        {
          "@type": "Question",
          "name": "Is Waseda or Keio better than national universities?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on field and cost; they are strong but more expensive."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Top Universities in Japan for Bangladeshi Students (2026)</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">A strengths-based guide to the Japanese universities Bangladeshi students apply to most.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Choose by programme, language of instruction and cost, not only by rank.</li><li>Top national universities are research-focused and competitive.</li><li>Private universities such as Waseda and Keio attract many international students.</li><li>English-taught options exist at many leading universities.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#leading-universities-and-what-they-are-known-for" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Leading universities and what they are known for</a></li><li><a href="#how-to-choose" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How to choose</a></li><li><a href="#programme-shortlists" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Programme shortlists</a></li><li><a href="#national-public-and-private-institutions" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">National, public and private institutions</a></li><li><a href="#matching-universities-to-goals" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Matching universities to goals</a></li><li><a href="#questions-to-ask-before-applying" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Questions to ask before applying</a></li></ol>
          </nav>

          <article>
<section id="leading-universities-and-what-they-are-known-for" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Leading universities and what they are known for</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">University</th><th scope="col" className="px-3 py-2 text-left font-bold">City</th><th scope="col" className="px-3 py-2 text-left font-bold">Known for</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">University of Tokyo</td><td className="px-3 py-2 align-top">Tokyo</td><td className="px-3 py-2 align-top">Research in all fields; competitive; English undergraduate programmes</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Kyoto University</td><td className="px-3 py-2 align-top">Kyoto</td><td className="px-3 py-2 align-top">Science, engineering, humanities, strong research culture</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Osaka University</td><td className="px-3 py-2 align-top">Osaka</td><td className="px-3 py-2 align-top">Engineering, medicine, sciences</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Tohoku University</td><td className="px-3 py-2 align-top">Sendai</td><td className="px-3 py-2 align-top">Materials science, engineering, strong international programmes</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Nagoya University</td><td className="px-3 py-2 align-top">Nagoya</td><td className="px-3 py-2 align-top">Sciences, engineering, automotive links</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Kyushu University</td><td className="px-3 py-2 align-top">Fukuoka</td><td className="px-3 py-2 align-top">Engineering, agriculture, sciences</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Hokkaido University</td><td className="px-3 py-2 align-top">Sapporo</td><td className="px-3 py-2 align-top">Agriculture, environment, sciences</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Institute of Science Tokyo</td><td className="px-3 py-2 align-top">Tokyo</td><td className="px-3 py-2 align-top">Science and technology, formed by a merger of Tokyo Tech and Tokyo Medical and Dental University</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Waseda University</td><td className="px-3 py-2 align-top">Tokyo</td><td className="px-3 py-2 align-top">Private; social sciences, business, engineering, many international students</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Keio University</td><td className="px-3 py-2 align-top">Tokyo</td><td className="px-3 py-2 align-top">Private; business, economics, medicine</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Ritsumeikan Asia Pacific University</td><td className="px-3 py-2 align-top">Beppu</td><td className="px-3 py-2 align-top">Private; international environment, English and Japanese programmes</td></tr></tbody></table></div><p className="mt-4 leading-7 text-fg/80">This list is indicative, not a ranking. Offerings change yearly. Verify on each university site and on the official Study in Japan portal.</p>
</section>
<section id="how-to-choose" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How to choose</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Pick the programme first, then the university and city.</li><li>Check whether it is taught in Japanese or English.</li><li>Compare costs with <Link href="/study-abroad/japan/affordable-universities-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">affordable universities</Link>.</li><li>Check scholarships, see <Link href="/study-abroad/japan/scholarships-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">scholarships overview</Link>.</li></ul>
</section>
<section id="programme-shortlists" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Programme shortlists</h2>
<p className="mt-4 leading-7 text-fg/80">For computing, read <Link href="/study-abroad/japan/cse-and-it-courses-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">CSE and IT</Link>; for engineering, <Link href="/study-abroad/japan/engineering-courses-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">engineering</Link>; for business, <Link href="/study-abroad/japan/mba-and-business-degrees-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">MBA and business</Link>; for research, <Link href="/study-abroad/japan/masters-and-phd-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">master&apos;s and PhD</Link>.</p>
</section>
<section id="national-public-and-private-institutions" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">National, public and private institutions</h2>
<p className="mt-4 leading-7 text-fg/80">See <Link href="/study-abroad/japan/national-vs-private-universities-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">national vs private universities</Link> to understand fees and entry.</p>
</section>
<section id="matching-universities-to-goals" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Matching universities to goals</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Goal</th><th scope="col" className="px-3 py-2 text-left font-bold">Universities to examine</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Research and sciences</td><td className="px-3 py-2 align-top">University of Tokyo, Kyoto University, Tohoku University</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Engineering and technology</td><td className="px-3 py-2 align-top">Institute of Science Tokyo, Osaka University, Nagoya University</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Business and social sciences</td><td className="px-3 py-2 align-top">Waseda, Keio, Hitotsubashi</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">International campus experience</td><td className="px-3 py-2 align-top">Ritsumeikan APU, ICU</td></tr></tbody></table></div>
</section>
<section id="questions-to-ask-before-applying" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Questions to ask before applying</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>How many English-taught places are available?</li><li>What are graduation and employment outcomes?</li><li>Are internships built in?</li><li>Is housing available for international students?</li><li>Is the degree recognised for my intended career?</li></ul>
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
