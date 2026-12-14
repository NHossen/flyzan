import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/part-time-job-rules-for-students-in-japan';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Part-Time Job Rules for Students in Japan 2026 | Flyzan"
  },
  "description": "Part-time work rules for international students in Japan in 2026: 28 hours a week, 40 hours in holidays, permission to engage in other activity and penalties.",
  "keywords": [
    "part time job Japan international students",
    "28 hours Japan student",
    "work permit Japan student",
    "Japan student work rules"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/part-time-job-rules-for-students-in-japan"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Part-Time Job Rules for Students in Japan 2026 | Flyzan",
    "description": "Part-time work rules for international students in Japan in 2026: 28 hours a week, 40 hours in holidays, permission to engage in other activity and penalties.",
    "url": "https://www.flyzan.com/study-abroad/japan/part-time-job-rules-for-students-in-japan",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Part-Time Job Rules for Students in Japan 2026 | Flyzan"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Part-Time Job Rules for Students in Japan 2026 | Flyzan",
    "description": "Part-time work rules for international students in Japan in 2026: 28 hours a week, 40 hours in holidays, permission to engage in other activity and penalties.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "Part-Time Job Rules", "href": "/study-abroad/japan/part-time-job-rules-for-students-in-japan"}];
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
    "href": "/study-abroad/japan/post-study-work-and-job-hunting-visa-in-japan",
    "title": "Post-Study Work and Job-Hunting Visa in Japan for Bangladeshi Graduates",
    "description": "Post-study work options in Japan in 2026: job-hunting Designated Activities visa, work visas, Japanese language needs and tips for Bangladeshi graduates."
  },
  {
    "href": "/study-abroad/japan/japan-bank-account-phone-and-residence-card",
    "title": "Residence Card, Address Registration, Bank Account and Phone in Japan: First-Month Guide",
    "description": "First-month setup in Japan for international students in 2026: residence card, address registration, health insurance, bank account and phone."
  },
  {
    "href": "/study-abroad/japan/cost-of-living-in-japan-for-bangladeshi-students",
    "title": "Cost of Living in Japan for Bangladeshi Students: Monthly Budget",
    "description": "Monthly cost of living in Japan for Bangladeshi students in 2026: rent, food, transport and insurance in Tokyo, Osaka, Kyoto and regional cities in JPY and BDT."
  },
  {
    "href": "/study-abroad/japan/bring-family-to-japan-as-a-student",
    "title": "Can You Bring Family to Japan as an International Student? Dependent Visa Guide",
    "description": "Can Bangladeshi students bring spouse or children to Japan in 2026? Dependent visa basics, documents, work permission and financial requirements."
  }
];
const FAQS = [
  {
    "q": "Can international students work in Japan?",
    "a": "Yes with permission and within hour limits."
  },
  {
    "q": "How many hours can I work?",
    "a": "Up to 28 hours a week in term and 40 hours a week during long holidays, with a daily cap of 8 hours in holidays."
  },
  {
    "q": "Do I need a permit?",
    "a": "Yes, permission to engage in activity other than that permitted by your status."
  },
  {
    "q": "What if I work without permission?",
    "a": "You risk penalties, including loss of status and deportation."
  },
  {
    "q": "Can language school students work?",
    "a": "Yes with permission, within the same limits."
  },
  {
    "q": "Do I need Japanese?",
    "a": "Most jobs require at least conversational Japanese."
  },
  {
    "q": "Is TA or RA work counted?",
    "a": "Yes, it counts toward the weekly total."
  },
  {
    "q": "Can my spouse work?",
    "a": "Dependents also need permission to work part-time."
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
          "name": "Part-Time Job Rules",
          "item": "https://www.flyzan.com/study-abroad/japan/part-time-job-rules-for-students-in-japan"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Part-Time Job Rules for International Students in Japan: 28 Hours, Permits and Pay (2026)",
      "description": "Part-time work rules for international students in Japan in 2026: 28 hours a week, 40 hours in holidays, permission to engage in other activity and penalties.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/part-time-job-rules-for-students-in-japan",
      "keywords": "part time job Japan international students, 28 hours Japan student, work permit Japan student, Japan student work rules",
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
          "name": "Can international students work in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes with permission and within hour limits."
          }
        },
        {
          "@type": "Question",
          "name": "How many hours can I work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Up to 28 hours a week in term and 40 hours a week during long holidays, with a daily cap of 8 hours in holidays."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a permit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, permission to engage in activity other than that permitted by your status."
          }
        },
        {
          "@type": "Question",
          "name": "What if I work without permission?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You risk penalties, including loss of status and deportation."
          }
        },
        {
          "@type": "Question",
          "name": "Can language school students work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes with permission, within the same limits."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need Japanese?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most jobs require at least conversational Japanese."
          }
        },
        {
          "@type": "Question",
          "name": "Is TA or RA work counted?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, it counts toward the weekly total."
          }
        },
        {
          "@type": "Question",
          "name": "Can my spouse work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dependents also need permission to work part-time."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Part-Time Job Rules for International Students in Japan: 28 Hours, Permits and Pay (2026)</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">Students may work part-time only with permission and within strict hour limits.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Student visa holders must obtain permission to engage in activity other than that permitted before working.</li><li>The limit is 28 hours per week during term and 8 hours a day and 40 hours a week during long school holidays.</li><li>Working without permission or beyond limits can lead to penalties including deportation.</li><li>Some universities require students to report job changes.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#the-rules-in-brief" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">The rules in brief</a></li><li><a href="#how-to-apply-for-permission" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How to apply for permission</a></li><li><a href="#restricted-work" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Restricted work</a></li><li><a href="#practical-tips" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Practical tips</a></li><li><a href="#related-guidance" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Related guidance</a></li><li><a href="#reporting-and-records" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Reporting and records</a></li></ol>
          </nav>

          <article>
<section id="the-rules-in-brief" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">The rules in brief</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Item</th><th scope="col" className="px-3 py-2 text-left font-bold">Rule</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Permission needed</td><td className="px-3 py-2 align-top">Apply to the Regional Immigration Services Bureau for permission to engage in activity other than that permitted</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Term time limit</td><td className="px-3 py-2 align-top">28 hours per week</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Long holidays</td><td className="px-3 py-2 align-top">Up to 8 hours a day and 40 hours a week</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Enrolment</td><td className="px-3 py-2 align-top">Work must be done while you remain enrolled</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Studies</td><td className="px-3 py-2 align-top">Work must not interfere with study</td></tr></tbody></table></div><p className="mt-4 leading-7 text-fg/80">Official portals note that about two-thirds of privately financed international students work part-time, with average monthly earnings in the range of JPY 59,000 to 81,000 in different surveys. Do not plan to cover your whole budget from work.</p>
</section>
<section id="how-to-apply-for-permission" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How to apply for permission</h2>
<ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-fg/80"><li>Get the application form from the immigration website or your school.</li><li>Prepare passport and residence card.</li><li>Submit at the regional immigration bureau, or follow your university&apos;s guidance.</li><li>Receive permission, often recorded on your residence card.</li><li>Start work only after permission is granted.</li></ol>
</section>
<section id="restricted-work" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Restricted work</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Jobs in adult entertainment or similar are not allowed.</li><li>Work outside your permitted hours is prohibited.</li><li>Freelance or gig work also counts as work.</li><li>Teaching or research assistant jobs at your university have separate rules but still count toward hours.</li></ul>
</section>
<section id="practical-tips" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Practical tips</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Keep a record of hours and payslips.</li><li>Tell employers your weekly limit.</li><li>Learn Japanese to access more jobs.</li><li>Report changes to your school if required.</li><li>Check tax and pension rules.</li></ul>
</section>
<section id="related-guidance" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Related guidance</h2>
<p className="mt-4 leading-7 text-fg/80">See <Link href="/study-abroad/japan/cost-of-living-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">cost of living</Link> and <Link href="/study-abroad/japan/post-study-work-and-job-hunting-visa-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">post-study work</Link>.</p>
</section>
<section id="reporting-and-records" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Reporting and records</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Some universities now require students to report part-time work changes.</li><li>Keep payslips and a work log.</li><li>Check tax obligations.</li><li>Never exceed the permitted hours even if an employer asks.</li></ul>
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
