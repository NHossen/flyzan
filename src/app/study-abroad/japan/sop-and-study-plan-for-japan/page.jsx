import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/sop-and-study-plan-for-japan';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "SOP and Study Plan for Japan 2026 | Flyzan | Flyzan Holidays"
  },
  "description": "How to write an SOP, study plan or research plan for Japanese universities, MEXT and the COE application in 2026, with structure and common mistakes.",
  "keywords": [
    "SOP for Japan",
    "study plan Japan",
    "MEXT research plan",
    "statement of purpose Japan"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/sop-and-study-plan-for-japan"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "SOP and Study Plan for Japan 2026 | Flyzan | Flyzan Holidays",
    "description": "How to write an SOP, study plan or research plan for Japanese universities, MEXT and the COE application in 2026, with structure and common mistakes.",
    "url": "https://www.flyzan.com/study-abroad/japan/sop-and-study-plan-for-japan",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "SOP and Study Plan for Japan 2026 | Flyzan | Flyzan Holidays"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "SOP and Study Plan for Japan 2026 | Flyzan | Flyzan Holidays",
    "description": "How to write an SOP, study plan or research plan for Japanese universities, MEXT and the COE application in 2026, with structure and common mistakes.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "SOP & Study Plan", "href": "/study-abroad/japan/sop-and-study-plan-for-japan"}];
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
    "href": "/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students",
    "title": "MEXT (Japanese Government) Scholarship for Bangladeshi Students: Full Guide",
    "description": "MEXT scholarship guide for Bangladeshi students: categories, benefits, Ministry of Education step, written exam, interview and common mistakes."
  },
  {
    "href": "/study-abroad/japan/japan-student-documents-checklist",
    "title": "Japan Student Admission, COE and Visa Documents Checklist for Bangladeshis",
    "description": "Complete documents checklist for Japan admission, COE and student visa in 2026 for Bangladeshi students: academic, financial, language and travel papers."
  },
  {
    "href": "/study-abroad/japan/study-gap-and-japan-student-visa",
    "title": "Study Gap and the Japan Student Visa: Honest Guide",
    "description": "Study gap and Japan in 2026: how schools and immigration officers view gaps, what explanations work and how Bangladeshi students can prepare."
  }
];
const FAQS = [
  {
    "q": "Is an SOP needed for Japan?",
    "a": "Many programmes and the COE application ask for a study plan or statement."
  },
  {
    "q": "How long should it be?",
    "a": "Usually one page or 400–800 words unless a form says otherwise."
  },
  {
    "q": "Can I use AI or templates?",
    "a": "Use tools only for editing; the content must be your own and consistent."
  },
  {
    "q": "Do I need a research plan for master's?",
    "a": "Yes, usually for research-based programmes."
  },
  {
    "q": "Do I need different letters for different universities?",
    "a": "Yes, tailor each one."
  },
  {
    "q": "Will Flyzan write my SOP?",
    "a": "We guide and review; you should write it yourself."
  },
  {
    "q": "Do I need to mention Japanese study?",
    "a": "Yes, show your language preparation."
  },
  {
    "q": "Should I mention finances?",
    "a": "Only if the form asks."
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
          "name": "SOP & Study Plan",
          "item": "https://www.flyzan.com/study-abroad/japan/sop-and-study-plan-for-japan"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "SOP, Study Plan and Statement of Purpose for Japan: Structure, Tips and Mistakes",
      "description": "How to write an SOP, study plan or research plan for Japanese universities, MEXT and the COE application in 2026, with structure and common mistakes.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/sop-and-study-plan-for-japan",
      "keywords": "SOP for Japan, study plan Japan, MEXT research plan, statement of purpose Japan",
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
          "name": "Is an SOP needed for Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many programmes and the COE application ask for a study plan or statement."
          }
        },
        {
          "@type": "Question",
          "name": "How long should it be?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually one page or 400–800 words unless a form says otherwise."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use AI or templates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use tools only for editing; the content must be your own and consistent."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a research plan for master's?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, usually for research-based programmes."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need different letters for different universities?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, tailor each one."
          }
        },
        {
          "@type": "Question",
          "name": "Will Flyzan write my SOP?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We guide and review; you should write it yourself."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to mention Japanese study?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, show your language preparation."
          }
        },
        {
          "@type": "Question",
          "name": "Should I mention finances?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only if the form asks."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">SOP, Study Plan and Statement of Purpose for Japan: Structure, Tips and Mistakes</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">Japan values clear, consistent plans that connect your past, your study and your future.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Keep it specific: why this programme, why Japan, why now.</li><li>Link your study to a concrete career or research plan.</li><li>Make dates and facts consistent with your documents.</li><li>One to two pages is usually enough unless the form says otherwise.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#structure-that-works" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Structure that works</a></li><li><a href="#research-plans-for-mext-and-graduate-school" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Research plans for MEXT and graduate school</a></li><li><a href="#paragraph-by-paragraph-outline" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Paragraph-by-paragraph outline</a></li><li><a href="#common-mistakes" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Common mistakes</a></li><li><a href="#where-it-is-used" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Where it is used</a></li><li><a href="#do-and-do-not" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Do and do not</a></li><li><a href="#editing-checklist" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Editing checklist</a></li></ol>
          </nav>

          <article>
<section id="structure-that-works" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Structure that works</h2>
<ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-fg/80"><li>Opening: who you are and the programme you want.</li><li>Academic background and key results.</li><li>Why Japan and this university or school.</li><li>What you will study and how it fits your plan.</li><li>Career goal and plan after graduation.</li></ol>
</section>
<section id="research-plans-for-mext-and-graduate-school" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Research plans for MEXT and graduate school</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>State the problem and why it matters.</li><li>Describe the method and expected results.</li><li>Explain why the host lab or professor is the right fit.</li><li>Show a realistic timeline.</li></ul>
</section>
<section id="paragraph-by-paragraph-outline" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Paragraph-by-paragraph outline</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Paragraph</th><th scope="col" className="px-3 py-2 text-left font-bold">Content</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">1</td><td className="px-3 py-2 align-top">Introduce yourself and the programme</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">2</td><td className="px-3 py-2 align-top">Academic strengths with evidence</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">3</td><td className="px-3 py-2 align-top">Relevant projects or experience</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">4</td><td className="px-3 py-2 align-top">Why this university and Japan</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">5</td><td className="px-3 py-2 align-top">Career goal and contribution</td></tr></tbody></table></div>
</section>
<section id="common-mistakes" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Common mistakes</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Copying samples or generic praise of Japan.</li><li>Contradicting your CV or documents.</li><li>Ignoring programme requirements.</li><li>Writing too long or too emotional.</li><li>Explaining a gap dishonestly.</li></ul>
</section>
<section id="where-it-is-used" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Where it is used</h2>
<p className="mt-4 leading-7 text-fg/80">Use it for university applications, <Link href="/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">MEXT</Link>, and the COE and visa file. A consistent story helps at the <Link href="/study-abroad/japan/japan-student-visa-application-guide-dhaka" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">visa stage</Link>.</p>
</section>
<section id="do-and-do-not" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Do and do not</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Do</th><th scope="col" className="px-3 py-2 text-left font-bold">Do not</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Be specific and honest</td><td className="px-3 py-2 align-top">Copy sample letters</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Mention concrete courses or labs</td><td className="px-3 py-2 align-top">Use vague praise</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Explain your plan after graduation</td><td className="px-3 py-2 align-top">Promise unrealistic outcomes</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Proofread carefully</td><td className="px-3 py-2 align-top">Ignore word limits</td></tr></tbody></table></div>
</section>
<section id="editing-checklist" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Editing checklist</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Check spelling and grammar.</li><li>Check every claim against your documents.</li><li>Remove clichés.</li><li>Ask a teacher or mentor to review.</li><li>Save as PDF with a clear file name.</li></ul>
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
