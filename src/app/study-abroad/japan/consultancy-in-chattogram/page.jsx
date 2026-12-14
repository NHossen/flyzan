import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/consultancy-in-chattogram';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Study in Japan Consultancy in Chattogram 2026 | Flyzan"
  },
  "description": "Study in Japan consultancy for Chattogram students in 2026: free counseling, MEXT guidance, COE and funds planning and visa preparation from Flyzan.",
  "keywords": [
    "study in Japan consultancy Chattogram",
    "Japan student visa consultant Chattogram",
    "MEXT scholarship Chattogram",
    "study abroad consultancy Chattogram"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/consultancy-in-chattogram"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Study in Japan Consultancy in Chattogram 2026 | Flyzan",
    "description": "Study in Japan consultancy for Chattogram students in 2026: free counseling, MEXT guidance, COE and funds planning and visa preparation from Flyzan.",
    "url": "https://www.flyzan.com/study-abroad/japan/consultancy-in-chattogram",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Study in Japan Consultancy in Chattogram 2026 | Flyzan"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Study in Japan Consultancy in Chattogram 2026 | Flyzan",
    "description": "Study in Japan consultancy for Chattogram students in 2026: free counseling, MEXT guidance, COE and funds planning and visa preparation from Flyzan.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "Chattogram Consultancy", "href": "/study-abroad/japan/consultancy-in-chattogram"}];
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
    "href": "/study-abroad/japan/bangladesh-offices",
    "title": "Flyzan Holidays Bangladesh Offices and Nationwide Support for Study in Japan",
    "description": "Flyzan Holidays study in Japan counseling across Bangladesh: Dhaka walk-in desk and online support for every division, plus a directory of all guides."
  },
  {
    "href": "/study-abroad/japan/study-in-japan-from-bangladesh",
    "title": "Study in Japan from Bangladesh: 2026 Roadmap, Costs and Visa Steps",
    "description": "Step-by-step roadmap to study in Japan from Bangladesh in 2026: pathways, costs in BDT, scholarships, COE, Student visa in Dhaka and arrival in Japan."
  },
  {
    "href": "/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students",
    "title": "MEXT (Japanese Government) Scholarship for Bangladeshi Students: Full Guide",
    "description": "MEXT scholarship guide for Bangladeshi students: categories, benefits, Ministry of Education step, written exam, interview and common mistakes."
  },
  {
    "href": "/study-abroad/japan/japan-student-visa-application-guide-dhaka",
    "title": "Japan Student Visa Application Guide in Dhaka: VFS, Documents and Steps",
    "description": "Step-by-step Japan student visa application in Dhaka for Bangladeshis in 2026: VFS Global, documents, interview, decision and arrival steps."
  }
];
const FAQS = [
  {
    "q": "Does Flyzan Holidays have an office in Chattogram?",
    "a": "Our walk-in counseling desk is in Dhaka. Students elsewhere receive support online, by phone and by WhatsApp, and we do not claim local offices."
  },
  {
    "q": "Can Chattogram students apply for MEXT?",
    "a": "Bangladeshi citizens can apply if they meet the current guidelines and follow the Ministry of Education and Embassy process."
  },
  {
    "q": "Is counseling free?",
    "a": "The initial profile review is free. Any paid service is explained in writing before you commit."
  },
  {
    "q": "Where is the Japanese visa submitted?",
    "a": "Through the VFS Global centre designated by the Embassy of Japan in Dhaka; confirm current arrangements."
  },
  {
    "q": "Can you guarantee admission or a visa?",
    "a": "No. Schools and authorities decide; we help you prepare honest, complete files."
  },
  {
    "q": "How do I start?",
    "a": "Call or WhatsApp +8801631312524, email info@flyzan.com, or book a session."
  },
  {
    "q": "Is Japan a good choice for Chattogram students?",
    "a": "It can be, especially for students who are ready to learn Japanese and can plan funds carefully."
  },
  {
    "q": "What does the first free session cover?",
    "a": "Your academic profile, language level, budget, funding options and a realistic shortlist."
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
          "name": "Chattogram Consultancy",
          "item": "https://www.flyzan.com/study-abroad/japan/consultancy-in-chattogram"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Study in Japan Consultancy for Chattogram Students (2026)",
      "description": "Study in Japan consultancy for Chattogram students in 2026: free counseling, MEXT guidance, COE and funds planning and visa preparation from Flyzan.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/consultancy-in-chattogram",
      "keywords": "study in Japan consultancy Chattogram, Japan student visa consultant Chattogram, MEXT scholarship Chattogram, study abroad consultancy Chattogram",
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
          "name": "Does Flyzan Holidays have an office in Chattogram?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our walk-in counseling desk is in Dhaka. Students elsewhere receive support online, by phone and by WhatsApp, and we do not claim local offices."
          }
        },
        {
          "@type": "Question",
          "name": "Can Chattogram students apply for MEXT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bangladeshi citizens can apply if they meet the current guidelines and follow the Ministry of Education and Embassy process."
          }
        },
        {
          "@type": "Question",
          "name": "Is counseling free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The initial profile review is free. Any paid service is explained in writing before you commit."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the Japanese visa submitted?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Through the VFS Global centre designated by the Embassy of Japan in Dhaka; confirm current arrangements."
          }
        },
        {
          "@type": "Question",
          "name": "Can you guarantee admission or a visa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Schools and authorities decide; we help you prepare honest, complete files."
          }
        },
        {
          "@type": "Question",
          "name": "How do I start?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Call or WhatsApp +8801631312524, email info@flyzan.com, or book a session."
          }
        },
        {
          "@type": "Question",
          "name": "Is Japan a good choice for Chattogram students?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It can be, especially for students who are ready to learn Japanese and can plan funds carefully."
          }
        },
        {
          "@type": "Question",
          "name": "What does the first free session cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Your academic profile, language level, budget, funding options and a realistic shortlist."
          }
        }
      ]
    },
    {
      "@type": "Service",
      "name": "Study in Japan counseling for Chattogram students",
      "serviceType": "Study abroad counseling",
      "url": "https://www.flyzan.com/study-abroad/japan/consultancy-in-chattogram",
      "provider": {
        "@type": "Organization",
        "name": "Flyzan Holidays",
        "url": "https://www.flyzan.com",
        "telephone": "+8801631312524",
        "email": "info@flyzan.com"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Chattogram"
      }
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Study in Japan Consultancy for Chattogram Students (2026)</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">How Chattogram families can use Flyzan Holidays to plan study in Japan, from scholarship to Student visa.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Flyzan Holidays gives Chattogram students free profile review, school shortlist and visa guidance.</li><li>Counseling is available online, by phone and by WhatsApp; the walk-in desk is in Dhaka.</li><li>We give balanced advice, including on scholarship odds, funds and visa risk, and never guarantee outcomes.</li><li>Start with the Japan roadmap and the MEXT guide.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#counseling-for-chattogram-families" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Counseling for Chattogram families</a></li><li><a href="#logistics-and-travel" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Logistics and travel</a></li><li><a href="#local-insight-for-chattogram-applicants" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Local insight for Chattogram applicants</a></li><li><a href="#what-chattogram-students-should-prepare" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">What Chattogram students should prepare</a></li><li><a href="#a-realistic-6-month-plan-for-chattogram-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">A realistic 6-month plan for Chattogram students</a></li><li><a href="#typical-chattogram-student-questions" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Typical Chattogram student questions</a></li><li><a href="#nearby-support-and-other-locations" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Nearby support and other locations</a></li><li><a href="#how-we-work-with-you" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">How we work with you</a></li></ol>
          </nav>

          <article>
<section id="counseling-for-chattogram-families" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Counseling for Chattogram families</h2>
<p className="mt-4 leading-7 text-fg/80">Students in Chattogram city, Cox&apos;s Bazar, Feni and nearby areas can use Flyzan Holidays through online counseling and courier document handling. Our walk-in desk is in Dhaka, and we do not claim a physical office in Chattogram.</p><p className="mt-4 leading-7 text-fg/80">Many Chattogram families have relatives abroad and ask about long-term prospects after study. We begin with <Link href="/study-abroad/japan/tuition-fees-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">tuition fees in Japan</Link>, <Link href="/study-abroad/japan/scholarships-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">scholarships</Link> and <Link href="/study-abroad/japan/how-to-apply-to-japanese-universities" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">the application guide</Link>.</p>
</section>
<section id="logistics-and-travel" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Logistics and travel</h2>
<p className="mt-4 leading-7 text-fg/80">Because Dhaka is a long journey, we run most steps online and keep Dhaka trips for the visa centre.</p><p className="mt-4 leading-7 text-fg/80">Business, engineering and maritime-related studies are common interests among Chattogram students. See <Link href="/study-abroad/japan/student-visa-processing-time-and-cost" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">processing time and cost</Link> for timelines and ticket budgets.</p>
</section>
<section id="local-insight-for-chattogram-applicants" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Local insight for Chattogram applicants</h2>
<p className="mt-4 leading-7 text-fg/80">Plan courier timelines carefully for COE and visa documents. Japan&apos;s process starts with the school applying for your COE, so we help you choose recognised schools and prepare documents that match.</p><p className="mt-4 leading-7 text-fg/80">The Embassy of Japan has tightened guidance for Bangladeshi applicants to Japanese-language schools, so we also check language proof and financial documents early. Read <Link href="/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japanese requirements</Link> and <Link href="/study-abroad/japan/japan-student-visa-refusal-reasons" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">refusal reasons</Link>.</p>
</section>
<section id="what-chattogram-students-should-prepare" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">What Chattogram students should prepare</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Item</th><th scope="col" className="px-3 py-2 text-left font-bold">Why it matters</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">SSC, HSC, diploma or degree results</td><td className="px-3 py-2 align-top">Defines your level, see <Link href="/study-abroad/japan/admission-requirements-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">admission requirements</Link></td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Passport</td><td className="px-3 py-2 align-top">Needed for scholarship, COE and visa; check validity</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Japanese or English test</td><td className="px-3 py-2 align-top">See <Link href="/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japanese requirements</Link> and <Link href="/study-abroad/japan/study-in-japan-in-english-without-japanese" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">English routes</Link></td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Budget and sponsor details</td><td className="px-3 py-2 align-top">See <Link href="/study-abroad/japan/financial-proof-requirements-for-japan-student-visa" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">financial proof</Link></td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Study plan and CV</td><td className="px-3 py-2 align-top">See <Link href="/study-abroad/japan/sop-and-study-plan-for-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study plan guide</Link></td></tr></tbody></table></div>
</section>
<section id="a-realistic-6-month-plan-for-chattogram-students" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">A realistic 6-month plan for Chattogram students</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Month</th><th scope="col" className="px-3 py-2 text-left font-bold">Action</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">1</td><td className="px-3 py-2 align-top">Free profile review; shortlist pathways and funding routes</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">2</td><td className="px-3 py-2 align-top">Prepare documents; schedule language tests</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">3</td><td className="px-3 py-2 align-top">Write study plan; submit school or scholarship applications</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">4</td><td className="px-3 py-2 align-top">Exams, interviews and offers; compare total costs</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">5</td><td className="px-3 py-2 align-top">COE preparation with the school; financial proof</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">6</td><td className="px-3 py-2 align-top">Visa submission in Dhaka and travel planning</td></tr></tbody></table></div><p className="mt-4 leading-7 text-fg/80">Match this plan to the April cycle with the <Link href="/study-abroad/japan/japan-intake-dates" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">intake dates guide</Link>.</p>
</section>
<section id="typical-chattogram-student-questions" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Typical Chattogram student questions</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>How much money must I show? See <Link href="/study-abroad/japan/financial-proof-requirements-for-japan-student-visa" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">financial proof</Link>.</li><li>Is my degree recognised? See <Link href="/study-abroad/japan/degree-recognition-and-eligibility-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">degree recognition</Link>.</li><li>When should I apply? See <Link href="/study-abroad/japan/japan-intake-dates" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japan intake dates</Link>.</li><li>Can I work? See <Link href="/study-abroad/japan/part-time-job-rules-for-students-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">work rules</Link>.</li><li>Can my family join me? See <Link href="/study-abroad/japan/bring-family-to-japan-as-a-student" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">family guide</Link>.</li></ul>
</section>
<section id="nearby-support-and-other-locations" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Nearby support and other locations</h2>
<p className="mt-4 leading-7 text-fg/80">Students nearby can also read the guides for <Link href="/study-abroad/japan/consultancy-in-dhaka" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Dhaka</Link>, <Link href="/study-abroad/japan/consultancy-in-cumilla" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Cumilla</Link>, <Link href="/study-abroad/japan/consultancy-in-mymensingh" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Mymensingh</Link>, or view all options on the <Link href="/study-abroad/japan/bangladesh-offices" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Bangladesh offices page</Link>. For the full country roadmap, read <Link href="/study-abroad/japan/study-in-japan-from-bangladesh" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">studying in Japan from Bangladesh</Link>.</p>
</section>
<section id="how-we-work-with-you" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">How we work with you</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Honest assessment of your chances and alternatives.</li><li>Clear written explanation of any paid service before you commit.</li><li>No pressure to choose a specific school.</li><li>No promises of guaranteed admission, scholarship or visa.</li></ul>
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
