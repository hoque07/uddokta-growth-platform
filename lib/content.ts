export type Locale = "en" | "bn";

export const routes = ["", "/programs/accelerator", "/programs/incubator", "/applications", "/apply/cohort-06", "/events", "/events/all", "/events/founder-finance-lab", "/alumni", "/mentors", "/mentors/nadia-rahman", "/partners", "/faq", "/blog", "/blog/growth-is-not-the-same-as-progress", "/master-classes", "/about", "/contact", "/login", "/signup", "/forgot-password", "/dashboard", "/admin", "/privacy", "/terms"];
export const routeKeys = new Set(routes.map((r) => r || "/"));

export const copy = {
  en: {
    nav: { programs: "Programs", accelerator: "Accelerator", incubator: "Incubator", applications: "Applications", events: "Events", alumni: "Alumni", mentors: "Mentors", partners: "Partners", resources: "Resources", faq: "FAQ", blog: "Stories", classes: "Master Classes", about: "About", contact: "Contact", login: "Log in", apply: "Apply now" },
    hero: { badge: "Applications open · Cohort 06", title1: "Turn your ambition into a", title2: "business that matters.", body: "A founder-first accelerator helping ethical entrepreneurs build resilient companies, measurable impact and lasting communities.", cta: "Start your application", secondary: "Explore the program" },
    stats: [["120+", "Businesses supported"], ["2.8×", "Average growth"], ["46", "Coaches & mentors"]],
    common: { learn: "Learn more", deadline: "Application deadline", days: "18 days remaining", viewAll: "View all", subscribe: "Subscribe", email: "Your email address" }
  },
  bn: {
    nav: { programs: "প্রোগ্রাম", accelerator: "অ্যাক্সিলারেটর", incubator: "ইনকিউবেটর", applications: "আবেদন", events: "ইভেন্ট", alumni: "অ্যালামনাই", mentors: "মেন্টর", partners: "পার্টনার", resources: "রিসোর্স", faq: "সাধারণ প্রশ্ন", blog: "গল্প", classes: "মাস্টার ক্লাস", about: "আমাদের সম্পর্কে", contact: "যোগাযোগ", login: "লগইন", apply: "আবেদন করুন" },
    hero: { badge: "আবেদন চলছে · কোহর্ট ০৬", title1: "আপনার স্বপ্নকে গড়ে তুলুন", title2: "অর্থবহ ব্যবসায়।", body: "নৈতিক উদ্যোক্তাদের শক্তিশালী প্রতিষ্ঠান, বাস্তব প্রভাব এবং দীর্ঘস্থায়ী কমিউনিটি গড়তে সহায়তা করে আমাদের ফাউন্ডার-ফার্স্ট অ্যাক্সিলারেটর।", cta: "আবেদন শুরু করুন", secondary: "প্রোগ্রাম দেখুন" },
    stats: [["১২০+", "সহায়তাপ্রাপ্ত ব্যবসা"], ["২.৮×", "গড় প্রবৃদ্ধি"], ["৪৬", "কোচ ও মেন্টর"]],
    common: { learn: "বিস্তারিত দেখুন", deadline: "আবেদনের শেষ সময়", days: "আর ১৮ দিন", viewAll: "সব দেখুন", subscribe: "সাবস্ক্রাইব", email: "আপনার ইমেইল" }
  }
};

export const programs = [
  { slug: "accelerator", label: "Accelerator", stage: "Growth-stage founders", title: "Scale with clarity, confidence and community.", text: "A structured 24-week journey for businesses with early traction. Work with growth partners, specialist coaches and a trusted peer cohort.", tags: ["Growth strategy", "Leadership", "Finance", "Impact"], state: "Applications open", date: "28 August 2026", active: true },
  { slug: "incubator", label: "Incubator", stage: "Idea & early-stage founders", title: "Give a promising idea its strongest first chapter.", text: "Validate the problem, design a responsible business model and prepare for your first customers with hands-on support.", tags: ["Validation", "Business model", "MVP", "Customer discovery"], state: "Join the waitlist", date: "Next cohort · 2027", active: false }
];

export const mentors = [
  { name: "Nadia Rahman", role: "Growth & Brand Strategist", tag: "Go-to-market", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=720&q=80", bio: "Nadia helps emerging ventures translate a strong purpose into customer trust and repeatable growth." },
  { name: "Arif Hasan", role: "Founder & Product Coach", tag: "Product", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=720&q=80", bio: "Arif has supported dozens of early teams through validation, product strategy and market entry." },
  { name: "Tania Sultana", role: "Impact Finance Advisor", tag: "Finance", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=720&q=80", bio: "Tania works at the intersection of financial resilience, inclusive capital and measurable social outcomes." },
  { name: "Omar Faruk", role: "People & Culture Leader", tag: "Leadership", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=720&q=80", bio: "Omar helps founders build healthy teams, strong operating rhythms and values that hold up under pressure." },
  { name: "Safia Karim", role: "Circular Economy Expert", tag: "Sustainability", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=720&q=80", bio: "Safia guides companies to reduce waste while improving customer value and long-term competitiveness." },
  { name: "Mehedi Islam", role: "Technology & Data Advisor", tag: "Technology", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=720&q=80", bio: "Mehedi helps teams choose practical technology, build measurable products and make better decisions with data." }
];

export const events = [
  { day: "12", month: "SEP", title: "Founder Finance Lab", type: "Workshop", place: "Dhaka · In person", time: "10:00–15:00", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80", text: "Build a cash-flow system that supports better decisions and healthier growth." },
  { day: "24", month: "SEP", title: "Responsible Growth Forum", type: "Community", place: "Online", time: "19:00–20:30", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80", text: "A practical discussion on growing without losing purpose, people or trust." },
  { day: "08", month: "OCT", title: "Meet the Mentors", type: "Open house", place: "Chattogram · Hybrid", time: "17:30–20:00", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80", text: "Meet coaches, alumni and founders before the next application cycle." }
];

export const alumni = [
  ["Apon Farm", "Climate-smart agriculture", "Cohort 05"], ["Shurokkha", "Inclusive health", "Cohort 05"], ["Karigor", "Artisan commerce", "Cohort 04"], ["Cholti", "Clean mobility", "Cohort 04"], ["NariWorks", "Future of work", "Cohort 03"], ["PaniBondhu", "Clean water", "Cohort 03"], ["Pathshala+", "Education", "Cohort 02"], ["BhaloBasha", "Mental wellbeing", "Cohort 02"], ["GreenLoop", "Circular economy", "Cohort 01"], ["KrishiCloud", "Agri technology", "Cohort 01"], ["Alo Energy", "Renewable energy", "Cohort 01"], ["JatraCare", "Community care", "Cohort 01"]
];

export const faqs = [
  ["Programs", "Who can apply to the accelerator?", "Founders with a registered or actively operating venture, evidence of customer demand and the commitment to participate throughout the cohort."],
  ["Programs", "Is the incubator suitable for an idea-stage founder?", "Yes. The incubator is designed for founders validating a meaningful problem and shaping their first responsible business model."],
  ["Applications", "Can I save an unfinished application?", "Yes. Your answers are saved as a draft on each step so you can return before the deadline."],
  ["Applications", "Can more than one co-founder join?", "One founder submits the application. Shortlisted teams can add co-founder information before interviews."],
  ["Selection", "How are applications assessed?", "We review founder commitment, problem importance, customer insight, evidence, ethical impact and fit with the cohort."],
  ["Selection", "What happens after I submit?", "You receive a confirmation, and your dashboard shows review, shortlist and interview updates."],
  ["Fees", "Does participation cost money?", "Program fees and scholarship availability are shown clearly on each active cohort before you apply."],
  ["Community", "Can alumni continue using the network?", "Yes. Alumni retain access to community events, selected master classes and peer connections."],
  ["Mentoring", "How are mentors matched?", "Matching considers your priorities, industry context, current challenges and preferred working style."],
  ["Technology", "Can I apply from my phone?", "Yes. The full application flow is responsive and can be resumed across modern devices after sign-in."]
];

export const posts = [
  { title: "Growth is not the same as progress", category: "Founder thinking", date: "29 July 2026", time: "6 min", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80", excerpt: "Five questions that keep scale connected to purpose, people and customer value." },
  { title: "How to prepare for your first mentor session", category: "Practical guide", date: "18 July 2026", time: "4 min", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80", excerpt: "Arrive with context, a decision and a clear request—then leave with ownership." },
  { title: "Inside Cohort 05: lessons from twelve founders", category: "Community", date: "04 July 2026", time: "8 min", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80", excerpt: "What a diverse founder group learned about focus, resilience and shared accountability." }
];
