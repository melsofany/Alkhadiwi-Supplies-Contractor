import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";
import { 
  Globe2, 
  ShieldCheck, 
  TrendingDown, 
  PlugZap, 
  ChefHat, 
  Cpu, 
  Trees, 
  Droplet, 
  Flame, 
  Snowflake,
  MapPin,
  Phone,
  Mail,
  Users,
  Briefcase,
  Award
} from "lucide-react";

const queryClient = new QueryClient();

const services = [
  {
    icon: PlugZap,
    titleAr: "الأجهزة المنزلية والحلول الذكية",
    titleEn: "Home Appliances & Smart Solutions",
  },
  {
    icon: ChefHat,
    titleAr: "تجهيزات المطابخ الفندقية والتجارية",
    titleEn: "Hotel & Commercial Kitchen Equipment",
  },
  {
    icon: Cpu,
    titleAr: "المعدات والحلول الكهربائية المتكاملة",
    titleEn: "Electrical Equipment & Integrated Solutions",
  },
  {
    icon: Trees,
    titleAr: "الأخشاب والرخام والباليتات الخشبية",
    titleEn: "Wood, Marble & Wooden Pallets",
  },
  {
    icon: Droplet,
    titleAr: "مهمات قطاع البترول والغاز",
    titleEn: "Oil & Gas Sector Equipment",
  },
  {
    icon: Flame,
    titleAr: "أنظمة ومعدات مكافحة الحريق",
    titleEn: "Fire Fighting Systems & Equipment",
  },
  {
    icon: Snowflake,
    titleAr: "أنظمة التكييف والتبريد الصناعي",
    titleEn: "HVAC & Industrial Cooling Systems",
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground font-sans overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded bg-primary flex items-center justify-center shadow-md group-hover:bg-primary/90 transition-colors">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
                <path d="M20 4L34 12V28L20 36L6 28V12L20 4Z" fill="hsl(var(--secondary))" fillOpacity="0.2" stroke="hsl(var(--secondary))" strokeWidth="2"/>
                <path d="M13 20H27M20 13V27" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="leading-none">
              <div className="font-arabic font-extrabold text-lg text-primary leading-tight">الخديوي</div>
              <div className="text-xs font-bold tracking-widest text-secondary uppercase">AL-KHEDIVI</div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm">
            <a href="#about" className="hover:text-secondary transition-colors">About / من نحن</a>
            <a href="#why-us" className="hover:text-secondary transition-colors">Why Us / لماذا الخديوي</a>
            <a href="#services" className="hover:text-secondary transition-colors">Services / خدماتنا</a>
            <a href="#team" className="hover:text-secondary transition-colors">Team / فريقنا</a>
            <a
              href="https://www.linkedin.com/company/alkhedivi/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0077B5] hover:text-[#005885] transition-colors"
              data-testid="link-linkedin-navbar"
              title="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a href="#contact" className="px-6 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors">
              Contact / تواصل معنا
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 flex items-center bg-primary text-primary-foreground min-h-[90vh]">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent mix-blend-overlay"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
            dir="rtl"
          >
            <motion.h1 variants={fadeInUp} className="font-arabic text-5xl md:text-7xl font-bold leading-tight mb-4 text-white">
              الشريك الاستراتيجي الموثوق لحلول التوريدات المتكاملة
            </motion.h1>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-bold text-white/80 mb-8 dir-ltr">
              The Trusted Strategic Partner for Integrated Supply Solutions
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto font-arabic font-medium">
              الخديوي للتوريدات العمومية والمقاولات — نربطك بشبكة عالمية من الموردين المعتمدين لتلبية احتياجاتك بأعلى معايير الجودة.
              <br/>
              <span className="text-base font-sans font-normal mt-2 block dir-ltr">Connecting you to a global network of certified suppliers, meeting your needs with the highest quality standards.</span>
            </motion.p>
            <motion.div variants={fadeInUp}>
              <a href="#contact" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-secondary text-primary-foreground text-lg font-bold rounded hover:bg-secondary/90 hover:-translate-y-1 transition-all">
                <span>اطلب عرض سعر</span>
                <span className="opacity-50">|</span>
                <span>Request a Quote</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto text-center"
            dir="rtl"
          >
            <h2 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-2">من نحن</h2>
            <h3 className="text-xl md:text-2xl text-muted-foreground mb-12 dir-ltr uppercase tracking-wider font-semibold">About Us</h3>
            
            <p className="font-arabic text-xl md:text-2xl leading-relaxed text-foreground/90 mb-8">
              شركة الخديوي للتوريدات العمومية والمقاولات صرحاً وطنياً رائداً في مجال حلول التوريدات المتكاملة. نعتمد نهجاً احترافياً يركز على تلبية الاحتياجات المحددة لعملائنا عبر القطاعات الحيوية. نحن نتجاوز مفهوم التوريد البسيط لنقدم شراكة استراتيجية تضمن الاستدامة والكفاءة التشغيلية.
            </p>
            
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground dir-ltr">
              Al-Khedivi General Supplies & Contracting is a leading national entity in integrated supply solutions. We adopt a professional approach focused on meeting the specific needs of our clients across vital sectors. We go beyond simple supply, offering a strategic partnership that ensures operational sustainability and efficiency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Al-Khedivi */}
      <section id="why-us" className="py-24 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16" dir="rtl">
            <h2 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-2">لماذا الخديوي</h2>
            <h3 className="text-xl md:text-2xl text-muted-foreground dir-ltr uppercase tracking-wider font-semibold">Why Al-Khedivi</h3>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="bg-card p-8 rounded-xl border border-border shadow-sm text-center">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe2 className="w-8 h-8 text-secondary" />
              </div>
              <h4 className="font-arabic text-2xl font-bold text-primary mb-2">شبكة عالمية من الموردين المعتمدين</h4>
              <p className="text-muted-foreground">Global Network of Certified Suppliers</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-card p-8 rounded-xl border border-border shadow-sm text-center">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-secondary" />
              </div>
              <h4 className="font-arabic text-2xl font-bold text-primary mb-2">مطابقة للمعايير الدولية</h4>
              <p className="text-muted-foreground">International Standards</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-card p-8 rounded-xl border border-border shadow-sm text-center">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingDown className="w-8 h-8 text-secondary" />
              </div>
              <h4 className="font-arabic text-2xl font-bold text-primary mb-2">أسعار تنافسية</h4>
              <p className="text-muted-foreground">Competitive Pricing</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16" dir="rtl">
            <h2 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-2">خدماتنا</h2>
            <h3 className="text-xl md:text-2xl text-muted-foreground dir-ltr uppercase tracking-wider font-semibold">Our Services</h3>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
          >
            {services.map((service, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp} 
                className="group relative bg-card p-8 rounded-xl border border-border hover:border-secondary transition-colors overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <service.icon className="w-32 h-32 text-secondary -mr-8 -mt-8" />
                </div>
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 bg-primary/5 rounded flex items-center justify-center mb-6">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-arabic text-xl font-bold text-primary mb-3 text-right" dir="rtl">{service.titleAr}</h4>
                  <p className="text-sm font-medium text-muted-foreground mt-auto">{service.titleEn}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent"></div>
        <div className="container mx-auto px-6">
          <div className="text-center mb-20" dir="rtl">
            <h2 className="font-arabic text-4xl md:text-5xl font-bold text-white mb-2">كيف نعمل</h2>
            <h3 className="text-xl md:text-2xl text-white/60 dir-ltr uppercase tracking-wider font-semibold">How It Works</h3>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto relative"
          >
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px bg-white/20"></div>

            <motion.div variants={fadeInUp} className="relative z-10 text-center">
              <div className="w-24 h-24 bg-primary border-2 border-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-secondary shadow-[0_0_30px_rgba(206,160,54,0.3)]">
                1
              </div>
              <h4 className="font-arabic text-2xl font-bold text-white mb-2">تقديم الطلب</h4>
              <p className="text-white/70">Client submits request</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative z-10 text-center">
              <div className="w-24 h-24 bg-primary border-2 border-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-secondary shadow-[0_0_30px_rgba(206,160,54,0.3)]">
                2
              </div>
              <h4 className="font-arabic text-2xl font-bold text-white mb-2">التوريد من المعتمدين</h4>
              <p className="text-white/70">Sourcing from certified suppliers</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative z-10 text-center">
              <div className="w-24 h-24 bg-primary border-2 border-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-secondary shadow-[0_0_30px_rgba(206,160,54,0.3)]">
                3
              </div>
              <h4 className="font-arabic text-2xl font-bold text-white mb-2">تسليم مع ضمان الجودة</h4>
              <p className="text-white/70">Delivery with quality guarantee</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Team */}
      <section id="team" className="py-24 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16" dir="rtl">
            <h2 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-2">فريق العمل</h2>
            <h3 className="text-xl md:text-2xl text-muted-foreground dir-ltr uppercase tracking-wider font-semibold">Our Team</h3>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-5xl mx-auto"
          >
            {/* Main Statement */}
            <motion.div variants={fadeInUp} className="bg-card border border-border rounded-2xl p-10 md:p-14 text-center mb-12 shadow-sm" dir="rtl">
              <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-8">
                <Users className="w-10 h-10 text-secondary" />
              </div>
              <p className="font-arabic text-2xl md:text-3xl leading-relaxed text-foreground/90 font-semibold mb-6">
                يضم فريق شركة الخديوي كوادر متخصصة تمتلك خبرات سابقة متراكمة في إدارة المشتريات لدى عدد من كبرى الشركات، مما يمنحهم إلماماً عميقاً بمتطلبات السوق ومعايير الجودة العالمية.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground dir-ltr leading-relaxed">
                Al-Khedivi's team comprises specialized professionals with extensive prior experience managing procurement operations at major companies — giving them deep insight into market demands, supplier evaluation, and international quality standards.
              </p>
            </motion.div>

            {/* Three Pillars */}
            <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div variants={fadeInUp} className="bg-card border border-border rounded-xl p-8 text-center shadow-sm">
                <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Briefcase className="w-7 h-7 text-secondary" />
                </div>
                <h4 className="font-arabic text-xl font-bold text-primary mb-3" dir="rtl">خبرة في إدارة المشتريات</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Hands-on procurement management experience across multiple industries and large-scale organizations.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-card border border-border rounded-xl p-8 text-center shadow-sm">
                <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Globe2 className="w-7 h-7 text-secondary" />
                </div>
                <h4 className="font-arabic text-xl font-bold text-primary mb-3" dir="rtl">تنوع قطاعي واسع</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Expertise spanning hospitality, oil & gas, construction, electrical, HVAC, and fire safety sectors.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-card border border-border rounded-xl p-8 text-center shadow-sm">
                <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Award className="w-7 h-7 text-secondary" />
                </div>
                <h4 className="font-arabic text-xl font-bold text-primary mb-3" dir="rtl">معرفة بالموردين العالميين</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Established relationships with certified global suppliers, ensuring quality and competitive pricing.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              dir="rtl"
            >
              <h2 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-2">تواصل معنا</h2>
              <h3 className="text-xl md:text-2xl text-muted-foreground mb-12 dir-ltr uppercase tracking-wider font-semibold">Contact Us</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-primary/5 rounded flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-arabic text-xl font-bold text-primary mb-1">الهاتف</h4>
                    <p className="text-lg text-muted-foreground dir-ltr">+20 109 888 8170</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-primary/5 rounded flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-arabic text-xl font-bold text-primary mb-1">البريد الإلكتروني</h4>
                    <p className="text-lg text-muted-foreground dir-ltr">INFO@ALKHEDIVI.COM</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-primary/5 rounded flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-arabic text-xl font-bold text-primary mb-1">العنوان</h4>
                    <p className="text-lg text-muted-foreground leading-relaxed">شارع سعد زغلول - بجوار مسجد عمرو بن العاص، مرسي مطروح - مصر</p>
                    <p className="text-sm text-muted-foreground mt-2 dir-ltr">Saad Zaghloul Street next to Amr Ibn Al-As Mosque, Marsa Matrouh, Egypt</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-primary text-primary-foreground p-8 md:p-10 rounded-2xl shadow-xl"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1523] text-white/60 py-12 border-t border-white/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm mb-8">
            <div className="text-center md:text-left">
              <p className="font-bold text-white text-lg font-arabic mb-1">الخديوي للتوريدات العمومية والمقاولات</p>
              <p>Al-Khedivi General Supplies & Contracting</p>
            </div>
            <div className="text-center flex flex-col md:flex-row items-center gap-2 md:gap-8">
              <p>Tax ID: 774-415-916</p>
              <p>CR: 23719</p>
            </div>
            <div className="text-center md:text-right flex flex-col items-center md:items-end gap-3">
              <a
                href="https://www.linkedin.com/company/alkhedivi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#0077B5] hover:text-[#0099e0] transition-colors font-medium"
                data-testid="link-linkedin-footer"
              >
                <FaLinkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <p>&copy; {new Date().getFullYear()} AL-KHEDIVI. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;