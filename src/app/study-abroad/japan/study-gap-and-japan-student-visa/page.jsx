import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/study-gap-and-japan-student-visa';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Study Gap and Japan Student Visa 2026 | Flyzan"
  },
  "description": "Study gap and Japan in 2026: how schools and immigration officers view gaps, what explanations work and how Bangladeshi students can prepare.",
  "keywords": [
    "study gap Japan",
    "Japan student visa gap",
    "Japan language school study gap Bangladesh"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/study-gap-and-japan-student-visa"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Study Gap and Japan Student Visa 2026 | Flyzan",
    "description": "Study gap and Japan in 2026: how schools and immigration officers view gaps, what explanations work and how Bangladeshi students can prepare.",
    "url": "https://www.flyzan.com/study-abroad/japan/study-gap-and-japan-student-visa",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Study Gap and Japan Student Visa 2026 | Flyzan"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Study Gap and Japan Student Visa 2026 | Flyzan",
    "description": "Study gap and Japan in 2026: how schools and immigration officers view gaps, what explanations work and how Bangladeshi students can prepare.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "Study Gap & Japan Visa", "href": "/study-abroad/japan/study-gap-and-japan-student-visa"}];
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
    "href": "/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students",
    "title": "Admission Requirements in Japan for Bangladeshi Students",
    "description": "Admission requirements for Japanese universities in 2026 for Bangladeshi students: HSC, bachelor's, language tests, EJU, entrance exams and documents."
  },
  {
    "href": "/study-abroad/japan/sop-and-study-plan-for-japan",
    "title": "SOP, Study Plan and Statement of Purpose for Japan: Structure, Tips and Mistakes",
    "description": "How to write an SOP, study plan or research plan for Japanese universities, MEXT and the COE application in 2026, with structure and common mistakes."
  },
  {
    "href": "/study-abroad/japan/japan-student-visa-refusal-reasons",
    "title": "Japan Student Visa and COE Refusal Reasons and How to Avoid Them",
    "description": "Common reasons Japan student visas and COEs are refused for Bangladeshi applicants in 2026, and how to prepare a stronger file or reapply."
  },
  {
    "href": "/study-abroad/japan/japanese-language-schools-in-japan",
    "title": "Japanese Language Schools in Japan for Bangladeshi Students",
    "description": "Japanese language schools in Japan for Bangladeshi students in 2026: costs, A1 requirement, COE, student visa screening and how to avoid risky agents."
  }
];
const FAQS = [
  {
    "q": "How many years of gap are accepted for Japan?",
    "a": "There is no fixed figure; shorter, well-explained gaps are safer."
  },
  {
    "q": "Can I explain a gap with a job?",
    "a": "Yes, with verifiable employment records."
  },
  {
    "q": "Will the Embassy ask about my gap?",
    "a": "Possibly; be ready to explain consistently."
  },
  {
    "q": "Can learning Japanese help?",
    "a": "Yes, it shows commitment and preparation."
  },
  {
    "q": "Should I hide a gap?",
    "a": "No. Explain honestly with evidence."
  },
  {
    "q": "Do language schools accept gaps?",
    "a": "Some do, but visa screening still applies."
  },
  {
    "q": "Can a gap affect scholarship chances?",
    "a": "It can if it lowers your academic profile; MEXT has age and grade criteria."
  },
  {
    "q": "Is a gap worse for English programmes?",
    "a": "Not necessarily, but documentation matters in every case."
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
          "name": "Study Gap & Japan Visa",
          "item": "https://www.flyzan.com/study-abroad/japan/study-gap-and-japan-student-visa"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Study Gap and the Japan Student Visa (2026): Honest Guide",
      "description": "Study gap and Japan in 2026: how schools and immigration officers view gaps, what explanations work and how Bangladeshi students can prepare.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/study-gap-and-japan-student-visa",
      "keywords": "study gap Japan, Japan student visa gap, Japan language school study gap Bangladesh",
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
          "name": "How many years of gap are accepted for Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no fixed figure; shorter, well-explained gaps are safer."
          }
        },
        {
          "@type": "Question",
          "name": "Can I explain a gap with a job?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, with verifiable employment records."
          }
        },
        {
          "@type": "Question",
          "name": "Will the Embassy ask about my gap?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Possibly; be ready to explain consistently."
          }
        },
        {
          "@type": "Question",
          "name": "Can learning Japanese help?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, it shows commitment and preparation."
          }
        },
        {
          "@type": "Question",
          "name": "Should I hide a gap?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Explain honestly with evidence."
          }
        },
        {
          "@type": "Question",
          "name": "Do language schools accept gaps?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Some do, but visa screening still applies."
          }
        },
        {
          "@type": "Question",
          "name": "Can a gap affect scholarship chances?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It can if it lowers your academic profile; MEXT has age and grade criteria."
          }
        },
        {
          "@type": "Question",
          "name": "Is a gap worse for English programmes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily, but documentation matters in every case."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Study Gap and the Japan Student Visa (2026): Honest Guide</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">Japanese immigration screening pays close attention to gaps, so documentation matters.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>A gap is not an automatic refusal, but unexplained gaps raise concern.</li><li>Document what you did: work, courses, family reasons, health.</li><li>Longer gaps need stronger evidence and a clear study plan.</li><li>Never submit forged documents.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#how-gaps-are-assessed" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How gaps are assessed</a></li><li><a href="#what-to-prepare" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">What to prepare</a></li><li><a href="#gap-length-and-risk" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Gap length and risk</a></li><li><a href="#japanese-study-during-a-gap" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japanese study during a gap</a></li><li><a href="#risks-to-avoid" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Risks to avoid</a></li><li><a href="#how-to-present-your-gap-in-the-study-plan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How to present your gap in the study plan</a></li><li><a href="#work-based-gaps" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Work-based gaps</a></li></ol>
          </nav>

          <article>
<section id="how-gaps-are-assessed" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How gaps are assessed</h2>
<p className="mt-4 leading-7 text-fg/80">Schools decide admission; the Immigration Services Agency and Embassy assess whether your study plan and finances are credible. A gap that is explained with consistent documents is easier to accept than a vague one.</p>
</section>
<section id="what-to-prepare" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">What to prepare</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>A timeline from your last qualification to today.</li><li>Employment letters, payslips or tax records.</li><li>Course certificates and Japanese study evidence.</li><li>Medical or family documents when relevant.</li><li>A study plan that links your gap to your chosen programme, see <Link href="/study-abroad/japan/sop-and-study-plan-for-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study plan guide</Link>.</li></ul>
</section>
<section id="gap-length-and-risk" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Gap length and risk</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Gap length</th><th scope="col" className="px-3 py-2 text-left font-bold">Typical risk level</th><th scope="col" className="px-3 py-2 text-left font-bold">What to do</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Up to 1 year</td><td className="px-3 py-2 align-top">Low</td><td className="px-3 py-2 align-top">Explain briefly</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">1–3 years</td><td className="px-3 py-2 align-top">Moderate</td><td className="px-3 py-2 align-top">Provide work or study evidence</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Over 3 years</td><td className="px-3 py-2 align-top">Higher</td><td className="px-3 py-2 align-top">Strong documents, relevant experience and clear plan</td></tr></tbody></table></div><p className="mt-5 rounded-lg border-l-4 border-accent bg-accent/10 p-4 text-sm leading-6 text-fg/80">This is Flyzan&apos;s general guidance, not an official rule.</p>
</section>
<section id="japanese-study-during-a-gap" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Japanese study during a gap</h2>
<p className="mt-4 leading-7 text-fg/80">Learning Japanese during a gap, with attendance records and test results, is one of the best ways to strengthen your file. See <Link href="/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japanese language requirements</Link>.</p>
</section>
<section id="risks-to-avoid" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Risks to avoid</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Forged experience letters or certificates.</li><li>Contradicting dates between documents.</li><li>Agents promising &quot;gap accepted guaranteed&quot;.</li><li>Ignoring the visa stage, see <Link href="/study-abroad/japan/japan-student-visa-refusal-reasons" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">refusal reasons</Link>.</li></ul>
</section>
<section id="how-to-present-your-gap-in-the-study-plan" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How to present your gap in the study plan</h2>
<ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-fg/80"><li>State the dates plainly.</li><li>Describe what you did, with evidence.</li><li>Explain what you learned.</li><li>Link the gap to your chosen programme.</li><li>Keep the tone professional.</li></ol>
</section>
<section id="work-based-gaps" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Work-based gaps</h2>
<p className="mt-4 leading-7 text-fg/80">Verifiable work experience in a related field makes a gap easier to explain. Provide contracts, payslips and employer letters that match the dates in your CV.</p>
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
