import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan/halal-food-and-bangladeshi-community-in-japan';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Halal Food and Bangladeshi Community in Japan 2026"
  },
  "description": "Halal food, mosques and Bangladeshi student communities in Japan in 2026: where to find them in Tokyo, Osaka and regional cities.",
  "keywords": [
    "halal food Japan",
    "Bangladeshi community Japan",
    "mosque Tokyo",
    "Bangladeshi students Japan"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan/halal-food-and-bangladeshi-community-in-japan"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Halal Food and Bangladeshi Community in Japan 2026",
    "description": "Halal food, mosques and Bangladeshi student communities in Japan in 2026: where to find them in Tokyo, Osaka and regional cities.",
    "url": "https://www.flyzan.com/study-abroad/japan/halal-food-and-bangladeshi-community-in-japan",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Halal Food and Bangladeshi Community in Japan 2026"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Halal Food and Bangladeshi Community in Japan 2026",
    "description": "Halal food, mosques and Bangladeshi student communities in Japan in 2026: where to find them in Tokyo, Osaka and regional cities.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}, {"name": "Halal Food & Community", "href": "/study-abroad/japan/halal-food-and-bangladeshi-community-in-japan"}];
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
    "href": "/study-abroad/japan/study-in-tokyo",
    "title": "Study in Tokyo for Bangladeshi Students: Universities, Costs, Life",
    "description": "Study in Tokyo in 2026: universities, language schools, rent, transport, jobs and student life for Bangladeshi students in Japan's capital."
  },
  {
    "href": "/study-abroad/japan/student-accommodation-in-japan",
    "title": "Student Accommodation in Japan for Bangladeshi Students",
    "description": "Student accommodation in Japan for Bangladeshi students in 2026: dormitories, share houses, apartments and costs in JPY and BDT, plus scam warnings."
  },
  {
    "href": "/study-abroad/japan/cost-of-living-in-japan-for-bangladeshi-students",
    "title": "Cost of Living in Japan for Bangladeshi Students: Monthly Budget",
    "description": "Monthly cost of living in Japan for Bangladeshi students in 2026: rent, food, transport and insurance in Tokyo, Osaka, Kyoto and regional cities in JPY and BDT."
  },
  {
    "href": "/study-abroad/japan/life-in-japan-for-international-students",
    "title": "Life in Japan for International Students: Culture, Rules, Safety and Daily Life",
    "description": "What life is like in Japan for international students in 2026: rules, garbage sorting, transport, earthquakes, culture and what to expect."
  }
];
const FAQS = [
  {
    "q": "Is halal food available in Japan?",
    "a": "Yes in major cities, but you must check ingredients carefully."
  },
  {
    "q": "Are there Bangladeshi students in Japan?",
    "a": "Yes, a growing number at language schools and universities."
  },
  {
    "q": "Where can I pray?",
    "a": "At mosques and university prayer rooms; check current options."
  },
  {
    "q": "Can I find Bangladeshi groceries?",
    "a": "Often in international shops in Tokyo and Osaka."
  },
  {
    "q": "Is Japan welcoming to Muslim students?",
    "a": "Generally yes, but awareness varies; communicate your needs politely."
  },
  {
    "q": "Is pork common?",
    "a": "Yes, check restaurant menus carefully."
  },
  {
    "q": "Can I cook in a dorm?",
    "a": "Dorm kitchens vary; ask in advance."
  },
  {
    "q": "How do I meet other Bangladeshi students?",
    "a": "Through university societies and community groups."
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
          "name": "Halal Food & Community",
          "item": "https://www.flyzan.com/study-abroad/japan/halal-food-and-bangladeshi-community-in-japan"
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Halal Food, Mosques and the Bangladeshi Community in Japan (2026)",
      "description": "Halal food, mosques and Bangladeshi student communities in Japan in 2026: where to find them in Tokyo, Osaka and regional cities.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan/halal-food-and-bangladeshi-community-in-japan",
      "keywords": "halal food Japan, Bangladeshi community Japan, mosque Tokyo, Bangladeshi students Japan",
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
          "name": "Is halal food available in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes in major cities, but you must check ingredients carefully."
          }
        },
        {
          "@type": "Question",
          "name": "Are there Bangladeshi students in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, a growing number at language schools and universities."
          }
        },
        {
          "@type": "Question",
          "name": "Where can I pray?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At mosques and university prayer rooms; check current options."
          }
        },
        {
          "@type": "Question",
          "name": "Can I find Bangladeshi groceries?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often in international shops in Tokyo and Osaka."
          }
        },
        {
          "@type": "Question",
          "name": "Is Japan welcoming to Muslim students?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally yes, but awareness varies; communicate your needs politely."
          }
        },
        {
          "@type": "Question",
          "name": "Is pork common?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, check restaurant menus carefully."
          }
        },
        {
          "@type": "Question",
          "name": "Can I cook in a dorm?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dorm kitchens vary; ask in advance."
          }
        },
        {
          "@type": "Question",
          "name": "How do I meet other Bangladeshi students?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Through university societies and community groups."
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Halal Food, Mosques and the Bangladeshi Community in Japan (2026)</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">Settling in is easier when you know where to find halal food and community support.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Tokyo and Osaka have the most halal options; regional cities fewer.</li><li>Mosques and prayer rooms exist in major cities and some campuses.</li><li>Cooking at home saves money and ensures halal.</li><li>Student associations help newcomers.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#finding-halal-food" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Finding halal food</a></li><li><a href="#mosques-and-prayer" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Mosques and prayer</a></li><li><a href="#community-and-support" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Community and support</a></li><li><a href="#first-week-settling-in-checklist" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">First-week settling-in checklist</a></li><li><a href="#staying-safe-and-informed" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Staying safe and informed</a></li><li><a href="#shopping-and-cooking-basics" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Shopping and cooking basics</a></li><li><a href="#cultural-adjustment-tips" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Cultural adjustment tips</a></li></ol>
          </nav>

          <article>
<section id="finding-halal-food" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Finding halal food</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Look for halal grocery stores in areas such as Okubo and Takadanobaba in Tokyo and similar districts in Osaka.</li><li>Check halal status with restaurants directly.</li><li>Read labels for pork and alcohol ingredients, such as mirin and gelatin.</li><li>Buy rice, lentils and spices from international shops.</li></ul>
</section>
<section id="mosques-and-prayer" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Mosques and prayer</h2>
<p className="mt-4 leading-7 text-fg/80">Tokyo Camii in Shibuya, Kobe Mosque and several other mosques serve the community, and many universities provide prayer rooms. Check current locations and timings with your university or community groups.</p>
</section>
<section id="community-and-support" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Community and support</h2>
<p className="mt-4 leading-7 text-fg/80">Join university international groups and Bangladeshi associations to meet seniors who can advise on housing, jobs and paperwork. See <Link href="/study-abroad/japan/student-accommodation-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">accommodation</Link> and <Link href="/study-abroad/japan/study-in-tokyo" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Tokyo guide</Link>.</p>
</section>
<section id="first-week-settling-in-checklist" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">First-week settling-in checklist</h2>
<ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-fg/80"><li>Find a halal grocery and international shop.</li><li>Locate nearby prayer options.</li><li>Register your address and join insurance.</li><li>Open a bank account and get a SIM.</li><li>Join your university&apos;s international group.</li></ol>
</section>
<section id="staying-safe-and-informed" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Staying safe and informed</h2>
<p className="mt-4 leading-7 text-fg/80">Use official groups only and verify housing or job offers. Read <Link href="/study-abroad/japan/part-time-job-rules-for-students-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">work rules</Link> before accepting any job.</p>
</section>
<section id="shopping-and-cooking-basics" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Shopping and cooking basics</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Rice, lentils and spices are available in international shops.</li><li>Check labels for pork and alcohol-derived ingredients.</li><li>Batch cooking saves time and money.</li><li>Ask the dorm about kitchen rules.</li></ul>
</section>
<section id="cultural-adjustment-tips" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Cultural adjustment tips</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Learn basic Japanese greetings.</li><li>Understand garbage and noise rules.</li><li>Respect neighbours and shared spaces.</li><li>Keep contact with family and friends in Bangladesh.</li></ul>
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
