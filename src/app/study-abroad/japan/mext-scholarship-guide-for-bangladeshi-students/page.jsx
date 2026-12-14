import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "MEXT Scholarship for Bangladeshi Students 2026 Guide"
  },
  "description": "MEXT scholarship guide for Bangladeshi students: categories, benefits, Ministry of Education step, written exam, interview and common mistakes.",
  "keywords": [
    "MEXT scholarship Bangladesh",
    "Japanese government scholarship Bangladesh",
    "MEXT 2027 Bangladesh",
    "MEXT embassy recommendation"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "MEXT Scholarship for Bangladeshi Students 2026 Guide",
    "description": "MEXT scholarship guide for Bangladeshi students: categories, benefits, Ministry of Education step, written exam, interview and common mistakes.",
    "url": "https://www.flyzan.com/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "MEXT Scholarship for Bangladeshi Students 2026 Guide"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "MEXT Scholarship for Bangladeshi Students 2026 Guide",
    "description": "MEXT scholarship guide for Bangladeshi students: categories, benefits, Ministry of Education step, written exam, interview and common mistakes.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "MEXT Scholarship Guide", "href": "/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students"}];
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
    "href": "/study-abroad/japan/mext-eligibility-and-deadlines",
    "title": "MEXT Eligibility, Deadlines and Documents (2027–2028 Cycle)",
    "description": "MEXT eligibility, deadlines and documents for Bangladeshi applicants: age, grades, recommendation, health certificate and typical annual schedule."
  },
  {
    "href": "/study-abroad/japan/mext-embassy-vs-university-recommendation",
    "title": "MEXT Embassy Recommendation vs University Recommendation: Which Fits You?",
    "description": "MEXT embassy recommendation vs university recommendation for Bangladeshi students: differences, timelines, English-taught tracks and how to choose."
  },
  {
    "href": "/study-abroad/japan/scholarships-in-japan-for-bangladeshi-students",
    "title": "Scholarships in Japan for Bangladeshi Students: Complete Overview",
    "description": "Scholarships in Japan for Bangladeshi students in 2026: MEXT, JASSO, university awards, language school aid and how to avoid scholarship scams."
  },
  {
    "href": "/study-abroad/japan/masters-and-phd-in-japan-for-bangladeshi-students",
    "title": "Master's and PhD in Japan for Bangladeshi Students",
    "description": "Master's and PhD study in Japan for Bangladeshi students in 2026: research student route, supervisors, MEXT funding, fees and application steps."
  }
];
const FAQS = [
  {
    "q": "How can Bangladeshi students apply for MEXT?",
    "a": "Follow the Embassy and Ministry of Education call for embassy recommendation, or apply through participating universities for university recommendation."
  },
  {
    "q": "Is MEXT only for research students?",
    "a": "No. It also has undergraduate, KOSEN and specialised training categories."
  },
  {
    "q": "What GPA is needed?",
    "a": "Older Embassy guidance has asked for first-class results or CGPA around 3.5 of 4 for research categories; confirm the current rule."
  },
  {
    "q": "Do I need Japanese?",
    "a": "It varies by category; Japanese language training may be included."
  },
  {
    "q": "Can I choose the university?",
    "a": "Placement preferences are listed but placement is decided by MEXT and universities."
  },
  {
    "q": "Does MEXT cover flights?",
    "a": "Typically yes for round-trip airfare; verify in the guidelines."
  },
  {
    "q": "Can Flyzan submit my application?",
    "a": "We guide and review; you must submit through the official channel."
  },
  {
    "q": "What if I am not selected?",
    "a": "Reapply with a stronger profile or use a self-financed or university scholarship route."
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
          "name": "MEXT Scholarship Guide",
          "item": "https://www.flyzan.com/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "MEXT (Japanese Government) Scholarship for Bangladeshi Students: Full Guide",
      "description": "MEXT scholarship guide for Bangladeshi students: categories, benefits, Ministry of Education step, written exam, interview and common mistakes.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students",
      "keywords": "MEXT scholarship Bangladesh, Japanese government scholarship Bangladesh, MEXT 2027 Bangladesh, MEXT embassy recommendation",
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
          "name": "How can Bangladeshi students apply for MEXT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Follow the Embassy and Ministry of Education call for embassy recommendation, or apply through participating universities for university recommendation."
          }
        },
        {
          "@type": "Question",
          "name": "Is MEXT only for research students?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. It also has undergraduate, KOSEN and specialised training categories."
          }
        },
        {
          "@type": "Question",
          "name": "What GPA is needed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Older Embassy guidance has asked for first-class results or CGPA around 3.5 of 4 for research categories; confirm the current rule."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need Japanese?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It varies by category; Japanese language training may be included."
          }
        },
        {
          "@type": "Question",
          "name": "Can I choose the university?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Placement preferences are listed but placement is decided by MEXT and universities."
          }
        },
        {
          "@type": "Question",
          "name": "Does MEXT cover flights?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Typically yes for round-trip airfare; verify in the guidelines."
          }
        },
        {
          "@type": "Question",
          "name": "Can Flyzan submit my application?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We guide and review; you must submit through the official channel."
          }
        },
        {
          "@type": "Question",
          "name": "What if I am not selected?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Reapply with a stronger profile or use a self-financed or university scholarship route."
          }
        }
      ]
    },
    {
      "@type": "HowTo",
      "name": "MEXT (Japanese Government) Scholarship for Bangladeshi Students: Full Guide",
      "description": "MEXT scholarship guide for Bangladeshi students: categories, benefits, Ministry of Education step, written exam, interview and common mistakes.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Find the current call",
          "text": "Check Embassy and Ministry of Education announcements."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Prepare documents",
          "text": "Collect forms, transcripts, study plan and recommendation."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Submit through the named channel",
          "text": "Apply before the deadline."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Sit exam and interview",
          "text": "Prepare for written tests and interview."
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Follow placement and visa steps",
          "text": "If selected, complete COE and visa processes."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">MEXT (Japanese Government) Scholarship for Bangladeshi Students: Full Guide</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">How the Japanese Government scholarship works for applicants in Bangladesh, step by step.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Embassy-recommendation applicants from Bangladesh apply through the Ministry of Education in Bangladesh.</li><li>Categories include research students, undergraduate students, KOSEN students and specialised training college students.</li><li>Selection involves written exams and an interview.</li><li>Do not send documents directly to MEXT in Japan.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#what-is-mext" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">What is MEXT?</a></li><li><a href="#categories-for-bangladeshi-applicants" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Categories for Bangladeshi applicants</a></li><li><a href="#application-process" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Application process</a></li><li><a href="#preparation-tips" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Preparation tips</a></li><li><a href="#common-mistakes" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Common mistakes</a></li><li><a href="#typical-benefits-check-current-guidelines" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Typical benefits (check current guidelines)</a></li><li><a href="#after-you-are-selected" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">After you are selected</a></li></ol>
          </nav>

          <article>
<section id="what-is-mext" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">What is MEXT?</h2>
<p className="mt-4 leading-7 text-fg/80">MEXT is the Japanese Government (Monbukagakusho) scholarship run by the Ministry of Education, Culture, Sports, Science and Technology. It supports international students at Japanese universities and other institutions, typically covering tuition exemption, a monthly allowance and airfare. Recent guidelines have also tied recipients to defined periods and categories.</p>
</section>
<section id="categories-for-bangladeshi-applicants" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Categories for Bangladeshi applicants</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Category</th><th scope="col" className="px-3 py-2 text-left font-bold">Level</th><th scope="col" className="px-3 py-2 text-left font-bold">Notes</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Research students</td><td className="px-3 py-2 align-top">Master&apos;s, PhD, non-degree</td><td className="px-3 py-2 align-top">Strong grades and research plan required</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Undergraduate students</td><td className="px-3 py-2 align-top">Bachelor&apos;s</td><td className="px-3 py-2 align-top">Age limits; FY2027 guidelines say born on or after 2 April 2002 in principle</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">College of Technology (KOSEN)</td><td className="px-3 py-2 align-top">Technical college</td><td className="px-3 py-2 align-top">Younger applicants; check age</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Specialised training college</td><td className="px-3 py-2 align-top">Vocational</td><td className="px-3 py-2 align-top">Check requirements and Japanese level</td></tr></tbody></table></div><p className="mt-5 rounded-lg border-l-4 border-accent bg-accent/10 p-4 text-sm leading-6 text-fg/80">Details come from official MEXT guidelines and Embassy pages and change every year. Confirm in the current guideline for your category.</p>
</section>
<section id="application-process" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Application process</h2>
<ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-fg/80"><li>Watch the Embassy of Japan in Bangladesh and Ministry of Education announcements.</li><li>Download the guidelines and forms for your category.</li><li>Prepare the application, transcripts, research or study plan, health certificate and recommendation.</li><li>Submit through the channel named in the call.</li><li>Sit the written exam and interview.</li><li>If selected, follow placement and visa instructions.</li></ol>
</section>
<section id="preparation-tips" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Preparation tips</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Build a clear research plan, see <Link href="/study-abroad/japan/sop-and-study-plan-for-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study plan guide</Link>.</li><li>Contact potential supervisors for research categories.</li><li>Practise past exam papers in English and Japanese where required.</li><li>Prepare Japanese language skills.</li></ul>
</section>
<section id="common-mistakes" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Common mistakes</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Using an old call and missing new rules.</li><li>Sending documents to MEXT directly.</li><li>Weak research plans.</li><li>Paying an agent for &quot;guaranteed selection&quot;.</li></ul>
</section>
<section id="typical-benefits-check-current-guidelines" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Typical benefits (check current guidelines)</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Exemption from tuition, admission and entrance fees.</li><li>A monthly allowance; recent years have seen roughly JPY 117,000 for undergraduates and about JPY 143,000–145,000 for graduate levels.</li><li>Round-trip airfare.</li><li>Japanese language training in some categories.</li></ul><p className="mt-5 rounded-lg border-l-4 border-accent bg-accent/10 p-4 text-sm leading-6 text-fg/80">Amounts change by year and category; verify in the current MEXT guideline.</p>
</section>
<section id="after-you-are-selected" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">After you are selected</h2>
<ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-fg/80"><li>Read the award terms.</li><li>Confirm placement and COE steps.</li><li>Prepare for the visa and arrival.</li><li>Plan the first month&apos;s expenses.</li><li>Respect reporting duties.</li></ol>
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
