import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Admission Requirements in Japan for Bangladeshis 2026"
  },
  "description": "Admission requirements for Japanese universities in 2026 for Bangladeshi students: HSC, bachelor's, language tests, EJU, entrance exams and documents.",
  "keywords": [
    "admission requirements Japan",
    "Japan university eligibility Bangladesh",
    "HSC Japan bachelor"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Admission Requirements in Japan for Bangladeshis 2026",
    "description": "Admission requirements for Japanese universities in 2026 for Bangladeshi students: HSC, bachelor's, language tests, EJU, entrance exams and documents.",
    "url": "https://www.flyzan.com/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Admission Requirements in Japan for Bangladeshis 2026"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Admission Requirements in Japan for Bangladeshis 2026",
    "description": "Admission requirements for Japanese universities in 2026 for Bangladeshi students: HSC, bachelor's, language tests, EJU, entrance exams and documents.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "Admission Requirements", "href": "/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students"}];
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
    "href": "/study-abroad/japan/how-to-apply-to-japanese-universities",
    "title": "How to Apply to Japanese Universities from Bangladesh: Step-by-Step Guide",
    "description": "How to apply to Japanese universities from Bangladesh in 2026: direct applications, EJU, English programmes, MEXT routes, documents, fees and offers."
  },
  {
    "href": "/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students",
    "title": "Japanese Language Requirements for Bangladeshi Students: JLPT, JFT-Basic and A1",
    "description": "Japanese language requirements for Bangladeshi students in 2026: JLPT N5, JFT-Basic A1, N2 for universities, test options and study tips."
  },
  {
    "href": "/study-abroad/japan/eju-exam-for-japanese-universities",
    "title": "EJU (Examination for Japanese University Admission) for Bangladeshi Students",
    "description": "EJU exam guide for Bangladeshi students in 2026: subjects, dates, how to register, scores, English options and how universities use it."
  },
  {
    "href": "/study-abroad/japan/japan-intake-dates",
    "title": "Japan Intake Dates and Application Deadlines (2026–2027)",
    "description": "Japan intake dates and deadlines for Bangladeshi students: April and October intakes, language school intakes, COE windows and scholarship timing."
  }
];
const FAQS = [
  {
    "q": "What GPA do I need for Japan?",
    "a": "There is no universal GPA; competitive programmes expect top grades."
  },
  {
    "q": "Is HSC enough for a bachelor's in Japan?",
    "a": "HSC satisfies the 12-year requirement, but you also need language and exam requirements."
  },
  {
    "q": "Do I need work experience for a master's?",
    "a": "Usually no, but research experience helps."
  },
  {
    "q": "Are entrance exams compulsory?",
    "a": "Most universities use EJU or their own exams."
  },
  {
    "q": "Can I apply to more than one university?",
    "a": "Yes, but track deadlines and fees."
  },
  {
    "q": "Do I need to attest my documents?",
    "a": "Often yes. Follow the school's instructions."
  },
  {
    "q": "When do applications open?",
    "a": "Many open in autumn for April entry; MEXT and university recommendation calls vary."
  },
  {
    "q": "Do I need a supervisor for graduate school?",
    "a": "Usually yes, contact professors early."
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
          "name": "Admission Requirements",
          "item": "https://www.flyzan.com/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Admission Requirements in Japan for Bangladeshi Students (2026)",
      "description": "Admission requirements for Japanese universities in 2026 for Bangladeshi students: HSC, bachelor's, language tests, EJU, entrance exams and documents.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students",
      "keywords": "admission requirements Japan, Japan university eligibility Bangladesh, HSC Japan bachelor",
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
          "name": "What GPA do I need for Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no universal GPA; competitive programmes expect top grades."
          }
        },
        {
          "@type": "Question",
          "name": "Is HSC enough for a bachelor's in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "HSC satisfies the 12-year requirement, but you also need language and exam requirements."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need work experience for a master's?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually no, but research experience helps."
          }
        },
        {
          "@type": "Question",
          "name": "Are entrance exams compulsory?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most universities use EJU or their own exams."
          }
        },
        {
          "@type": "Question",
          "name": "Can I apply to more than one university?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, but track deadlines and fees."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to attest my documents?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often yes. Follow the school's instructions."
          }
        },
        {
          "@type": "Question",
          "name": "When do applications open?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many open in autumn for April entry; MEXT and university recommendation calls vary."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a supervisor for graduate school?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually yes, contact professors early."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Admission Requirements in Japan for Bangladeshi Students (2026)</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">What Japanese universities and language schools typically ask for at each level.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Bachelor&apos;s entry needs 12 years of schooling, which HSC satisfies.</li><li>Language schools require A1-level Japanese proof from Bangladeshi applicants since August 2026.</li><li>Universities ask for JLPT, EJU, English tests or entrance exams depending on the programme.</li><li>Each university publishes its own guidelines.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#typical-requirements-by-level" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Typical requirements by level</a></li><li><a href="#documents-commonly-requested" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Documents commonly requested</a></li><li><a href="#entrance-exams-and-interviews" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Entrance exams and interviews</a></li><li><a href="#special-cases" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Special cases</a></li><li><a href="#subject-requirements-by-field" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Subject requirements by field</a></li><li><a href="#how-to-read-a-university-guide" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How to read a university guide</a></li></ol>
          </nav>

          <article>
<section id="typical-requirements-by-level" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Typical requirements by level</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Level</th><th scope="col" className="px-3 py-2 text-left font-bold">Academic requirement</th><th scope="col" className="px-3 py-2 text-left font-bold">Other requirements</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Japanese language school</td><td className="px-3 py-2 align-top">HSC or equivalent (12 years)</td><td className="px-3 py-2 align-top">A1 Japanese proof (JLPT N5 / JFT-Basic A1 or listed tests), study plan, financial proof</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Bachelor&apos;s</td><td className="px-3 py-2 align-top">HSC with required subjects</td><td className="px-3 py-2 align-top">EJU or university exam, JLPT N2 for Japanese programmes or IELTS for English ones</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Master&apos;s</td><td className="px-3 py-2 align-top">Bachelor&apos;s degree</td><td className="px-3 py-2 align-top">Research plan, supervisor, language proof, exams or interview</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">PhD</td><td className="px-3 py-2 align-top">Master&apos;s degree</td><td className="px-3 py-2 align-top">Research proposal, supervisor, publications</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Vocational college</td><td className="px-3 py-2 align-top">HSC</td><td className="px-3 py-2 align-top">Often Japanese proficiency and interview</td></tr></tbody></table></div>
</section>
<section id="documents-commonly-requested" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Documents commonly requested</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>SSC, HSC, bachelor&apos;s certificates and transcripts.</li><li>Passport copy.</li><li>Language test results.</li><li>Study plan or statement, see <Link href="/study-abroad/japan/sop-and-study-plan-for-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study plan guide</Link>.</li><li>Recommendation letters.</li><li>Financial proof, see <Link href="/study-abroad/japan/financial-proof-requirements-for-japan-student-visa" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">financial proof</Link>.</li></ul><p className="mt-4 leading-7 text-fg/80">See the <Link href="/study-abroad/japan/japan-student-documents-checklist" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">full documents checklist</Link>.</p>
</section>
<section id="entrance-exams-and-interviews" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Entrance exams and interviews</h2>
<p className="mt-4 leading-7 text-fg/80">Universities may use EJU scores, their own exams, interviews or document screening. See <Link href="/study-abroad/japan/eju-exam-for-japanese-universities" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">EJU exam guide</Link> and <Link href="/study-abroad/japan/how-to-apply-to-japanese-universities" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">application guide</Link>.</p>
</section>
<section id="special-cases" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Special cases</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>SSC only: see <Link href="/study-abroad/japan/study-in-japan-after-ssc" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">after SSC</Link>.</li><li>Diploma holders: see <Link href="/study-abroad/japan/study-in-japan-after-diploma" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">after diploma</Link>.</li><li>Study gap: see <Link href="/study-abroad/japan/study-gap-and-japan-student-visa" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study gap guide</Link>.</li><li>Language route: see <Link href="/study-abroad/japan/japanese-language-schools-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">language schools</Link>.</li></ul>
</section>
<section id="subject-requirements-by-field" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Subject requirements by field</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Field</th><th scope="col" className="px-3 py-2 text-left font-bold">Subjects usually expected</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Engineering and IT</td><td className="px-3 py-2 align-top">Mathematics, physics</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Medicine and life sciences</td><td className="px-3 py-2 align-top">Biology and chemistry</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Business and economics</td><td className="px-3 py-2 align-top">Mathematics or business background</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Arts and design</td><td className="px-3 py-2 align-top">Portfolio and practical test</td></tr></tbody></table></div>
</section>
<section id="how-to-read-a-university-guide" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How to read a university guide</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Eligibility and required exams.</li><li>Application period and fee.</li><li>Tuition and scholarships.</li><li>Language of instruction.</li><li>Contact for international admissions.</li></ul>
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
