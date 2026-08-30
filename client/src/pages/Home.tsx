import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { useReveal } from "@/hooks/useReveal";
import { AgencyFooter, BusinessShowcase, ComparisonSection, ContactSection, DetailsSection, FaqSection, HeroSection, OfferSection, PricingSection, ProcessSection, SiteHeader, WorkShowcase } from "@/components/site-sections";
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  Clock3,
  ExternalLink,
  Globe2,
  Instagram,
  LayoutTemplate,
  MapPin,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  MousePointer2,
  Palette,
  Phone,
  Plus,
  Search,
  Send,
  Sparkles,
  Star,
  Store,
  Users,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";

const businessTypes = [
  {
    name: "Salons",
    label: "Beauty & care",
    description: "Turn browsing into bookings with a visual service menu and a brand that feels as considered as your space.",
    image: siteConfig.images.salon,
    services: ["Service menu", "Booking CTA", "Instagram feed"],
    accent: "lime",
  },
  {
    name: "Gyms",
    label: "Movement & fitness",
    description: "Make your classes, coaches and membership options easy to discover on every screen.",
    image: siteConfig.images.gym,
    services: ["Class schedule", "Memberships", "Lead capture"],
    accent: "blue",
  },
  {
    name: "Restaurants",
    label: "Food & hospitality",
    description: "Give hungry locals a reason to choose you with an atmosphere-first digital front door.",
    image: siteConfig.images.restaurant,
    services: ["Menu showcase", "Directions", "Reservations"],
    accent: "orange",
  },
  {
    name: "Cafés",
    label: "Coffee & community",
    description: "Build a warm online ritual for regulars, first-timers and the people searching nearby.",
    image: siteConfig.images.cafe,
    services: ["Menu highlights", "Local SEO", "Social links"],
    accent: "purple",
  },
  {
    name: "Barber shops",
    label: "Grooming & style",
    description: "Show off the craft, the cuts and the character of your shop before the chair is booked.",
    image: siteConfig.images.barber,
    services: ["Gallery", "WhatsApp", "Team profiles"],
    accent: "red",
  },
  {
    name: "Spas",
    label: "Wellness & escape",
    description: "Translate the feeling of your space into a calm, confidence-building website experience.",
    image: siteConfig.images.spa,
    services: ["Treatment menu", "Gift cards", "Testimonials"],
    accent: "teal",
  },
  {
    name: "Clinics",
    label: "Health & beauty",
    description: "Create a credible, reassuring first touchpoint with services, practitioners and contact close at hand.",
    image: siteConfig.images.clinic,
    services: ["Service info", "Practitioner bios", "Enquiries"],
    accent: "sky",
  },
  {
    name: "Car washes",
    label: "Auto care",
    description: "Help drivers compare packages, find your location and book a cleaner ride in a few taps.",
    image: siteConfig.images.carWash,
    services: ["Packages", "Maps", "Quick contact"],
    accent: "yellow",
  },
  {
    name: "Clothing stores",
    label: "Retail & fashion",
    description: "Make your point of view shoppable with a sharp lookbook and a clear path to your store.",
    image: siteConfig.images.clothing,
    services: ["Lookbook", "New arrivals", "Store hours"],
    accent: "pink",
  },
  {
    name: "Coaching centres",
    label: "Learning & growth",
    description: "Put your programmes, outcomes and next intake in front of the right learners.",
    image: siteConfig.images.coaching,
    services: ["Course pages", "Registration", "FAQs"],
    accent: "indigo",
  },
  {
    name: "Photography studios",
    label: "Creative services",
    description: "Let the work do the talking with an immersive portfolio built to turn visits into enquiries.",
    image: siteConfig.images.photography,
    services: ["Portfolio", "Packages", "Enquiry form"],
    accent: "green",
  },
];

const examples = [
  {
    number: "01",
    category: "Wellness studio",
    title: "A softer way to book your next reset.",
    description: "Editorial storytelling, treatment navigation and a calm conversion path for an independent spa.",
    image: siteConfig.images.spaExample,
    tags: ["Premium React", "Booking flow"],
  },
  {
    number: "02",
    category: "Neighbourhood café",
    title: "Good coffee deserves a good first impression.",
    description: "A bright, local-first site that makes the menu, opening hours and location impossible to miss.",
    image: siteConfig.images.cafeExample,
    tags: ["Static build", "Local SEO"],
  },
  {
    number: "03",
    category: "Strength gym",
    title: "A digital front door for stronger habits.",
    description: "Class discovery, coach credibility and lead capture wrapped in a confident, high-energy interface.",
    image: siteConfig.images.gymExample,
    tags: ["Dynamic + admin", "Lead capture"],
  },
];

const comparisonRows: [string, string, string, string][] = [
  ["Responsive design", "Yes", "Yes", "Yes"],
  ["Core pages: Home, About, Services, Blog, Testimonials, Contact", "Yes", "Yes", "Yes"],
  ["5 static blog posts", "Yes", "Yes", "Yes"],
  ["Google Sheets registration", "Yes", "Yes", "Yes"],
  ["WhatsApp, Maps & social links", "Yes", "Yes", "Yes"],
  ["Basic SEO + performance setup", "Yes", "Yes", "Yes"],
  ["GSAP animations + premium UI/UX", "No", "Yes", "Yes"],
  ["Admin panel for courses, blog, gallery, testimonials", "No", "No", "Yes"],
  ["Registration data download", "No", "No", "Yes"],
  ["Online payment integration", "No", "No", "Optional"],
  ["Free domain — 1st year*", "Yes", "Yes", "Yes"],
  ["Maintenance + technical support — 3 months", "Yes", "Yes", "Yes"],
];

const packageData = [
  {
    name: "Static Website",
    price: "₹10,000",
    timeline: "1–2 weeks",
    eyebrow: "The essential launch",
    description: "A clean, professional and fully responsive website for businesses ready to be found, trusted and contacted.",
    features: ["HTML / CSS / JavaScript", "5 static blog posts", "Google Sheets registration", "WhatsApp, Maps & social", "Basic SEO + performance", "Free domain 1 year*", "3 months maintenance"],
    featured: false,
  },
  {
    name: "Premium React Website",
    price: "₹15,000",
    timeline: "2–3 weeks",
    eyebrow: "The standout choice",
    description: "A polished React-powered experience with stronger visual storytelling, smoother interaction and a premium feel.",
    features: ["Everything in Static", "React.js build", "Premium UI / UX", "GSAP animations", "Same pages + features", "Free domain 1 year*", "3 months maintenance"],
    featured: true,
  },
  {
    name: "Premium Dynamic + Admin",
    price: "₹20,000",
    timeline: "4–6 weeks",
    eyebrow: "The growth platform",
    description: "A flexible React + backend website that lets your team manage the content that keeps your business moving.",
    features: ["React + backend", "Full admin panel", "Courses, blog & gallery", "Testimonials & registrations", "Data download", "Optional Razorpay", "3 months maintenance"],
    featured: false,
  },
];

type LightboxImage = { src: string; alt: string };

function HeroLightbox({ image, onClose }: { image: LightboxImage | null; onClose: () => void }) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown); };
  }, [image, onClose]);
  if (!image) return null;
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Image preview: ${image.alt}`} onClick={onClose}><div className="lightbox-panel" onClick={(event) => event.stopPropagation()}><button type="button" className="lightbox-close" onClick={onClose} aria-label="Close image preview"><X size={22} /></button><img src={image.src} alt={image.alt} /></div></div>;
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const pageRef = useReveal<HTMLDivElement>();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const business = String(formData.get("business") ?? "");
    const packageChoice = String(formData.get("package") ?? "");
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const win = String(formData.get("win") ?? "");
    const message = String(formData.get("message") ?? "");
    const whatsappMessage = [
      `Hi mywebco., I’m ${name}.`,
      "",
      `I’d love to discuss a website for my ${business.toLowerCase()} business.`,
      `The package I’m considering: ${packageChoice}.`,
      `My email: ${email}`,
      `What would make the site a win: ${win}`,
      "",
      `Here’s what I have in mind: ${message}`,
      "",
      "Could you share the next steps and help me choose the right direction? Thank you!",
    ].join("\n");
    window.location.assign(`${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(whatsappMessage)}`);
  };

  return (
    <div className="site-shell" ref={pageRef}>
      <SiteHeader mobileOpen={mobileOpen} scrolled={scrolled} setMobileOpen={setMobileOpen} scrollToSection={scrollToSection} />
      <HeroLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

      <main id="top">
        <HeroSection scrollToSection={scrollToSection} onOpenImage={(src, alt) => setLightboxImage({ src, alt })} />

        <BusinessShowcase businessTypes={businessTypes} scrollToSection={scrollToSection} />

        <WorkShowcase examples={examples} scrollToSection={scrollToSection} />

        <OfferSection />

        <PricingSection packageData={packageData} scrollToSection={scrollToSection} />

        <ComparisonSection comparisonRows={comparisonRows} />

        <ProcessSection />

        <DetailsSection />

        <FaqSection activeFaq={activeFaq} setActiveFaq={setActiveFaq} scrollToSection={scrollToSection} />

        <ContactSection businessTypes={businessTypes} submitted={submitted} setSubmitted={setSubmitted} handleSubmit={handleSubmit} />

      </main>

      <AgencyFooter scrollToSection={scrollToSection} />

      <a className="floating-whatsapp" href={siteConfig.contact.whatsappHref} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp at +91 9211907631"><MessageCircle size={21} /><span>Chat with us</span></a>
    </div>
  );
}
