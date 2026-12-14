import Link from 'next/link';

// Self-contained page (Flyzan Holidays): metadata, content, internal links, FAQ, CTA and JSON-LD all live in this file.
const SITE_URL = 'https://www.flyzan.com';
const PAGE_HREF = '/study-abroad/japan';
const AGENCY = { name: 'Flyzan Holidays', phone: '+8801631312524', email: 'info@flyzan.com', address: 'Dhaka, Bangladesh' };

export const metadata = {
  "title": {
    "absolute": "Study in Japan from Bangladesh 2026 | Flyzan Holidays"
  },
  "description": "Complete 2026 guide to study in Japan from Bangladesh: MEXT scholarship, tuition in BDT, language schools, COE and student visa, work rules and costs.",
  "keywords": [
    "study in Japan from Bangladesh",
    "Japan student visa Bangladesh",
    "MEXT scholarship Bangladesh",
    "Japanese language school Bangladesh",
    "study in Japan cost in BDT",
    "Japan consultancy Dhaka",
    "Certificate of Eligibility Japan",
    "Japan university admission Bangladeshi students"
  ],
  "alternates": {
    "canonical": "https://www.flyzan.com/study-abroad/japan"
  },
  "robots": {
    "index": true,
    "follow": true
  },
  "openGraph": {
    "title": "Study in Japan from Bangladesh 2026 | Flyzan Holidays",
    "description": "Complete 2026 guide to study in Japan from Bangladesh: MEXT scholarship, tuition in BDT, language schools, COE and student visa, work rules and costs.",
    "url": "https://www.flyzan.com/study-abroad/japan",
    "siteName": "Flyzan Holidays",
    "type": "article",
    "locale": "en_BD",
    "images": [
      {
        "url": "https://www.flyzan.com/brand-kit/icons/og-default.jpg",
        "width": 1200,
        "height": 630,
        "alt": "Study in Japan from Bangladesh 2026 | Flyzan Holidays"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Study in Japan from Bangladesh 2026 | Flyzan Holidays",
    "description": "Complete 2026 guide to study in Japan from Bangladesh: MEXT scholarship, tuition in BDT, language schools, COE and student visa, work rules and costs.",
    "images": [
      "https://www.flyzan.com/brand-kit/icons/og-default.jpg"
    ]
  }
};

const BREADCRUMBS = [{"name": "Home", "href": "/"}, {"name": "Study abroad", "href": "/study-abroad"}, {"name": "Japan", "href": "/study-abroad/japan"}];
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
    "href": "/study-abroad/japan/tuition-fees-in-japan-for-bangladeshi-students",
    "title": "Tuition Fees in Japan for Bangladeshi Students in JPY and BDT",
    "description": "Tuition fees in Japan for Bangladeshi students in 2026: national and private universities, graduate school and language schools in yen and BDT."
  },
  {
    "href": "/study-abroad/japan/japan-student-visa-application-guide-dhaka",
    "title": "Japan Student Visa Application Guide in Dhaka: VFS, Documents and Steps",
    "description": "Step-by-step Japan student visa application in Dhaka for Bangladeshis in 2026: VFS Global, documents, interview, decision and arrival steps."
  }
];
const FAQS = [
  {
    "q": "Is Japan good for Bangladeshi students?",
    "a": "Yes for students who want a high-quality education, are ready to learn Japanese for daily life, and can plan funds carefully."
  },
  {
    "q": "Is study in Japan free for Bangladeshis?",
    "a": "No. Only scholarship holders such as MEXT recipients receive tuition exemption; most students pay tuition and living costs."
  },
  {
    "q": "How much does it cost to study in Japan from Bangladesh?",
    "a": "Plan roughly JPY 1.5–3 million for the first year including tuition and living, depending on school and city. Check the cost guides."
  },
  {
    "q": "Do Bangladeshis need a visa for Japan?",
    "a": "Yes. Students need a COE issued in Japan through the school, then a Student visa from the Embassy channel in Dhaka."
  },
  {
    "q": "Do I need Japanese to study in Japan?",
    "a": "For language schools you now need proof of A1 Japanese. For many university programmes you need N2 or higher unless you choose an English-taught programme."
  },
  {
    "q": "When should I start applying?",
    "a": "Start 9–12 months before the April intake; MEXT and university recommendation calls often open early in the year."
  },
  {
    "q": "Can I work while studying in Japan?",
    "a": "Yes with permission, up to 28 hours a week in term and 40 hours in long breaks, but earnings should not be your main funding."
  },
  {
    "q": "Does Flyzan Holidays guarantee a visa or scholarship?",
    "a": "No. Schools, the Immigration Services Agency, MEXT and the Embassy decide. Flyzan offers counseling and document support only."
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
        }
      ]
    },
    {
      "@type": "Article",
      "headline": "Study in Japan 2026: Complete Guide for Bangladeshi Students",
      "description": "Complete 2026 guide to study in Japan from Bangladesh: MEXT scholarship, tuition in BDT, language schools, COE and student visa, work rules and costs.",
      "inLanguage": "en",
      "datePublished": "2026-11-22",
      "dateModified": "2026-11-22",
      "mainEntityOfPage": "https://www.flyzan.com/study-abroad/japan",
      "keywords": "study in Japan from Bangladesh, Japan student visa Bangladesh, MEXT scholarship Bangladesh, Japanese language school Bangladesh, study in Japan cost in BDT, Japan consultancy Dhaka, Certificate of Eligibility Japan, Japan university admission Bangladeshi students",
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
          "name": "Is Japan good for Bangladeshi students?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes for students who want a high-quality education, are ready to learn Japanese for daily life, and can plan funds carefully."
          }
        },
        {
          "@type": "Question",
          "name": "Is study in Japan free for Bangladeshis?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Only scholarship holders such as MEXT recipients receive tuition exemption; most students pay tuition and living costs."
          }
        },
        {
          "@type": "Question",
          "name": "How much does it cost to study in Japan from Bangladesh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Plan roughly JPY 1.5–3 million for the first year including tuition and living, depending on school and city. Check the cost guides."
          }
        },
        {
          "@type": "Question",
          "name": "Do Bangladeshis need a visa for Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Students need a COE issued in Japan through the school, then a Student visa from the Embassy channel in Dhaka."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need Japanese to study in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For language schools you now need proof of A1 Japanese. For many university programmes you need N2 or higher unless you choose an English-taught programme."
          }
        },
        {
          "@type": "Question",
          "name": "When should I start applying?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Start 9–12 months before the April intake; MEXT and university recommendation calls often open early in the year."
          }
        },
        {
          "@type": "Question",
          "name": "Can I work while studying in Japan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes with permission, up to 28 hours a week in term and 40 hours in long breaks, but earnings should not be your main funding."
          }
        },
        {
          "@type": "Question",
          "name": "Does Flyzan Holidays guarantee a visa or scholarship?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Schools, the Immigration Services Agency, MEXT and the Embassy decide. Flyzan offers counseling and document support only."
          }
        }
      ]
    },
    {
      "@type": "Organization",
      "name": "Flyzan Holidays",
      "url": "https://www.flyzan.com",
      "telephone": "+8801631312524",
      "email": "info@flyzan.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dhaka",
        "addressCountry": "BD"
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
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">Study in Japan 2026: Complete Guide for Bangladeshi Students</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">Universities, Japanese language schools, MEXT scholarships, the Certificate of Eligibility and visa steps in Dhaka, work rules and honest advice. 63 detailed guides for Bangladeshi families.</p>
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
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Japan offers world-class universities and a large language-school pathway, but costs are higher than in Eastern Europe and the visa process is stricter.</li><li>Every student visa starts with a <strong>Certificate of Eligibility (COE)</strong> issued in Japan through your school; the visa is then applied for with the COE at the Embassy channel in Dhaka.</li><li>Since August 2026 the Embassy of Japan in Bangladesh notes that applicants to Japanese-language schools need proof of A1-level Japanese, such as JLPT N5 or JFT-Basic A1.</li><li>The <strong>MEXT (Japanese Government) scholarship</strong> is the main funded route; Bangladeshi embassy-recommendation applications go through the Ministry of Education in Bangladesh.</li><li>Students need permission to work part-time, limited to 28 hours a week in term and 40 hours in long holidays.</li></ul>
          </section>

          <nav aria-label="On this page" className="mt-6 rounded-xl border border-line bg-card p-5">
            <h2 className="text-lg font-bold text-fg">On this page</h2>
            <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm sm:grid-cols-2"><li><a href="#why-bangladeshi-students-consider-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Why Bangladeshi students consider Japan</a></li><li><a href="#japan-study-at-a-glance" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japan study at a glance</a></li><li><a href="#six-steps-from-dhaka-to-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Six steps from Dhaka to Japan</a></li><li><a href="#pathways-bangladeshi-students-choose" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Pathways Bangladeshi students choose</a></li><li><a href="#eligibility-questions-we-hear-every-week" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Eligibility questions we hear every week</a></li><li><a href="#avoiding-scams-and-risky-shortcuts" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Avoiding scams and risky shortcuts</a></li></ol>
          </nav>

          <article>
<section id="why-bangladeshi-students-consider-japan" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Why Bangladeshi students consider Japan</h2>
<p className="mt-4 leading-7 text-fg/80">Japan combines high-quality education, advanced technology, safe cities and strong links with industry. Public universities charge moderate tuition, scholarships such as MEXT and JASSO are available, and graduates can look for work in Japan through a job-hunting visa. Start with the roadmap in <Link href="/study-abroad/japan/study-in-japan-from-bangladesh" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">studying in Japan from Bangladesh</Link>, then compare <Link href="/study-abroad/japan/tuition-fees-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">tuition fees</Link> with <Link href="/study-abroad/japan/cost-of-living-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">the cost of living</Link>.</p><p className="mt-4 leading-7 text-fg/80">Japan is also demanding. Many programmes require Japanese, the visa process is document-heavy, funds requirements are high, and part-time work cannot cover all costs. Our guides explain these trade-offs, including how Japan compares in <Link href="/study-abroad/japan/japan-vs-south-korea-vs-germany-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japan vs South Korea vs Germany</Link>. If budget is your main concern, you may also read our <Link href="/study-abroad/hungary" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Study in Hungary</Link> and <Link href="/study-abroad/serbia" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Study in Serbia</Link> guides.</p>
</section>
<section id="japan-study-at-a-glance" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Japan study at a glance</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Topic</th><th scope="col" className="px-3 py-2 text-left font-bold">Typical position (2026)</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Main intakes</td><td className="px-3 py-2 align-top">April (main) and October; language schools usually admit in January, April, July and October</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Public university tuition</td><td className="px-3 py-2 align-top">Around JPY 540,000 – 650,000 a year plus a one-time admission fee of about JPY 280,000</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Private university tuition</td><td className="px-3 py-2 align-top">Often JPY 1,000,000 – 1,800,000 a year depending on field</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Language school costs</td><td className="px-3 py-2 align-top">Roughly JPY 600,000 – 800,000 a year in tuition, plus admission, materials and housing</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Monthly living cost</td><td className="px-3 py-2 align-top">About JPY 90,000 – 150,000, higher in Tokyo</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Main scholarship</td><td className="px-3 py-2 align-top">MEXT (Japanese Government) scholarship; also JASSO and university scholarships</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Visa route</td><td className="px-3 py-2 align-top">COE through the school, then Student visa at the Embassy channel in Dhaka</td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Work during study</td><td className="px-3 py-2 align-top">Up to 28 hours a week with permission; 40 hours in long breaks</td></tr></tbody></table></div><p className="mt-5 rounded-lg border-l-4 border-accent bg-accent/10 p-4 text-sm leading-6 text-fg/80">Figures use assumed rates of 1 JPY = about Tk 0.80 (roughly USD 1 = JPY 150) and are indicative planning estimates for 2026–2027, based on published university pages and Japanese official guidance. Fees, funds rules and exchange rates change, so always confirm with the school, the Immigration Services Agency of Japan (moj.go.jp/isa), the Embassy of Japan in Dhaka and an Flyzan Holidays counselor before paying anything.</p>
</section>
<section id="six-steps-from-dhaka-to-japan" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Six steps from Dhaka to Japan</h2>
<ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-fg/80"><li>Pick a pathway: university, graduate school, vocational college or language school, using <Link href="/study-abroad/japan/top-universities-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">top universities</Link> and <Link href="/study-abroad/japan/japanese-language-schools-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">language schools</Link>.</li><li>Check language needs with <Link href="/study-abroad/japan/japanese-language-requirements-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Japanese requirements</Link> and <Link href="/study-abroad/japan/english-taught-programs-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">English-taught programmes</Link>.</li><li>Choose funding: <Link href="/study-abroad/japan/mext-scholarship-guide-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">MEXT</Link>, <Link href="/study-abroad/japan/jasso-and-university-scholarships-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">JASSO and university awards</Link> or self-funding.</li><li>Apply using the <Link href="/study-abroad/japan/how-to-apply-to-japanese-universities" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">application guide</Link> and prepare for any <Link href="/study-abroad/japan/eju-exam-for-japanese-universities" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">EJU exam</Link>.</li><li>Prepare the <Link href="/study-abroad/japan/certificate-of-eligibility-coe-guide" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">COE</Link> documents and <Link href="/study-abroad/japan/financial-proof-requirements-for-japan-student-visa" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">financial proof</Link>.</li><li>Apply for the visa via the <Link href="/study-abroad/japan/japan-student-visa-application-guide-dhaka" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Dhaka visa guide</Link> and arrange <Link href="/study-abroad/japan/student-accommodation-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">accommodation</Link>.</li></ol>
</section>
<section id="pathways-bangladeshi-students-choose" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Pathways Bangladeshi students choose</h2>
<div className="mt-5 overflow-x-auto rounded-lg border border-line"><table className="min-w-full text-sm text-fg/80"><thead className="bg-secondary text-white"><tr><th scope="col" className="px-3 py-2 text-left font-bold">Pathway</th><th scope="col" className="px-3 py-2 text-left font-bold">Best for</th><th scope="col" className="px-3 py-2 text-left font-bold">Read</th></tr></thead><tbody><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Bachelor&apos;s at a university</td><td className="px-3 py-2 align-top">HSC graduates with strong grades and language skills</td><td className="px-3 py-2 align-top"><Link href="/study-abroad/japan/bachelors-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Bachelor&apos;s guide</Link></td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Master&apos;s or PhD</td><td className="px-3 py-2 align-top">Graduates seeking research and MEXT funding</td><td className="px-3 py-2 align-top"><Link href="/study-abroad/japan/masters-and-phd-in-japan-for-bangladeshi-students" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Master&apos;s and PhD guide</Link></td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">English-taught degree</td><td className="px-3 py-2 align-top">Students without Japanese</td><td className="px-3 py-2 align-top"><Link href="/study-abroad/japan/english-taught-programs-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">English programmes</Link></td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">Japanese language school</td><td className="px-3 py-2 align-top">Students planning Japanese-taught study or work</td><td className="px-3 py-2 align-top"><Link href="/study-abroad/japan/japanese-language-schools-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">Language schools</Link></td></tr><tr className="odd:bg-card even:bg-alt"><td className="px-3 py-2 align-top">KOSEN or vocational college</td><td className="px-3 py-2 align-top">Technical, practical careers</td><td className="px-3 py-2 align-top"><Link href="/study-abroad/japan/kosen-and-vocational-colleges-in-japan" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">KOSEN and vocational</Link></td></tr></tbody></table></div>
</section>
<section id="eligibility-questions-we-hear-every-week" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Eligibility questions we hear every week</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-fg/80"><li>Can I go after SSC? See <Link href="/study-abroad/japan/study-in-japan-after-ssc" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study in Japan after SSC</Link>.</li><li>Do I need IELTS or Japanese? See <Link href="/study-abroad/japan/study-in-japan-in-english-without-japanese" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study in English without Japanese</Link>.</li><li>I have a study gap. See <Link href="/study-abroad/japan/study-gap-and-japan-student-visa" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study gap guide</Link>.</li><li>I hold a diploma. See <Link href="/study-abroad/japan/study-in-japan-after-diploma" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">study in Japan after diploma</Link>.</li><li>Can my family join me? See <Link href="/study-abroad/japan/bring-family-to-japan-as-a-student" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">family and dependents</Link>.</li></ul>
</section>
<section id="avoiding-scams-and-risky-shortcuts" className="mt-10 scroll-mt-20">
<h2 className="text-2xl font-bold text-fg">Avoiding scams and risky shortcuts</h2>
<p className="mt-4 leading-7 text-fg/80">The Embassy of Japan in Bangladesh and the Immigration Services Agency screen student applications carefully, and weak or inconsistent files are refused. Never pay for fake bank statements, forged certificates or a &quot;guaranteed&quot; visa. Read <Link href="/study-abroad/japan/japan-student-visa-refusal-reasons" className="text-link font-semibold underline decoration-accent decoration-2 hover:text-primary-hover">common refusal reasons</Link> and verify every school on official sources before paying fees.</p>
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

          <section className="mt-14" aria-labelledby="directory-heading">
            <h2 id="directory-heading" className="text-2xl font-bold text-fg">Directory of all Japan study guides</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {NAV.map((g) => (
                <div key={g.label} className="rounded-xl border border-line bg-card p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-fg">{g.label}</h3>
                  <ul className="mt-3 space-y-1 text-sm">
                    {g.pages.map((pg) => (
                      <li key={pg.href}><Link href={pg.href} className="text-link hover:underline">{pg.label}</Link></li>
                    ))}
                  </ul>
                </div>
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
