import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Japanese Language Requirements JLPT JFT-Basic 2026"
  },
  "description": "Japanese language requirements for Bangladeshi students in 2026: JLPT N5, JFT-Basic A1, N2 for universities, test options and study tips.",
  "keywords": [
    "JLPT N5 Japan visa",
    "JFT-Basic A1",
    "Japanese language requirement Japan",
    "JLPT N2 university"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Japanese Language Requirements JLPT JFT-Basic 2026",
    "description": "Japanese language requirements for Bangladeshi students in 2026: JLPT N5, JFT-Basic A1, N2 for universities, test options and study tips.",
    "url": "https://www.flyzan.com/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Japanese Language Requirements JLPT JFT-Basic 2026"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Japanese Language Requirements JLPT JFT-Basic 2026",
    "description": "Japanese language requirements for Bangladeshi students in 2026: JLPT N5, JFT-Basic A1, N2 for universities, test options and study tips.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "Japanese Language Requirements", "href": "/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students"}];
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
    "href": "/study-abroad/japan/japanese-language-schools-in-japan",
    "title": "Japanese Language Schools in Japan for Bangladeshi Students",
    "description": "Japanese language schools in Japan for Bangladeshi students in 2026: costs, A1 requirement, COE, student visa screening and how to avoid risky agents."
  },
  {
    "href": "/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students",
    "title": "Admission Requirements in Japan for Bangladeshi Students",
    "description": "Admission requirements for Japanese universities in 2026 for Bangladeshi students: HSC, bachelor's, language tests, EJU, entrance exams and documents."
  },
  {
    "href": "/study-abroad/japan/study-in-japan-in-english-without-japanese",
    "title": "Study in Japan in English Without Japanese: Options, IELTS and Reality Check",
    "description": "Can Bangladeshi students study in Japan in English without Japanese in 2026? English-taught degrees, IELTS and TOEFL, EJU alternatives and limits."
  },
  {
    "href": "/study-abroad/japan/certificate-of-eligibility-coe-guide",
    "title": "Certificate of Eligibility (COE) for Japan: Step-by-Step Guide for Bangladeshi Students",
    "description": "Japan Certificate of Eligibility guide for Bangladeshi students in 2026: who applies, documents, financial proof, timing, validity and common problems."
  }
];
const FAQS = [
  {
    "q": "What Japanese level do I need for language school?",
    "a": "A1-level proof such as JLPT N5 or JFT-Basic A1, or another test the ISA lists."
  },
  {
    "q": "What is JFT-Basic?",
    "a": "A test run by the Japan Foundation that measures basic Japanese ability."
  },
  {
    "q": "Is JLPT N5 enough for university?",
    "a": "No, Japanese-taught programmes usually need N2 or equivalent."
  },
  {
    "q": "Does the Embassy prefer JLPT over JFT-Basic?",
    "a": "No; it says it does not accord preferential or adverse treatment to any test."
  },
  {
    "q": "Can the accepted test list change?",
    "a": "Yes, it may be revised."
  },
  {
    "q": "How long does it take to reach N5?",
    "a": "Often a few months of consistent study."
  },
  {
    "q": "Do English programmes need Japanese?",
    "a": "Not for admission, but it helps for life."
  },
  {
    "q": "Where can I find the ISA list?",
    "a": "On the Immigration Services Agency website referenced by the Embassy."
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
          "name": "Japanese Language Requirements",
          "item": "https://www.flyzan.com/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Japanese Language Requirements for Bangladeshi Students: JLPT, JFT-Basic and A1 (2026)",
      "description": "Japanese language requirements for Bangladeshi students in 2026: JLPT N5, JFT-Basic A1, N2 for universities, test options and study tips.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students",
      "keywords": "JLPT N5 Japan visa, JFT-Basic A1, Japanese language requirement Japan, JLPT N2 university",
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
          "name": "What Japanese level do I need for language school?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A1-level proof such as JLPT N5 or JFT-Basic A1, or another test the ISA lists."
          }
        },
        {
          "@type": "Question",
          "name": "What is JFT-Basic?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A test run by the Japan Foundation that measures basic Japanese ability."
          }
        },
        {
          "@type": "Question",
          "name": "Is JLPT N5 enough for university?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, Japanese-taught programmes usually need N2 or equivalent."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Embassy prefer JLPT over JFT-Basic?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No; it says it does not accord preferential or adverse treatment to any test."
          }
        },
        {
          "@type": "Question",
          "name": "Can the accepted test list change?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, it may be revised."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to reach N5?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often a few months of consistent study."
          }
        },
        {
          "@type": "Question",
          "name": "Do English programmes need Japanese?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not for admission, but it helps for life."
          }
        },
        {
          "@type": "Question",
          "name": "Where can I find the ISA list?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "On the Immigration Services Agency website referenced by the Embassy."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Japanese Language Requirements for Bangladeshi Students: JLPT, JFT-Basic and A1 (2026)</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">Japanese proficiency decides your route into language schools and many university programmes.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>The Embassy of Japan in Bangladesh states that, as of August 2026, JLPT N5 or higher and JFT-Basic A1 or higher are recognised as proof for language-school applicants.</li><li>The ISA also lists 11 other examinations regarded as equivalent for the time being.</li><li>Japanese-taught university programmes typically ask for JLPT N2 or equivalent.</li><li>The Embassy says it does not give preferential treatment to any particular test.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#what-the-embassy-says" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">What the Embassy says</a></li><li><a href="#which-level-do-you-need" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Which level do you need?</a></li><li><a href="#how-to-prepare" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How to prepare</a></li><li><a href="#common-mistakes" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Common mistakes</a></li><li><a href="#where-to-take-tests" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Where to take tests</a></li><li><a href="#study-tips-for-n5-and-beyond" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Study tips for N5 and beyond</a></li></ol>
          </nav>

          <article>
<section id="what-the-embassy-says" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">What the Embassy says</h2>
<p className="mt-4 leading-7 text-fg/80">A note from the Embassy of Japan in Bangladesh (August 2026) explains that the Immigration Services Agency recognises the JFT-Basic at A1 or above and the JLPT at N5 or above as showing Japanese proficiency for the Student status of residence at Japanese-language institutions. The ISA also lists 11 other tests as equivalent for the time being, and the list may change. The Japan Foundation recommends JFT-Basic because it is recognised in the same way as JLPT N5. The Embassy does not favour any test during visa examination.</p>
</section>
<section id="which-level-do-you-need" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Which level do you need?</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Goal</th><th scope="col" className="px-3 py-2 text-left font-bold">Typical Japanese requirement</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Language school admission</td><td className="px-3 py-2 align-top">A1-level proof: JLPT N5 / JFT-Basic A1 or listed equivalent</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Japanese-taught university</td><td className="px-3 py-2 align-top">JLPT N2 or equivalent, plus exams</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Vocational college</td><td className="px-3 py-2 align-top">Often N2 or school-specific level</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">English-taught programme</td><td className="px-3 py-2 align-top">None for admission, but basic Japanese is useful</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Working in Japan</td><td className="px-3 py-2 align-top">Often N2 or N1 depending on the employer</td></tr></tbody></table></div>
</section>
<section id="how-to-prepare" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How to prepare</h2>
<ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-fg/80"><li>Choose a test and date early.</li><li>Study hiragana, katakana and basic kanji.</li><li>Use textbooks and recorded lessons.</li><li>Take mock tests.</li><li>Keep your certificate for the COE and visa file.</li></ol>
</section>
<section id="common-mistakes" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Common mistakes</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Relying on a certificate from an unrecognised test.</li><li>Skipping basic study and failing visa questions.</li><li>Buying fake certificates.</li><li>Assuming the list of accepted tests will never change.</li></ul><p className="mt-4 leading-7 text-fg/80">See <Link href="/study-abroad/japan/japanese-language-schools-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japanese language schools</Link> and <Link href="/study-abroad/japan/japan-student-visa-refusal-reasons" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">refusal reasons</Link>.</p>
</section>
<section id="where-to-take-tests" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Where to take tests</h2>
<p className="mt-4 leading-7 text-fg/80">Check the official JLPT and JFT-Basic websites for test sites and dates in Bangladesh and abroad. Register early because seats fill quickly. See <Link href="/study-abroad/japan/japan-intake-dates" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">intake dates</Link> for planning.</p>
</section>
<section id="study-tips-for-n5-and-beyond" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Study tips for N5 and beyond</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Learn hiragana and katakana in the first weeks.</li><li>Study 20 words a day.</li><li>Practise listening with beginner materials.</li><li>Take mock tests every two weeks.</li></ul>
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
