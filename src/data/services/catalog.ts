import type { Faq, HubPage, ServiceCategory, ServicePage, TitledText } from "@/types";

/* -------------------------------------------------------------------------- */
/* Shared building blocks                                                     */
/* -------------------------------------------------------------------------- */

export const VISA_NOTICE =
  "Visa and entry decisions are made solely by the issuing government authority. Flyzan Holidays provides advisory and application support and does not guarantee approval, fees or processing times. Always confirm requirements with the official source.";

const defaultSteps: Record<ServiceCategory, TitledText[]> = {
  visa: [
    { title: "Free consultation", text: "Tell us your nationality, destination, purpose and travel dates so we can point you to the right visa category." },
    { title: "Document review", text: "We walk through your documents against the official checklist and flag gaps or inconsistencies early." },
    { title: "Application support", text: "We help you complete forms, organise supporting papers and book appointments where the destination requires them." },
    { title: "Submission & follow-up", text: "Your file is submitted through the official channel. The decision always rests with the issuing authority." },
  ],
  flight: [
    { title: "Share your plan", text: "Send your route, dates, number of travellers and baggage needs by form or WhatsApp." },
    { title: "Compare options", text: "We check available itineraries and explain fare rules, changes and baggage in plain language." },
    { title: "Confirm & ticket", text: "Choose your option and we complete the booking with the details exactly as on your passport." },
    { title: "Travel support", text: "Get help with changes, reissues and questions before you fly, subject to airline rules." },
  ],
  study: [
    { title: "Profile discussion", text: "We learn about your academics, goals and budget to shape a realistic shortlist." },
    { title: "Shortlist & plan", text: "We help you compare countries, programmes and intakes and map out a timeline." },
    { title: "Application support", text: "We guide you through application documents, statements and financial evidence." },
    { title: "Visa & pre-departure", text: "We support the student visa process and prepare you for travel. Admission and visa decisions remain with institutions and governments." },
  ],
  scholarship: [
    { title: "Eligibility check", text: "We review your academic record and goals against the criteria of the funding bodies you are considering." },
    { title: "Opportunity shortlist", text: "You receive a list of funding routes to research on official pages, ordered by fit and deadline." },
    { title: "Application preparation", text: "We help you organise documents, recommendation requests and personal statements." },
    { title: "Deadline tracking", text: "We help you build a calendar so nothing is missed. Awards are decided only by the funding provider." },
  ],
  template: [
    { title: "Tell us what you need", text: "Share your destination, purpose and circumstances." },
    { title: "Get the right structure", text: "We provide the structure and wording points to cover for your case." },
    { title: "Personalise it", text: "Adapt it with your real details. Never submit information that is not true." },
    { title: "Optional review", text: "Ask our team to review your draft before you submit." },
  ],
  tour: [
    { title: "Tell us your plans", text: "Share destination ideas, dates, group size and interests." },
    { title: "Receive a proposal", text: "We prepare an itinerary and written inclusions so you know exactly what is covered." },
    { title: "Confirm & document", text: "Once you approve, we confirm services and help with travel documents." },
    { title: "Travel with support", text: "Stay in touch with our team before and during your trip." },
  ],
  activity: [
    { title: "Choose your experience", text: "Tell us your date, group size and preferences." },
    { title: "Review details", text: "We confirm what is included, timings and meeting points in writing." },
    { title: "Book", text: "Confirm your booking with the details we agree." },
    { title: "Enjoy", text: "Our team stays reachable by WhatsApp if anything changes." },
  ],
  corporate: [
    { title: "Discovery call", text: "We learn about your travel patterns, approval flow and reporting needs." },
    { title: "Proposal", text: "We outline how bookings, support and invoicing will work for your team." },
    { title: "Onboarding", text: "We set up traveller profiles and a single point of contact." },
    { title: "Ongoing support", text: "Request bookings and changes through one dedicated channel." },
  ],
  info: [
    { title: "Ask your question", text: "Share your nationality, destination and purpose." },
    { title: "Check official sources", text: "We direct you to the authority that publishes the current rules." },
    { title: "Prepare your file", text: "We help you organise what is actually required for your case." },
    { title: "Apply with confidence", text: "Submit through the official channel with our review beforehand if you wish." },
  ],
};

type HL = [string, string];
type FQ = [string, string];

interface Spec {
  path: string;
  cat: ServiceCategory;
  label: string;
  metaTitle: string;
  desc: string;
  h1: string;
  eyebrow: string;
  intro: string;
  hl: HL[];
  faq: FQ[];
  rel: string[];
  checklist?: [string, string[]];
  notice?: string;
  service?: string;
}

const faqs = (f: FQ[]): Faq[] => f.map(([q, a]) => ({ q, a }));

function svc(s: Spec): ServicePage {
  return {
    path: s.path,
    label: s.label,
    category: s.cat,
    metaTitle: s.metaTitle,
    metaDescription: s.desc,
    h1: s.h1,
    eyebrow: s.eyebrow,
    intro: s.intro,
    highlights: s.hl.map(([title, text]) => ({ title, text })),
    steps: defaultSteps[s.cat],
    checklist: s.checklist ? { title: s.checklist[0], items: s.checklist[1] } : undefined,
    faqs: faqs(s.faq),
    related: s.rel,
    notice: s.notice ?? (s.cat === "visa" ? VISA_NOTICE : undefined),
    inquiryService: s.service,
  };
}

/* -------------------------------------------------------------------------- */
/* Service (leaf) pages                                                       */
/* -------------------------------------------------------------------------- */

export const servicePages: ServicePage[] = [
  /* ------------------------------ VISA ------------------------------ */
  svc({
    path: "/visa/tourist-visa", cat: "visa", label: "Tourist Visa", service: "Tourist visa",
    metaTitle: "Tourist Visa Assistance",
    desc: "Get guidance on tourist visa categories, documents and appointments for popular destinations. Book a free consultation with Flyzan Holidays.",
    h1: "Tourist visa assistance", eyebrow: "Visa services",
    intro: "Planning a holiday, family visit or short trip abroad? We help you understand which visitor visa fits your plan and prepare an application file that is organised, consistent and complete.",
    hl: [
      ["Right category first", "Visitor, transit and eVisa routes differ by destination and nationality. We help you choose before you pay any fee."],
      ["Consistent documents", "Itinerary, accommodation, funds and purpose of travel need to tell the same story. We check that they do."],
      ["Appointment guidance", "Where an embassy, consulate or application centre appointment is needed, we explain how to book and what to bring."],
      ["Plain-language answers", "Ask us anything in English or Bangla over WhatsApp or email."],
    ],
    checklist: ["Documents commonly asked for", ["Passport with sufficient validity and blank pages", "Recent passport-style photographs to the destination's specification", "Completed application form or online application confirmation", "Proof of funds such as bank statements", "Accommodation and travel itinerary", "Evidence of ties to your home country, such as employment or study letters"]],
    faq: [
      ["How long does a tourist visa take?", "It depends on the destination, your nationality and the time of year. We never quote fixed timelines because only the issuing authority can confirm them. Start early and check the official source."],
      ["Do I need a flight ticket before applying?", "Some destinations ask for an itinerary rather than a paid ticket. We tell you what is expected for your destination so you do not book non-refundable travel too early."],
      ["Can you guarantee my visa?", "No. Only the issuing authority makes the decision. We help you apply correctly and completely."],
    ],
    rel: ["/visa/student-visa", "/visa/business-visa", "/visa-requirements", "/visa-appointment", "/visa/schengen", "/visa/from-dubai", "/visa/from-bangladesh"],
  }),
  svc({
    path: "/visa/student-visa", cat: "visa", label: "Student Visa", service: "Student visa",
    metaTitle: "Student Visa Guidance",
    desc: "Understand student visa routes, financial evidence and interview preparation for popular study destinations with Flyzan Holidays.",
    h1: "Student visa guidance", eyebrow: "Visa services",
    intro: "Once you hold an offer from an institution, the student visa file becomes the next big step. We help you understand what the destination expects and present your documents clearly and honestly.",
    hl: [
      ["Offer-to-visa planning", "We map the steps after your offer letter so deposits, funds and appointments are in the right order."],
      ["Financial evidence", "Each country accepts specific forms of proof of funds. We explain what to prepare and how to present it."],
      ["Interview preparation", "Where a visa interview applies, we help you practise explaining your study plan truthfully and confidently."],
      ["Joined-up support", "Combine with our study abroad team for one continuous journey from shortlist to departure."],
    ],
    checklist: ["Typical student visa documents", ["Valid passport", "Offer or admission confirmation from the institution", "Academic transcripts and certificates", "English-language test evidence where required", "Proof of funds and, if applicable, sponsor documents", "Statement of purpose or study plan"]],
    faq: [
      ["Can I work while on a student visa?", "Rules differ for each country and change over time. Check the official government page for your destination; we will point you to it."],
      ["What if my visa is refused?", "Refusal letters usually explain the reason. We can help you understand the letter and discuss options such as reapplying with corrected evidence. We do not promise outcomes."],
      ["Do you help with dependants?", "Rules for family members vary. Contact us with your situation and we will tell you where to check."],
    ],
    rel: ["/study-abroad", "/study-abroad/countries", "/scholarships", "/templates/cover-letter", "/visa-requirements"],
  }),
  {
    ...svc({
      path: "/visa/from-dubai", cat: "visa", label: "Visa Help from Dubai", service: "Visa services from Dubai",
      metaTitle: "Visa Help for UAE Residents",
      desc: "Visa guidance for UAE residents from Flyzan's Business Bay office: Schengen, UK, USA, Canada and student visas, with official-source checklists.",
      h1: "Visa and travel services from Dubai (UAE)", eyebrow: "Visa services",
      intro: "Living in the UAE changes where you apply and which documents you show, even when your passport decides whether you need a visa at all. We help UAE residents, including the large Bangladeshi community in the Emirates, prepare clear and consistent applications.",
      hl: [
        ["Apply from your country of residence", "Embassies generally process applications from people who legally live where the mission operates. Which mission covers UAE residents, and whether it works through a visa application centre, is stated on the destination's official page. We help you find it and book the right appointment."],
        ["Residence permit and Emirates ID", "UAE-based applicants are commonly asked for a valid residence permit and Emirates ID next to the passport. Each embassy sets its own rule on how long the permit must remain valid, so check this before you book flights or hotels."],
        ["Employer and income documents", "Salary certificates, recent payslips, a leave or no-objection letter and personal bank statements are common for employees. Business owners usually show a trade licence and company bank records. The embassy decides how many months and what format."],
        ["Bangladeshi residents in the UAE", "Your passport decides the visa requirement, while your residence decides where you apply. We explain both, then help you keep passport, residence and income documents consistent."],
        ["Family and sponsored residents", "Dependants on a family residence visa usually show the sponsor's documents and proof of relationship. Embassies publish which papers they expect for spouses, children and parents."],
        ["One team for the whole trip", "Our Business Bay office also arranges flights, tour packages, desert safari and airport transfers, so your visa file and bookings tell the same story."],
      ],
      checklist: ["Typical documents for UAE-based applicants", ["Passport with the validity the embassy requires", "UAE residence permit and Emirates ID", "Recent personal bank statements for the months the embassy lists", "Salary certificate and recent payslips, or trade licence for business owners", "Employer leave or no-objection letter where requested", "Itinerary and accommodation for your dates", "Travel medical insurance where the destination requires it"]],
      faq: [
        ["Can I apply for a Schengen visa from Dubai?", "Yes, if the destination's embassy or visa centre in the UAE covers your residence. Apply to the country where you will spend the most days, or the country of first entry if the stays are equal. Check the embassy page for the current process. Only the authority decides."],
        ["Does living in the UAE change whether I need a visa?", "No. Visa requirements follow the passport you travel on. Your UAE residence mainly decides where you submit the application and which supporting documents you show."],
        ["Do you help with UK, USA and Canada visas from Dubai?", "Yes. We help you understand the forms, documents and appointment steps, and point you to the official sources: gov.uk for the UK, travel.state.gov for the USA and canada.ca for Canada."],
        ["Which documents show my ties to the UAE?", "Commonly a residence permit, Emirates ID, employment letter or trade licence, salary evidence and tenancy details. Embassies set what they accept."],
        ["Can you also book flights and tours?", "Yes. We can arrange flights, tour packages and transfers alongside your visa file, but we advise you to avoid non-refundable bookings until the visa decision."],
        ["Can you guarantee my visa?", "No. Visa decisions are made only by the issuing authority. We help you apply completely and honestly."],
      ],
      rel: ["/visa/tourist-visa", "/visa/student-visa", "/visa/schengen", "/visa/united-kingdom", "/visa/canada", "/contact/dubai", "/flights/international", "/tours/international"],
    }),
    steps: [
      { title: "Tell us your passport and destination", text: "Share your nationality, UAE residence status, destination and travel dates so we can identify the right visa category and the mission that handles your application." },
      { title: "Match documents to the official list", text: "We compare your residence, income and travel documents against the embassy's published checklist and flag gaps early." },
      { title: "Book the appointment", text: "We explain how to book through the embassy or its visa application centre and what to carry on the day." },
      { title: "Submit and follow up", text: "You submit through the official channel and track the outcome. The decision always rests with the issuing authority." },
    ],
  },
  {
    ...svc({
      path: "/visa/from-bangladesh", cat: "visa", label: "Visa Help from Bangladesh", service: "Visa services from Bangladesh",
      metaTitle: "Visa Help from Bangladesh",
      desc: "Visa guidance for travellers in Bangladesh from Flyzan's Dhaka office: tourist, student and business visas, document checklists and official sources.",
      h1: "Visa and travel services from Bangladesh (Dhaka)", eyebrow: "Visa services",
      intro: "Applications from Bangladesh often hinge on financial and tax documents, correct translations and the right appointment channel. We help you understand what each destination lists and prepare a file that is organised and truthful.",
      hl: [
        ["Know where to apply", "Missions and visa application centres for Bangladeshi applicants differ by destination. The official page names the current centre, appointment method and payment steps, and we walk you through them."],
        ["Financial and tax documents", "Embassies commonly ask for bank statements, and some also ask for a tax return, TIN certificate or business papers. Requirements differ by country and visa type, so we point you to what the destination actually lists."],
        ["Employees and business owners", "Employees usually show an employment letter and salary evidence. Business owners typically show a trade licence and business bank records. The embassy's list is the final word."],
        ["Student pathway", "Students prepare an offer from the institution, academic documents and proof of funds. Many destinations require certified or translated certificates, which takes time, so start early."],
        ["Umrah, tours and flights", "Beyond visas, our Dhaka team plans Umrah, tour packages and air tickets so your documents and bookings match."],
        ["Plain-language support", "Ask us in English or Bangla by phone, WhatsApp or at our Sign Board office in Dhaka."],
      ],
      checklist: ["Documents commonly asked for from Bangladesh", ["Passport with the validity the embassy requires", "National ID card and recent passport-style photographs", "Bank statements for the months the embassy lists", "Tax return or TIN certificate where the embassy asks for it", "Employment letter and salary evidence, or trade licence for business owners", "Itinerary and accommodation for your dates", "Travel medical insurance where the destination requires it"]],
      faq: [
        ["What documents do Bangladeshi applicants usually need?", "A passport, photographs, bank statements, employment or business proof and a travel plan are common. Each embassy publishes its own list, which we help you follow."],
        ["Do I need a TIN certificate for a visa?", "Some embassies ask for tax documents and others do not. Use the destination's official checklist. We tell you what is listed so you do not submit unnecessary papers."],
        ["Can I apply for a student visa from Bangladesh?", "Yes, once you hold an offer from an accredited institution. Our student visa guides by country explain the official steps and link to the authority."],
        ["How early should I apply?", "Start when the official window opens and allow time for appointments and document preparation. We never quote fixed processing times because only the authority can confirm them."],
        ["Do you help with Umrah packages?", "Yes. See our Umrah page for planning support. Pilgrimage visa rules are set by the Saudi authorities."],
        ["Can you guarantee my visa?", "No. Visa decisions are made only by the issuing authority."],
      ],
      rel: ["/visa/tourist-visa", "/visa/student-visa", "/visa/schengen", "/tours/umrah", "/study-abroad", "/contact/bangladesh", "/flights/international"],
    }),
    steps: [
      { title: "Tell us your destination and purpose", text: "Share where you want to go, why, and when, so we can identify the right visa category." },
      { title: "Check the official checklist together", text: "We compare your passport, financial, tax and employment documents with the official list and highlight gaps." },
      { title: "Prepare translations and copies", text: "We explain which documents need certification or translation so nothing delays the appointment." },
      { title: "Book, submit and follow up", text: "Book through the official channel and submit. Only the authority can decide the outcome." },
    ],
  },
  svc({
    path: "/visa/business-visa", cat: "visa", label: "Business Visa", service: "Business visa",
    metaTitle: "Business Visa Support",
    desc: "Support for business visit visas: invitation letters, company documents and appointment planning for professionals and teams.",
    h1: "Business visa support", eyebrow: "Visa services",
    intro: "Meetings, trade fairs and site visits often need a business visit visa that is separate from tourism. We help individuals and teams prepare consistent supporting documents and timelines.",
    hl: [
      ["Invitation & host letters", "Many destinations ask for an invitation from the host company. We explain what it should contain."],
      ["Company documents", "We help you assemble employment or business-ownership evidence that matches your stated purpose."],
      ["Team applications", "Travelling with colleagues? We coordinate documents and appointments for the whole group."],
      ["Link with corporate travel", "Flights, hotels and visas managed together through our corporate travel desk."],
    ],
    faq: [
      ["Is a business visa the same as a work visa?", "No. A business visit usually allows meetings and short professional activities, not employment. Check the allowed activities on the official page."],
      ["Who writes the invitation letter?", "Normally the host company at your destination. We can share a checklist of what it should include."],
    ],
    rel: ["/templates/invitation-letter", "/corporate-travel", "/visa/work-visa", "/flights/corporate"],
  }),
  svc({
    path: "/visa/work-visa", cat: "visa", label: "Work Visa", service: "Work visa",
    metaTitle: "Work Visa Advisory",
    desc: "Advisory on work permit and employment visa routes, employer sponsorship and document preparation. Free consultation with Flyzan Holidays.",
    h1: "Work visa advisory", eyebrow: "Visa services",
    intro: "Work visas usually depend on an employer, a recognised occupation and a defined process. We help you understand the route that applies and prepare your own documents carefully.",
    hl: [
      ["Route clarity", "Understand whether you need sponsorship, a points-based assessment or a labour-market approval before you apply."],
      ["Document readiness", "Qualifications, experience letters and police or medical certificates often take time. Start them early."],
      ["Beware of unsafe offers", "We help you recognise unrealistic job promises and unauthorised recruiters."],
    ],
    faq: [
      ["Do you find jobs overseas?", "We provide visa advisory and document support. We do not promise jobs. Verify any employer through official channels."],
      ["Can I change employers later?", "Many routes tie the visa to one employer. Check the conditions on the official page before accepting an offer."],
    ],
    rel: ["/visa/business-visa", "/visa-requirements", "/visa-processing-time", "/templates/cover-letter"],
    notice: VISA_NOTICE + " Never pay anyone who promises a guaranteed overseas job.",
  }),

  /* --------------------------- VISA INFORMATION --------------------------- */
  svc({
    path: "/visa-processing-time", cat: "info", label: "Visa Processing Time",
    metaTitle: "Visa Processing Time Guide",
    desc: "Why visa processing times vary, what affects them and how to plan your application timeline. Check official sources and speak to Flyzan.",
    h1: "Visa processing time: how to plan", eyebrow: "Visa information",
    intro: "Processing times change by embassy, season, nationality and application type. Instead of quoting numbers that may be out of date, we show you what influences timing and how to build a safe buffer into your plans.",
    hl: [
      ["What affects timing", "Visa category, completeness of documents, biometrics or interview scheduling, peak travel seasons and any additional checks."],
      ["Where to find real figures", "The official embassy or immigration website publishes current guidance. We link to the right source for your destination."],
      ["Plan a buffer", "Apply as early as the authority allows, avoid non-refundable bookings until your visa is issued, and keep copies of every document."],
      ["Do not rely on rumours", "Social media posts and agent claims are not official. Confirm any timeline in writing from the authority."],
    ],
    faq: [
      ["Can Flyzan speed up my visa?", "We can help you avoid delays caused by missing or inconsistent documents. We cannot influence how fast a government authority decides."],
      ["Do expedited services exist?", "Some authorities offer priority options for an extra official fee. Check the official page of your destination."],
    ],
    rel: ["/visa-requirements", "/visa-appointment", "/visa", "/contact"],
    notice: VISA_NOTICE,
  }),
  svc({
    path: "/visa-requirements", cat: "info", label: "Visa Requirements", service: "Visa requirements check",
    metaTitle: "Visa Requirements Checklist",
    desc: "A practical framework for checking visa requirements by nationality, destination and purpose, plus a general document checklist.",
    h1: "Check your visa requirements", eyebrow: "Visa information",
    intro: "Requirements depend on three things: the passport you hold, the country you are visiting and why you are going. Use this page as a framework, then confirm the exact rules on the official government source.",
    hl: [
      ["Start with nationality", "A visa-free, eVisa or embassy-visa rule may apply to your passport even if it does not apply to a friend's."],
      ["Match the purpose", "Tourism, study, business and work are separate categories with different documents."],
      ["Check transit too", "Connecting flights through some countries can require a transit visa. Review your whole route."],
      ["Keep documents consistent", "Names, dates and financial details must match across every file you submit."],
    ],
    checklist: ["General document checklist", ["Passport valid for the period the destination requires", "Passport-style photographs to the destination's specification", "Application form or online submission receipt", "Evidence of funds for the trip", "Accommodation and itinerary information", "Letters from employer, school or sponsor where relevant"]],
    faq: [
      ["Where is the most reliable information?", "The destination government's official immigration or foreign ministry website, or its embassy in your country."],
      ["Can you check my case?", "Yes. Use the search on our home page to open the destination guide, then book a free consultation for case-specific advice."],
    ],
    rel: ["/visa", "/visa-processing-time", "/visa-appointment", "/visa-disclaimer"],
  }),
  svc({
    path: "/visa-appointment", cat: "info", label: "Visa Appointment", service: "Visa appointment",
    metaTitle: "Visa Appointment Guidance",
    desc: "How visa appointments, biometrics and interviews work, with tips to prepare so you arrive ready. Support from Flyzan Holidays.",
    h1: "Visa appointment guidance", eyebrow: "Visa information",
    intro: "Many visa applications include an in-person step such as biometrics, document submission or an interview. We explain what to expect and help you prepare so the visit is smooth.",
    hl: [
      ["Know who runs the appointment", "Some are handled by the embassy, others by an authorised visa application centre. Use only the official booking links."],
      ["Bring originals and copies", "Take the originals of every document you submitted, plus clean copies, in the order of the official checklist."],
      ["Arrive prepared", "Be on time, dress neatly, and answer questions honestly and concisely."],
    ],
    faq: [
      ["Can you book the appointment for me?", "Where the system allows it, we can guide you or help you complete the booking. Only use the authority's official booking channel."],
      ["What if no slots are available?", "Slots open and close at the authority's discretion. Check regularly and ask us for options such as other application centres, where permitted."],
    ],
    rel: ["/visa-processing-time", "/visa-requirements", "/visa/tourist-visa", "/visa/student-visa"],
  }),

  /* ------------------------------ FLIGHTS ------------------------------ */
  svc({
    path: "/flights/international", cat: "flight", label: "International Flights", service: "International flights",
    metaTitle: "International Flight Booking",
    desc: "Request international flight options from Bangladesh, Dubai and beyond. Clear fare rules, baggage guidance and WhatsApp support.",
    h1: "International flight booking", eyebrow: "Flights",
    intro: "Tell us where and when you want to travel and we will share available options with the fare rules explained clearly. We do not publish fares on this site, because airline prices and availability change constantly.",
    hl: [
      ["Request-based quotes", "Send your route and dates and receive current options instead of out-of-date price lists."],
      ["Fare rules in plain language", "Understand changes, refunds and baggage before you pay."],
      ["Visa-aware planning", "Choose dates and routes that fit your visa timeline and transit requirements."],
      ["WhatsApp support", "Reach our team directly for questions before and after booking."],
    ],
    faq: [
      ["Do you list prices online?", "No. Fares change by the minute, so we provide a quote on request."],
      ["Should I book before my visa is approved?", "Where possible, wait or choose flexible fares. Ask us to explain the risks for your destination."],
    ],
    rel: ["/flights/domestic", "/flights/group-booking", "/flights/corporate", "/visa"],
  }),
  svc({
    path: "/flights/domestic", cat: "flight", label: "Domestic Flights", service: "Domestic flights",
    metaTitle: "Domestic Flight Booking",
    desc: "Book domestic flights with help from Flyzan Holidays. Share your route and dates for options and fare rule guidance.",
    h1: "Domestic flight booking", eyebrow: "Flights",
    intro: "For short hops between cities, schedules and baggage allowances still matter. We help you compare available domestic options and book the one that fits.",
    hl: [
      ["Route & schedule options", "Share your cities and dates and we reply with available flights."],
      ["Baggage and change rules", "We explain what is included so there are no surprises at the airport."],
      ["Combine with other services", "Add hotel, airport transfer or onward international flights through the same team."],
    ],
    faq: [
      ["Can you book for a group?", "Yes. For larger groups see our group booking page."],
      ["Can I change my domestic ticket?", "Change and refund conditions depend on the fare and airline. We explain them before you confirm."],
    ],
    rel: ["/flights/international", "/flights/group-booking", "/activities/airport-transfer"],
  }),
  svc({
    path: "/flights/group-booking", cat: "flight", label: "Group Booking", service: "Group flight booking",
    metaTitle: "Group Flight Booking",
    desc: "Group flight bookings for families, pilgrims, students, teams and events. Request a group quote from Flyzan Holidays.",
    h1: "Group flight booking", eyebrow: "Flights",
    intro: "Moving ten or more people together takes planning: names, deposits, payment deadlines and seat allocation all matter. We coordinate the details so your group travels together.",
    hl: [
      ["One coordinator", "A single point of contact keeps passenger lists and deadlines in order."],
      ["Clear group terms", "We explain airline conditions for name changes, deposits and cancellations before you commit."],
      ["Suitable for many groups", "Families, student groups, pilgrims, company teams and events."],
    ],
    faq: [
      ["What is the minimum group size?", "Airlines set their own group definitions. Tell us your numbers and we will confirm what applies."],
      ["Can you arrange visas for the group?", "We can help coordinate documents and appointments for the whole group. See our visa services."],
    ],
    rel: ["/flights/international", "/tours/group", "/tours/umrah", "/corporate-travel"],
  }),
  svc({
    path: "/flights/corporate", cat: "corporate", label: "Corporate Flights", service: "Corporate flights",
    metaTitle: "Corporate Flight Booking",
    desc: "Business flight booking with dedicated support, traveller profiles and flexible fare guidance for companies and teams.",
    h1: "Corporate flight booking", eyebrow: "Flights",
    intro: "Business travel needs speed, flexibility and accountability. We provide a dedicated booking channel for companies, with fare options explained and changes handled quickly.",
    hl: [
      ["Dedicated channel", "One team and one contact for your company's bookings."],
      ["Flexible fare guidance", "We suggest options that suit meeting schedules that may change."],
      ["Documentation support", "Invoices and booking records provided as required by your finance team."],
    ],
    faq: [
      ["Do you offer credit terms?", "Commercial terms are discussed with each company. Contact us through the B2B inquiry form."],
      ["Can you manage visas for staff?", "Yes, our visa team can coordinate with your travel desk. See business visa support."],
    ],
    rel: ["/corporate-travel", "/b2b/partner-inquiry", "/visa/business-visa", "/flights/group-booking"],
  }),

  /* ------------------------------ STUDY ------------------------------ */
  svc({
    path: "/study-abroad/universities", cat: "study", label: "Universities", service: "University selection",
    metaTitle: "Choosing a University Abroad",
    desc: "A practical framework to shortlist universities abroad by accreditation, programme fit, location and budget, with Flyzan guidance.",
    h1: "Choosing a university abroad", eyebrow: "Study abroad",
    intro: "Rankings are only one input. We help you build a shortlist based on recognition, programme content, location, intake dates and total cost. We do not list institutions we have not verified.",
    hl: [
      ["Check recognition first", "Make sure the institution and programme are recognised by the national education authority in the destination country."],
      ["Look at the programme", "Compare modules, assessment style, practical components and graduate outcomes published by the university."],
      ["Understand total cost", "Tuition, living costs, insurance and travel together decide whether a plan is realistic."],
      ["Consider location", "City size, climate, transport and community support affect daily life more than many students expect."],
    ],
    faq: [
      ["Do you represent specific universities?", "We will clearly tell you if and when we have an official arrangement. Any partner list is published only once verified."],
      ["Can I apply directly myself?", "Yes. Many institutions accept direct applications. We offer guidance and review for those who want support."],
    ],
    rel: ["/study-abroad/countries", "/study-abroad", "/scholarships", "/visa/student-visa"],
  }),

  /* ---------------------------- SCHOLARSHIPS ---------------------------- */
  svc({
    path: "/scholarships/undergraduate", cat: "scholarship", label: "Undergraduate", service: "Undergraduate scholarships",
    metaTitle: "Undergraduate Scholarship Guide",
    desc: "How to search for undergraduate scholarships abroad: types of funding, eligibility checks and application preparation.",
    h1: "Undergraduate scholarships", eyebrow: "Scholarships",
    intro: "Funding for bachelor's study comes from governments, universities and private foundations. We explain the types that exist and help you prepare strong, honest applications.",
    hl: [
      ["Know the funding types", "Merit awards, need-based aid, government scholarships and fee waivers each have different rules."],
      ["Start early", "Many undergraduate scholarships close months before the programme starts."],
      ["Build a clear profile", "Grades, activities and recommendation letters should tell a consistent story."],
    ],
    faq: [
      ["Do you guarantee scholarships?", "No. Awards are decided by the funding provider. We help you apply as well as you can."],
      ["Where should I search?", "Start with the official websites of the universities and governments you are interested in."],
    ],
    rel: ["/scholarships/masters", "/scholarships/phd", "/study-abroad", "/templates/cover-letter"],
  }),
  svc({
    path: "/scholarships/masters", cat: "scholarship", label: "Master's", service: "Master's scholarships",
    metaTitle: "Master's Scholarship Guide",
    desc: "Find and prepare for master's scholarships: eligibility, research proposals, references and deadlines explained clearly.",
    h1: "Master's scholarships", eyebrow: "Scholarships",
    intro: "Master's funding can include government awards, university scholarships, assistantships and employer sponsorships. We help you identify what fits and prepare the documents that matter.",
    hl: [
      ["Clear eligibility check", "Work experience, grades and field of study often decide whether you are eligible."],
      ["Statement of purpose", "We give feedback on structure and clarity while keeping your own voice."],
      ["References", "Plan early so referees have time to write specific, strong letters."],
    ],
    faq: [
      ["Is work experience required?", "It depends on the scholarship. Always read the official criteria."],
      ["Can I apply to many scholarships?", "Yes, as long as each application is tailored and accurate."],
    ],
    rel: ["/scholarships/phd", "/scholarships/undergraduate", "/study-abroad/countries", "/visa/student-visa"],
  }),
  svc({
    path: "/scholarships/phd", cat: "scholarship", label: "PhD", service: "PhD scholarships",
    metaTitle: "PhD Funding & Scholarship Guide",
    desc: "Understand PhD funding routes, supervisor outreach and research proposals. Practical preparation guidance from Flyzan Holidays.",
    h1: "PhD funding and scholarships", eyebrow: "Scholarships",
    intro: "Doctoral funding is often linked to a project, a supervisor or a national scholarship. Preparation centres on your research idea, so we focus on helping you present it well.",
    hl: [
      ["Contact supervisors carefully", "A short, specific email that shows you understand their work is more effective than a mass message."],
      ["Research proposal basics", "Define the problem, why it matters, your method and a realistic timeline."],
      ["Funded vs self-funded", "Understand which route you are applying for and what that means for living costs."],
    ],
    faq: [
      ["Can you write my proposal?", "No. We provide structure and feedback so the proposal remains your own work."],
      ["Do all PhDs come with funding?", "No. Funding differs by country, university and project."],
    ],
    rel: ["/scholarships/masters", "/study-abroad/universities", "/visa/student-visa"],
  }),

  /* ------------------------------ TEMPLATES ------------------------------ */
  svc({
    path: "/templates/visa", cat: "template", label: "Visa Templates", service: "Visa templates",
    metaTitle: "Visa Application Templates",
    desc: "Guides for structuring common visa application documents: purpose statements, financial summaries and supporting letters.",
    h1: "Visa application templates", eyebrow: "Templates",
    intro: "A clear structure helps officers understand your case quickly. These guides explain what each common document should cover so you can write it accurately in your own words.",
    hl: [
      ["Purpose of travel statement", "State where you are going, why, for how long and who is paying."],
      ["Financial summary", "Summarise income sources and savings, matching the attached statements."],
      ["Ties to home", "Explain employment, studies or family commitments that show you plan to return."],
    ],
    checklist: ["Every supporting letter should include", ["Your full name exactly as on the passport", "Dates and purpose of travel", "Contact details of the author, where relevant", "Date and signature", "Facts that can be verified from your attached documents"]],
    faq: [
      ["Can I copy a template word for word?", "Avoid it. Officers see many similar letters. Use the structure and write your own facts."],
      ["Can your team review my draft?", "Yes. Contact us for a review before you submit."],
    ],
    rel: ["/templates/cover-letter", "/templates/invitation-letter", "/templates/travel", "/visa-requirements"],
  }),
  svc({
    path: "/templates/travel", cat: "template", label: "Travel Templates", service: "Travel templates",
    metaTitle: "Travel Document Templates",
    desc: "Itinerary, consent letter and travel plan structure guides to keep your trip documents clear and organised.",
    h1: "Travel document templates", eyebrow: "Templates",
    intro: "Well-organised travel documents reduce stress at the embassy and at the airport. Use these structure guides for itineraries, parental consent letters and accommodation summaries.",
    hl: [
      ["Day-by-day itinerary", "List dates, cities, accommodation and main activities in a simple table."],
      ["Consent for minors", "When a child travels without both parents, a consent letter with contact details is commonly requested. Check the destination's rules."],
      ["Accommodation summary", "Include the property name, address and booking reference that match your reservation."],
    ],
    faq: [
      ["Do I need a notarised letter?", "Some destinations ask for it in specific cases. Check the official guidance."],
      ["Should itineraries include flights?", "Include flight details if you have them, or state your planned dates if not yet booked."],
    ],
    rel: ["/templates/visa", "/templates/invitation-letter", "/tours/family", "/flights/international"],
  }),
  svc({
    path: "/templates/cover-letter", cat: "template", label: "Cover Letter", service: "Cover letter templates",
    metaTitle: "Visa Cover Letter Guide",
    desc: "How to write a clear visa or application cover letter: structure, tone and mistakes to avoid. Review support from Flyzan.",
    h1: "Cover letter guide", eyebrow: "Templates",
    intro: "A cover letter introduces your file in a single page. It should be factual, polite and consistent with your other documents.",
    hl: [
      ["Opening", "State who you are, what you are applying for and the dates."],
      ["Body", "Explain purpose, funding, accommodation and your plan to return or continue your studies."],
      ["Closing", "List the enclosed documents and provide your contact details."],
      ["Mistakes to avoid", "Inconsistent dates, exaggerated claims, unexplained gaps and copied text."],
    ],
    faq: [
      ["How long should it be?", "One page is usually enough unless the authority says otherwise."],
      ["Can you proofread mine?", "Yes, contact our team with your draft."],
    ],
    rel: ["/templates/visa", "/visa/student-visa", "/visa/work-visa", "/scholarships/masters"],
  }),
  svc({
    path: "/templates/invitation-letter", cat: "template", label: "Invitation Letter", service: "Invitation letter templates",
    metaTitle: "Invitation Letter Guide",
    desc: "What an invitation letter for a visa should contain: host details, purpose, dates and responsibility for costs.",
    h1: "Invitation letter guide", eyebrow: "Templates",
    intro: "Invitation letters are common for family and business visits. The letter should come from your host and be accurate, specific and signed.",
    hl: [
      ["Host details", "Full name, address, contact information and, where relevant, status in the country."],
      ["Visit details", "Guest's full name as on the passport, relationship or business purpose, and dates."],
      ["Costs and accommodation", "State who covers expenses and where the guest will stay."],
    ],
    faq: [
      ["Does an invitation guarantee a visa?", "No. It is a supporting document only."],
      ["Is there a mandatory format?", "Some countries have official forms. Check the official page first."],
    ],
    rel: ["/templates/visa", "/visa/business-visa", "/visa/tourist-visa", "/templates/travel"],
  }),

  /* ------------------------------ TOURS ------------------------------ */
  svc({
    path: "/tours/international", cat: "tour", label: "International Tours", service: "International tours",
    metaTitle: "International Tour Packages",
    desc: "Custom international tour planning with flights, stays and visa support. Request a proposal from Flyzan Holidays.",
    h1: "International tour packages", eyebrow: "Tours",
    intro: "From city breaks to multi-country trips, we plan itineraries around your interests, dates and budget. We share written inclusions so you know exactly what is covered and do not publish unverified package prices.",
    hl: [
      ["Itineraries built around you", "Share your interests and pace and we shape the route."],
      ["Visa-aware planning", "Routes and dates that make sense with your visa requirements."],
      ["Written inclusions", "Every proposal lists what is and is not included."],
    ],
    faq: [
      ["Do you have fixed departures?", "We prepare proposals on request. Contact us with your plan."],
      ["Can I travel solo?", "Yes. We plan solo trips as well as groups."],
    ],
    rel: ["/tours/family", "/tours/group", "/visa/tourist-visa", "/flights/international"],
  }),
  svc({
    path: "/tours/family", cat: "tour", label: "Family Tours", service: "Family tours",
    metaTitle: "Family Holiday Planning",
    desc: "Family-friendly holiday planning with comfortable pacing, suitable stays and visa guidance for the whole family.",
    h1: "Family holidays", eyebrow: "Tours",
    intro: "Travelling with children or parents calls for a slower pace, practical stays and flexible plans. We build itineraries that work for every age in your group.",
    hl: [
      ["Comfortable pacing", "Fewer transfers and realistic daily plans."],
      ["Suitable accommodation", "Rooms and locations chosen for families."],
      ["Documents for everyone", "Help with visas and documents for each family member, including minors."],
    ],
    faq: [
      ["Do children need their own visa?", "Usually yes. Requirements vary, so check the destination's rules."],
      ["Can grandparents join?", "Yes. Tell us about accessibility needs when planning."],
    ],
    rel: ["/tours/international", "/templates/travel", "/visa/tourist-visa", "/activities"],
  }),
  svc({
    path: "/tours/group", cat: "tour", label: "Group Tours", service: "Group tours",
    metaTitle: "Group Tour Planning",
    desc: "Plan group tours for friends, colleagues, students and communities, with shared itineraries and coordinated documents.",
    h1: "Group tours", eyebrow: "Tours",
    intro: "Group travel works best when one team handles the logistics. We coordinate flights, stays, transfers and documents so the organiser can enjoy the trip too.",
    hl: [
      ["One coordinator", "Single contact for payments, lists and updates."],
      ["Shared itinerary", "Clear schedule and responsibilities for the group."],
      ["Group flights and visas", "Linked with our group flight booking and visa teams."],
    ],
    faq: [
      ["How many people make a group?", "Tell us your numbers and we will explain what conditions apply."],
      ["Can we customise?", "Yes, every group tour is built to your brief."],
    ],
    rel: ["/flights/group-booking", "/tours/international", "/tours/family", "/corporate-travel"],
  }),
  svc({
    path: "/tours/hajj", cat: "tour", label: "Hajj", service: "Hajj",
    metaTitle: "Hajj Travel Guidance",
    desc: "Guidance for Hajj travel planning through authorised channels. Speak to Flyzan Holidays about current procedures and preparation.",
    h1: "Hajj travel guidance", eyebrow: "Tours",
    intro: "Hajj is organised under strict government procedures that can change each year. We help you understand the current process and prepare, and we encourage you to use only authorised channels.",
    hl: [
      ["Official procedures first", "Quota, registration and eligibility are set by the relevant authorities. We direct you to official sources."],
      ["Preparation support", "Documents, health requirements, travel planning and group coordination."],
      ["Avoid unauthorised offers", "Be wary of anyone promising guaranteed Hajj slots outside official systems."],
    ],
    faq: [
      ["Can Flyzan confirm my Hajj place?", "Hajj places are allocated through official processes. Speak with us about what applies to you this year."],
      ["When should I start?", "As soon as official registration information is announced."],
    ],
    rel: ["/tours/umrah", "/flights/group-booking", "/visa/saudi-arabia", "/contact"],
    notice: "Hajj arrangements, quotas and dates are determined by the authorities concerned and may change. Confirm all details through official channels.",
  }),
  svc({
    path: "/tours/umrah", cat: "tour", label: "Umrah", service: "Umrah",
    metaTitle: "Umrah Travel Planning",
    desc: "Umrah travel planning: visa guidance, flights and group coordination through authorised procedures. Ask Flyzan Holidays.",
    h1: "Umrah travel planning", eyebrow: "Tours",
    intro: "Umrah involves a dedicated visa route and requirements that are updated by the authorities. We help you plan travel dates, flights and documents, and keep you informed about what to verify.",
    hl: [
      ["Visa guidance", "We explain the current route to apply and what to prepare."],
      ["Flights and stays", "Options for individuals, families and groups."],
      ["Preparation", "Health, insurance and travel checklists in plain language."],
    ],
    faq: [
      ["Do you guarantee an Umrah visa?", "No. Visas are issued by the authorities."],
      ["Can I travel with my family?", "Yes. Contact us with the details of everyone travelling."],
    ],
    rel: ["/tours/hajj", "/visa/saudi-arabia", "/flights/group-booking", "/tours/family"],
    notice: "Entry requirements for pilgrimage travel are set by the authorities concerned and may change. Confirm all details through official channels.",
  }),

  /* ------------------------------ ACTIVITIES ------------------------------ */
  svc({
    path: "/activities/desert-safari", cat: "activity", label: "Desert Safari", service: "Desert safari",
    metaTitle: "Desert Safari Experiences",
    desc: "Request a desert safari experience in the UAE: group sizes, timings and inclusions confirmed in writing by Flyzan Holidays.",
    h1: "Desert safari experiences", eyebrow: "Activities",
    intro: "A desert safari is one of the most popular outings for visitors in the UAE. Tell us your date and group and we will confirm timings and inclusions before you book.",
    hl: [
      ["Choose your style", "Options can range from relaxed sunset trips to more adventurous experiences, depending on availability."],
      ["Clear inclusions", "Transfers, refreshments and activities are confirmed in writing."],
      ["Family friendly", "Tell us about children or elderly travellers so we can suggest suitable options."],
    ],
    faq: [
      ["Is it suitable for children?", "Requirements and suitability vary by operator and activity. Ask us."],
      ["What should I wear?", "Comfortable, modest clothing and closed footwear are commonly recommended. We share specific advice when you book."],
    ],
    rel: ["/activities/helicopter-tour", "/activities/limousine", "/activities/airport-transfer", "/visa/united-arab-emirates"],
  }),
  svc({
    path: "/activities/helicopter-tour", cat: "activity", label: "Helicopter Tour", service: "Helicopter tour",
    metaTitle: "Helicopter Tour Booking",
    desc: "Request a scenic helicopter tour with confirmed schedules, weight and safety information provided by the operator.",
    h1: "Helicopter tours", eyebrow: "Activities",
    intro: "See a city from above on a scenic helicopter flight. Availability depends on weather and the operator's schedule; we confirm the details before you pay.",
    hl: [
      ["Scenic flights", "Share your preferred destination and date for available options."],
      ["Safety information", "Briefings and requirements come from the licensed operator."],
      ["Gift or celebration", "Tell us if it is for a special occasion so we can plan around it."],
    ],
    faq: [
      ["What if the weather is poor?", "Operators set their own cancellation and rescheduling policies. We confirm them in advance."],
      ["Are there weight limits?", "Some operators apply them for safety. We will tell you what applies."],
    ],
    rel: ["/activities/desert-safari", "/activities/limousine", "/tours/international"],
  }),
  svc({
    path: "/activities/limousine", cat: "activity", label: "Limousine", service: "Limousine",
    metaTitle: "Limousine & Chauffeur Service",
    desc: "Request chauffeur-driven limousine service for weddings, corporate guests and city travel. Details confirmed in writing.",
    h1: "Limousine and chauffeur service", eyebrow: "Activities",
    intro: "For weddings, VIP guests and special occasions, a chauffeur-driven car adds comfort and reliability. We arrange vehicles with agreed timings and clear terms.",
    hl: [
      ["Occasion-based planning", "Weddings, business arrivals, city tours and nights out."],
      ["Agreed schedule", "Pick-up time, route and waiting time are confirmed before the booking."],
      ["Corporate guests", "Reliable arrivals and departures for visiting teams."],
    ],
    faq: [
      ["Can I book by the hour?", "Yes, tell us how long you need the vehicle."],
      ["Can you arrange multiple vehicles?", "Yes, for weddings or groups."],
    ],
    rel: ["/activities/airport-transfer", "/corporate-travel", "/activities/desert-safari"],
  }),
  svc({
    path: "/activities/airport-transfer", cat: "activity", label: "Airport Transfer", service: "Airport transfer",
    metaTitle: "Airport Transfer Service",
    desc: "Pre-arranged airport pick-up and drop-off service. Share your flight details and we confirm your transfer in writing.",
    h1: "Airport transfers", eyebrow: "Activities",
    intro: "Arrive without worrying about transport. Share your flight details and we arrange a pick-up or drop-off with the details confirmed in advance.",
    hl: [
      ["Flight-aware pick-up", "Provide your flight number and arrival time."],
      ["Door-to-door", "Transfers to your hotel, home or office."],
      ["Group-friendly", "Vehicles for families and groups with luggage."],
    ],
    faq: [
      ["What if my flight is delayed?", "Send us your updated flight details and we will coordinate with the driver."],
      ["Can I book a return transfer?", "Yes. Include both journeys in your request."],
    ],
    rel: ["/activities/limousine", "/flights/international", "/tours/family"],
  }),

  /* ------------------------------ CORPORATE ------------------------------ */
  svc({
    path: "/corporate-travel", cat: "corporate", label: "Corporate Travel", service: "Corporate travel",
    metaTitle: "Corporate Travel Management",
    desc: "Corporate travel support: flights, visas, ground transport and group movement for companies in Bangladesh, Dubai and beyond.",
    h1: "Corporate travel management", eyebrow: "Corporate & B2B",
    intro: "Teams travel better when one partner handles flights, visas and ground logistics. We offer a dedicated channel for companies and a responsive team that understands business timelines.",
    hl: [
      ["Flights and groups", "Individual, team and event bookings handled through one channel."],
      ["Business visas", "Coordination of visa documents and appointments for staff and delegations."],
      ["Ground services", "Airport transfers and chauffeur services for visiting guests."],
      ["Account support", "A named contact for urgent changes."],
    ],
    faq: [
      ["How do we get started?", "Send a request via the B2B inquiry form and we will arrange a discovery call."],
      ["Do you work with small companies?", "Yes, we support organisations of different sizes."],
    ],
    rel: ["/b2b/partner-inquiry", "/flights/corporate", "/visa/business-visa", "/activities/limousine"],
  }),
  svc({
    path: "/b2b", cat: "corporate", label: "B2B Partners", service: "B2B partnership",
    metaTitle: "B2B & Agency Partnerships",
    desc: "Partner with Flyzan Holidays: opportunities for travel agencies, consultants and suppliers. Send a partner inquiry.",
    h1: "Partner with Flyzan Holidays", eyebrow: "Corporate & B2B",
    intro: "We work with agencies, education consultants and travel suppliers who share our commitment to clear communication and honest advice. Tell us about your business to explore how we can work together.",
    hl: [
      ["Agencies and sub-agents", "Collaborate on visa support, flights and tours for your clients."],
      ["Education consultants", "Refer students to our study abroad and visa support."],
      ["Suppliers", "Hotels, transport and activity providers can introduce their services."],
    ],
    faq: [
      ["What happens after I submit an inquiry?", "Our team reviews it and replies by email or WhatsApp."],
      ["Is there a fee to enquire?", "No. Enquiries are free."],
    ],
    rel: ["/b2b/partner-inquiry", "/corporate-travel", "/about", "/contact"],
  }),
];

/* -------------------------------------------------------------------------- */
/* Hub pages                                                                  */
/* -------------------------------------------------------------------------- */

export const hubPages: HubPage[] = [
  {
    path: "/visa", label: "Visa", category: "visa",
    metaTitle: "Visa Services & Country Guides",
    metaDescription: "Tourist, student, business and work visa support plus destination guides for popular countries. Free consultation with Flyzan Holidays.",
    h1: "Visa services worldwide", eyebrow: "Visa",
    intro: "Choose your visa type or open a destination guide. Each guide explains what to check first and links to the official source, then you can book a free consultation.",
    childPaths: ["/visa/tourist-visa", "/visa/student-visa", "/visa/business-visa", "/visa/work-visa", "/visa/from-dubai", "/visa/from-bangladesh", "/visa-requirements", "/visa-processing-time", "/visa-appointment"],
    directoryTitle: "Visa types and information",
    sections: [
      { title: "How we help", text: "We explain the options, review your documents, help you prepare forms and support you through appointments. Decisions are always made by the issuing authority." },
      { title: "Start with the facts", text: "Visa rules change. Our destination guides never replace the official website, they help you ask the right questions." },
    ],
    faqs: [
      { q: "Which visa type should I choose?", a: "It depends on why you are travelling. Tourism, study, business and work are separate categories. Book a free consultation if you are unsure." },
      { q: "Can I apply without an agent?", a: "Yes, most applications can be submitted directly. We provide advisory and preparation support for those who want it." },
    ],
    related: ["/study-abroad", "/flights", "/contact"],
    notice: VISA_NOTICE,
  },
  {
    path: "/flights", label: "Flights", category: "flight",
    metaTitle: "Flight Booking Services",
    metaDescription: "International, domestic, group and corporate flight booking support with clear fare rules. Request a quote from Flyzan Holidays.",
    h1: "Flight booking services", eyebrow: "Flights",
    intro: "Request international, domestic, group or corporate flights. We reply with current options and explain fare rules before you pay.",
    childPaths: ["/flights/international", "/flights/domestic", "/flights/group-booking", "/flights/corporate"],
    directoryTitle: "Choose your booking type",
    sections: [
      { title: "No stale prices", text: "Airline fares change constantly. We send quotes on request instead of publishing prices that may be wrong." },
      { title: "Visa-aware", text: "We consider your visa and transit needs so you do not book a route you cannot use." },
    ],
    faqs: [{ q: "How do I request a quote?", a: "Use the consultation form or message us on WhatsApp with your route, dates and number of travellers." }],
    related: ["/visa", "/tours", "/activities/airport-transfer"],
  },
  {
    path: "/study-abroad", label: "Study Abroad", category: "study",
    metaTitle: "Study Abroad Guidance",
    metaDescription: "Country guides, university selection and student visa support for studying abroad. Start with a free consultation at Flyzan Holidays.",
    h1: "Study abroad guidance", eyebrow: "Study abroad",
    intro: "From choosing a country to preparing for departure, we guide each step. Explore country guides, learn how to shortlist universities and plan your student visa.",
    childPaths: ["/study-abroad/countries", "/study-abroad/universities", "/visa/student-visa", "/scholarships"],
    directoryTitle: "Plan your studies",
    sections: [
      { title: "Honest advice", text: "We will not promise admissions, scholarships or visas. We help you make informed choices and apply well." },
      { title: "End-to-end support", text: "Shortlist, applications, funding evidence, visa and travel can all be planned with one team." },
    ],
    faqs: [
      { q: "When should I start planning?", a: "As early as you can. Applications, tests, funds and visa steps all take time." },
      { q: "Can I study in more than one country?", a: "Yes. Some programmes include exchanges. We explain how to compare options." },
    ],
    related: ["/scholarships", "/visa/student-visa", "/templates/cover-letter"],
  },
  {
    path: "/study-abroad/countries", label: "Study Countries", category: "study",
    metaTitle: "Study Abroad Countries",
    metaDescription: "Compare popular study destinations including Canada, the UK, Australia, the US, Germany, Malaysia, the UAE and Ireland.",
    h1: "Study abroad countries", eyebrow: "Study abroad",
    intro: "Open a country guide to see why students consider it, what to plan for and where to check official rules.",
    childPaths: [],
    directoryTitle: "Choose a country",
    related: ["/study-abroad/universities", "/scholarships", "/visa/student-visa"],
  },
  {
    path: "/scholarships", label: "Scholarships", category: "scholarship",
    metaTitle: "Scholarship Guidance",
    metaDescription: "Understand scholarships for undergraduate, master's and PhD study abroad and prepare stronger applications with Flyzan Holidays.",
    h1: "Scholarship guidance", eyebrow: "Scholarships",
    intro: "Funding can make study abroad possible. Learn the main types of scholarships at each level and how to prepare applications that stand out.",
    childPaths: ["/scholarships/undergraduate", "/scholarships/masters", "/scholarships/phd"],
    directoryTitle: "By study level",
    sections: [
      { title: "Use official sources", text: "Always confirm deadlines and criteria on the scholarship provider's own website." },
      { title: "Beware of fees", text: "Genuine scholarships do not ask you to pay to be considered." },
    ],
    faqs: [{ q: "Can I get a scholarship through Flyzan?", a: "Scholarships are awarded by funding bodies. We help you find options and prepare strong applications." }],
    related: ["/study-abroad", "/visa/student-visa", "/templates/cover-letter"],
  },
  {
    path: "/templates", label: "Templates", category: "template",
    metaTitle: "Travel & Visa Document Templates",
    metaDescription: "Guides for visa letters, cover letters, invitation letters and travel documents, with tips for writing your own accurately.",
    h1: "Travel and visa templates", eyebrow: "Templates",
    intro: "Structured guides to help you write clear, accurate documents. Use them as a starting point, then write in your own words with your real details.",
    childPaths: ["/templates/visa", "/templates/travel", "/templates/cover-letter", "/templates/invitation-letter"],
    directoryTitle: "Document guides",
    sections: [{ title: "Be truthful", text: "Never submit information that is not true. Inconsistent or false documents can lead to refusals or bans." }],
    related: ["/visa-requirements", "/visa", "/contact"],
  },
  {
    path: "/tours", label: "Tours", category: "tour",
    metaTitle: "Tour Packages & Holiday Planning",
    metaDescription: "International, family, group, Hajj and Umrah travel planning. Request a proposal with written inclusions from Flyzan Holidays.",
    h1: "Tour packages", eyebrow: "Tours",
    intro: "Request a proposal for international trips, family holidays, group travel and pilgrimage journeys.",
    childPaths: ["/tours/international", "/tours/family", "/tours/group", "/tours/hajj", "/tours/umrah"],
    directoryTitle: "Choose your trip type",
    sections: [{ title: "Clear proposals", text: "Every proposal lists what is included and excluded, so there are no surprises." }],
    faqs: [{ q: "Do you publish package prices?", a: "No. We quote based on your dates and group so that figures are current and accurate." }],
    related: ["/flights", "/visa", "/activities"],
  },
  {
    path: "/activities", label: "Activities", category: "activity",
    metaTitle: "Travel Activities & Transfers",
    metaDescription: "Desert safari, helicopter tours, limousine service and airport transfers arranged with confirmed details by Flyzan Holidays.",
    h1: "Travel activities and transfers", eyebrow: "Activities",
    intro: "Add experiences and ground transport to your trip. We confirm timings and inclusions in writing before you pay.",
    childPaths: ["/activities/desert-safari", "/activities/helicopter-tour", "/activities/limousine", "/activities/airport-transfer"],
    directoryTitle: "Experiences and services",
    sections: [{ title: "Operator terms apply", text: "Activities are delivered by licensed operators and are subject to weather, availability and their own terms." }],
    related: ["/tours", "/flights", "/corporate-travel"],
  },
];

/* -------------------------------------------------------------------------- */
/* Lookups                                                                    */
/* -------------------------------------------------------------------------- */

const pathLabels: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/contact": "Contact",
  "/contact/bangladesh": "Bangladesh Office",
  "/contact/dubai": "Dubai Office",
  "/blog": "Blog",
  "/b2b/partner-inquiry": "Partner Inquiry",
  "/privacy-policy": "Privacy Policy",
  "/terms-and-conditions": "Terms & Conditions",
  "/visa-disclaimer": "Visa Disclaimer",
  "/editorial-guidelines": "Editorial Guidelines",
};

export function getServicePage(path: string): ServicePage | undefined {
  return servicePages.find((p) => p.path === path);
}
export function getHubPage(path: string): HubPage | undefined {
  return hubPages.find((p) => p.path === path);
}
export function getLabel(path: string): string | undefined {
  return pathLabels[path] ?? getServicePage(path)?.label ?? getHubPage(path)?.label;
}

/** Static card info for any known path (used by directories and related links). */
export function getCardInfo(path: string): { label: string; description: string; href: string } | undefined {
  const s = getServicePage(path);
  if (s) return { label: s.label, description: s.metaDescription, href: s.path };
  const h = getHubPage(path);
  if (h) return { label: h.label, description: h.metaDescription, href: h.path };
  return undefined;
}

export const allCatalogPaths: string[] = [...servicePages.map((p) => p.path), ...hubPages.map((h) => h.path)];
