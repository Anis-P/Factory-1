import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cog,
  Factory,
  Gauge,
  Globe2,
  HardHat,
  Headphones,
  Layers3,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Truck,
  Users,
  Warehouse,
  Wrench,
  X,
  Zap,
} from 'lucide-react'

const images = {
  hero: '/images/indian-factory-hero.jpg',
  engineers: '/images/engineers-machinery.jpg',
  warehouse: '/images/warehouse-logistics.jpg',
  production: '/images/production-line.jpg',
  steel: '/images/steel-fabrication.jpg',
  safety: '/images/safety-equipment.jpg',
}

const companyNames = ['Bharat Industries', 'Prime Manufacturing', 'IndiaTech Factory', 'SteelCore Industries', 'FutureBuild Manufacturing']

const services = [
  {
    id: 'industrial-manufacturing',
    title: 'Industrial Manufacturing',
    icon: Factory,
    image: images.hero,
    summary: 'High-volume contract manufacturing for industrial components, assemblies, and engineered goods.',
    details:
      'Our Indian manufacturing facilities deliver repeatable, high-quality output for OEMs, distributors, infrastructure contractors, and export buyers. From raw material planning to dispatch-ready packaging, our teams operate with robust SOPs, production dashboards, and documented quality gates.',
    capabilities: ['Batch and continuous production', 'OEM and private-label manufacturing', 'Material traceability', 'Multi-shift capacity planning'],
  },
  {
    id: 'steel-fabrication',
    title: 'Steel Fabrication',
    icon: Wrench,
    image: images.steel,
    summary: 'Precision cutting, welding, bending, and fabrication for MS, SS, and structural steel requirements.',
    details:
      'SteelCore-grade fabrication cells support frames, brackets, platforms, enclosures, industrial racks, and structural components. Skilled welders, jigs, fixtures, and inspection routines help maintain dimensional consistency across small and large orders.',
    capabilities: ['MIG/TIG/arc welding', 'Laser and plasma cutting coordination', 'Powder coating support', 'Custom drawings and job work'],
  },
  {
    id: 'cnc-machining',
    title: 'CNC Machining',
    icon: Cog,
    image: images.production,
    summary: 'Tight-tolerance machining for shafts, fixtures, dies, spares, and custom machinery parts.',
    details:
      'Our CNC machining network is designed for repeatable accuracy, surface finish control, and fast changeovers. We support prototyping, pilot lots, and recurring production with inspection reports and material certificates when required.',
    capabilities: ['Turning and milling', 'Toolroom support', 'Prototype to production', 'Critical dimension inspection'],
  },
  {
    id: 'product-assembly',
    title: 'Product Assembly',
    icon: Layers3,
    image: images.engineers,
    summary: 'Organized assembly lines for industrial kits, sub-assemblies, and finished packaged products.',
    details:
      'Assembly operations follow line balancing, visual work instructions, torque standards, and final inspection protocols. We help clients reduce vendor complexity by combining manufacturing, assembly, packaging, and logistics under one managed workflow.',
    capabilities: ['Sub-assembly lines', 'Kitting and labeling', 'Final fitment checks', 'Serialized dispatch'],
  },
  {
    id: 'industrial-automation',
    title: 'Industrial Automation',
    icon: Zap,
    image: images.production,
    summary: 'Automation planning, fixtures, sensors, conveyors, and smart factory upgrades for Indian plants.',
    details:
      'FutureBuild Manufacturing teams design practical automation that improves productivity without disrupting plant operations. We focus on measurable ROI, operator safety, reduced manual handling, and real-time production visibility.',
    capabilities: ['Line automation', 'Conveyor integration', 'Process monitoring', 'Safety interlocks'],
  },
  {
    id: 'packaging-solutions',
    title: 'Packaging Solutions',
    icon: PackageCheck,
    image: images.warehouse,
    summary: 'Industrial-grade packaging, palletization, labeling, and export-ready dispatch preparation.',
    details:
      'Packaging teams engineer protective solutions for heavy, delicate, or multi-part industrial products. We support barcode labels, batch coding, branded cartons, wooden pallets, stretch wrapping, and dispatch documentation.',
    capabilities: ['Protective packaging', 'Export pallets', 'Barcode labeling', 'Damage prevention checks'],
  },
  {
    id: 'quality-testing',
    title: 'Quality Testing',
    icon: ShieldCheck,
    image: images.engineers,
    summary: 'Incoming, in-process, and final inspection systems with documented compliance support.',
    details:
      'Quality assurance is embedded at every stage. Our QC teams use check sheets, gauges, sampling plans, visual inspection stations, and customer-specific acceptance criteria to deliver reliable industrial products.',
    capabilities: ['Dimensional inspection', 'Material verification', 'Final QC reports', 'Root cause analysis'],
  },
  {
    id: 'logistics-support',
    title: 'Logistics Support',
    icon: Truck,
    image: images.warehouse,
    summary: 'Nationwide supply, warehouse coordination, loading supervision, and dispatch tracking.',
    details:
      'With hubs serving Pune, Ahmedabad, Chennai and major Indian industrial corridors, we coordinate road transport, loading plans, stock staging, dispatch documents, and partner updates for dependable delivery.',
    capabilities: ['Pan-India dispatch', 'Warehouse staging', 'Route planning', 'Transport partner coordination'],
  },
]

const products = [
  {
    id: 'steel-products',
    title: 'Steel Products',
    category: 'Metals',
    image: images.steel,
    summary: 'MS, SS, fabricated and processed steel products for industrial and construction applications.',
    specs: ['Grades: MS, SS 304/316 options', 'Finish: raw, painted, powder coated', 'Thickness: job-specific', 'Supply: bulk and project lots'],
    features: ['Custom fabrication', 'Mill test certificate support', 'Corrosion-resistant finishes', 'Industrial packaging'],
  },
  {
    id: 'industrial-pipes',
    title: 'Pipes',
    category: 'Construction',
    image: images.warehouse,
    summary: 'Industrial pipe solutions for fabrication, construction, utilities, and process applications.',
    specs: ['Material: MS/GI/SS options', 'Size: project-specific OD and thickness', 'Length: standard and cut-to-size', 'Testing: visual and dimensional'],
    features: ['Bulk stock support', 'Cut length supply', 'Bundled dispatch', 'Related fittings sourcing'],
  },
  {
    id: 'machinery-parts',
    title: 'Machinery Parts',
    category: 'Machined',
    image: images.production,
    summary: 'Precision spares, shafts, brackets, fixtures, housings, and custom machine components.',
    specs: ['Process: CNC/VMC/manual machining', 'Tolerance: drawing based', 'Material: EN series, MS, SS, aluminium', 'Documentation: inspection report optional'],
    features: ['Reverse engineering support', 'Prototype to batch', 'Critical fitment checks', 'Fast replacement cycles'],
  },
  {
    id: 'industrial-tools',
    title: 'Industrial Tools',
    category: 'Tools',
    image: images.engineers,
    summary: 'Durable shopfloor tools, fixtures, maintenance kits, and handling accessories.',
    specs: ['Usage: maintenance and production', 'Build: heavy-duty industrial', 'Customization: branding and kit formats', 'Packaging: labelled kits'],
    features: ['Operator-friendly design', 'Long service life', 'Kitted supply', 'After-sales assistance'],
  },
  {
    id: 'safety-equipment',
    title: 'Safety Equipment',
    category: 'Safety',
    image: images.safety,
    summary: 'PPE, helmets, gloves, signage, and industrial safety kits for factory teams.',
    specs: ['Items: PPE kits, helmets, gloves, signage', 'Use: factory, warehouse, site', 'Compliance: IS/industrial standards based', 'Supply: employee kits and bulk'],
    features: ['Worker-first safety', 'Bulk procurement', 'Site-specific kits', 'Reliable packaging'],
  },
  {
    id: 'construction-materials',
    title: 'Construction Materials',
    category: 'Infrastructure',
    image: images.hero,
    summary: 'Industrial construction consumables, fabricated items, supports, and project supply materials.',
    specs: ['Applications: factories, warehouses, plants', 'Supply: project-wise bundles', 'Quality: vendor checked', 'Dispatch: phased schedules'],
    features: ['Project planning support', 'Vendor consolidation', 'Timely supply', 'Site-ready bundling'],
  },
]

const projects = [
  {
    id: 'pune-auto-components',
    title: 'Automotive Component Line - Pune',
    image: images.production,
    location: 'Pune, Maharashtra',
    value: '₹18 Cr annual supply program',
    summary: 'Set up recurring production and assembly workflow for precision brackets and machine spares.',
  },
  {
    id: 'ahmedabad-warehouse-upgrade',
    title: 'Industrial Warehouse Upgrade - Ahmedabad',
    image: images.warehouse,
    location: 'Ahmedabad, Gujarat',
    value: '42,000 sq.ft. operational improvement',
    summary: 'Delivered fabricated racks, loading bay accessories, safety signage, and dispatch process redesign.',
  },
  {
    id: 'chennai-steel-fabrication',
    title: 'Heavy Steel Fabrication - Chennai',
    image: images.steel,
    location: 'Chennai, Tamil Nadu',
    value: '1,200 MT fabricated structures',
    summary: 'Managed steel fabrication, finishing, packing, and phased delivery for an infrastructure client.',
  },
]

const blogs = [
  {
    id: 'manufacturing-trends-india',
    title: 'Manufacturing Trends Reshaping Indian Factories',
    tag: 'Manufacturing Trends',
    image: images.hero,
    excerpt: 'How Indian factories are combining skilled manpower, automation, and digital planning to improve reliability.',
  },
  {
    id: 'factory-automation-roi',
    title: 'Factory Automation: Where Indian MSMEs Should Start',
    tag: 'Factory Automation',
    image: images.production,
    excerpt: 'Practical automation opportunities that deliver measurable ROI without overcomplicating operations.',
  },
  {
    id: 'industrial-safety-systems',
    title: 'Industrial Safety Systems for High-Output Plants',
    tag: 'Industrial Safety',
    image: images.safety,
    excerpt: 'Safety signage, PPE, training, and supervision systems that protect teams and production schedules.',
  },
  {
    id: 'supply-chain-management',
    title: 'Building a Resilient Industrial Supply Chain in India',
    tag: 'Supply Chain',
    image: images.warehouse,
    excerpt: 'Vendor planning, inventory buffers, logistics coordination, and documentation practices for dependable supply.',
  },
]

const infrastructure = [
  ['Factory Units', images.hero, 'Multi-bay production facilities with dedicated zones for fabrication, assembly, packaging, and dispatch.'],
  ['Warehouses', images.warehouse, 'Organized storage with material tagging, dispatch staging, and bulk handling capacity.'],
  ['Machinery', images.production, 'Modern production machinery supported by skilled operators, maintenance routines, and quality checks.'],
  ['Production Lines', images.engineers, 'Line-balanced workflows for repeatable output and controlled work-in-progress movement.'],
  ['Loading Areas', images.warehouse, 'Truck-ready loading docks, pallet staging, and dispatch supervision for safe movement.'],
  ['Office Spaces', images.engineers, 'Professional planning, procurement, engineering, sales, and customer support teams.'],
]

const certifications = ['ISO 9001 Quality Management', 'MSME Registered Enterprise', 'GST Compliant Operations', 'Factory Safety Compliance', 'Material Traceability System', 'Vendor Quality Approval']

const team = [
  ['Rajesh Kulkarni', 'Managing Director', '28 years in Indian industrial manufacturing', images.engineers],
  ['Priya Nair', 'Head - Quality Assurance', 'Leads process audits, QC systems, and customer compliance', images.hero],
  ['Arvind Patel', 'Plant Operations Head', 'Specialist in production planning and workforce productivity', images.production],
  ['Meera Iyer', 'Business Development', 'Supports OEMs, distributors, exporters, and project buyers', images.warehouse],
]

const faqs = [
  ['Do you supply across India?', 'Yes. We coordinate production and dispatch for clients across Maharashtra, Gujarat, Tamil Nadu, Karnataka, Telangana, Delhi NCR and other major industrial regions.'],
  ['Can you manufacture as per custom drawings?', 'Yes. Our team reviews drawings, tolerances, materials, quantities, packaging and inspection expectations before finalizing production.'],
  ['Do you support OEM and private-label requirements?', 'Yes. We can support recurring OEM manufacturing, branded packaging, documentation, and confidential partner arrangements.'],
  ['What is your minimum order quantity?', 'MOQ depends on product category, material and customization. We support pilot orders as well as recurring bulk supply programs.'],
  ['Can we visit the factory?', 'Business partners can schedule factory visits by contacting our sales team. Visits are coordinated based on operational and safety availability.'],
]

function PageShell({ children }: { children: ReactNode }) {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#081014] text-slate-100">
        <NavBar />
        {children}
        <Footer />
      </div>
    </BrowserRouter>
  )
}

function NavBar() {
  const [open, setOpen] = useState(false)
  const navItems = [
    ['Home', '/'],
    ['About', '/about'],
    ['Services', '/services'],
    ['Products', '/products'],
    ['Infrastructure', '/infrastructure'],
    ['Projects', '/projects'],
    ['Certifications', '/certifications'],
    ['Careers', '/careers'],
    ['Blog', '/blog'],
    ['FAQ', '/faq'],
    ['Contact', '/contact'],
  ]
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071014]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-700 shadow-lg shadow-amber-900/30">
            <Factory className="h-6 w-6 text-[#091115]" />
          </span>
          <span>
            <span className="block text-lg font-black tracking-tight text-white">Bharat Industries</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300/80">Prime Manufacturing</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} className={({ isActive }) => `rounded-full px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="tel:1234567890" className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-white hover:border-amber-300/60 hover:text-amber-200">
            <Phone className="h-4 w-4" /> 1234567890
          </a>
          <Link to="/contact" className="rounded-full bg-white px-5 py-2.5 text-sm font-black text-slate-950 transition hover:bg-amber-300">Get Inquiry</Link>
        </div>
        <button className="rounded-xl border border-white/10 p-2 xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#071014] px-4 pb-4 xl:hidden">
          <div className="grid gap-2 pt-3 sm:grid-cols-2">
            {navItems.map(([label, path]) => (
              <NavLink key={path} to={path} onClick={() => setOpen(false)} className="rounded-2xl border border-white/10 px-4 py-3 text-sm font-bold text-slate-200 hover:bg-white/10">
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function App() {
  return (
    <PageShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:id" element={<ServiceDetailPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/infrastructure" element={<InfrastructurePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </PageShell>
  )
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.65, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  )
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-black uppercase tracking-[0.35em] text-amber-300">{eyebrow}</p>
      <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="mt-5 text-lg leading-8 text-slate-300">{text}</p>
    </Reveal>
  )
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: `url(${images.hero})` }} />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,.34),transparent_28%),linear-gradient(90deg,rgba(5,10,13,.98),rgba(5,10,13,.72),rgba(5,10,13,.45))]" />
      <div className="absolute left-1/2 top-20 -z-10 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-4 py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100 backdrop-blur">
            <BadgeCheck className="h-4 w-4" /> ISO-led Indian manufacturing group
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.05em] text-white md:text-7xl lg:text-8xl">
            Powerful Indian Factory & Manufacturing Excellence.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
            Bharat Industries delivers enterprise-grade manufacturing, steel fabrication, CNC machining, quality testing, packaging, and nationwide industrial supply from modern Indian production facilities.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link to="/products" className="group inline-flex items-center justify-center rounded-full bg-amber-400 px-7 py-4 font-black text-slate-950 shadow-2xl shadow-amber-900/30 transition hover:-translate-y-1 hover:bg-white">
              Explore Products <ArrowRight className="ml-2 h-5 w-5 transition group-hover:translate-x-1" />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-4 font-black text-white backdrop-blur transition hover:-translate-y-1 hover:border-amber-300 hover:text-amber-200">
              Request Factory Quote
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ['25+', 'Years Experience'],
              ['3', 'Industrial Hubs'],
              ['12k+', 'MT Annual Capacity'],
              ['98%', 'On-time Dispatch'],
            ].map(([num, label]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-xl">
                <p className="text-3xl font-black text-amber-300">{num}</p>
                <p className="mt-1 text-sm font-semibold text-slate-300">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="relative hidden lg:block">
          <motion.div animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} className="rounded-[2.5rem] border border-white/15 bg-white/10 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <img src={images.engineers} alt="Indian factory engineers" className="h-[520px] w-full rounded-[2rem] object-cover" />
            <div className="absolute -left-8 top-16 rounded-3xl border border-white/10 bg-[#0a171c]/90 p-5 shadow-2xl backdrop-blur-xl">
              <HardHat className="mb-3 h-8 w-8 text-amber-300" />
              <p className="text-2xl font-black">Skilled Engineers</p>
              <p className="text-sm text-slate-300">Production + QC teams</p>
            </div>
            <div className="absolute -bottom-8 right-10 rounded-3xl border border-amber-300/30 bg-amber-300 p-5 text-slate-950 shadow-2xl shadow-amber-900/30">
              <p className="text-3xl font-black">24/7</p>
              <p className="text-sm font-bold">Multi-shift capacity</p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <main>
      <Hero />
      <TrustedStrip />
      <AboutPreview />
      <ServicesSection />
      <ProductsSection />
      <InfrastructureSection />
      <ProcessSection />
      <WhyChooseSection />
      <CertificationsSection compact />
      <ProjectsSection />
      <TeamSection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection compact />
      <ContactSection />
    </main>
  )
}

function TrustedStrip() {
  return (
    <section className="border-y border-white/10 bg-[#0b171c] py-5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-4 text-sm font-black uppercase tracking-[0.2em] text-slate-400 lg:px-8">
        {companyNames.map((name) => <span key={name} className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3">{name}</span>)}
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <p className="mb-3 text-sm font-black uppercase tracking-[0.35em] text-amber-300">About Company</p>
          <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">Built for India's next generation of industrial growth.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Bharat Industries is a premium manufacturing partner serving OEMs, infrastructure companies, distributors, and project buyers. Our mission is to combine Indian engineering capability with disciplined quality systems, strong vendor networks, and transparent communication.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['Mission', 'Deliver dependable products, predictable timelines, and factory-backed trust.'],
              ['Vision', 'Become a leading Indian industrial supply and manufacturing platform.'],
              ['Capabilities', 'Fabrication, machining, assembly, testing, packaging, and dispatch.'],
              ['Infrastructure', 'Production bays, warehouses, loading zones, offices, and QC stations.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 hover:border-amber-300/40">
                <h3 className="text-xl font-black text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="grid gap-4 sm:grid-cols-2">
          <img src={images.production} alt="Indian production line" className="h-72 w-full rounded-[2rem] object-cover shadow-2xl" />
          <img src={images.warehouse} alt="Indian warehouse logistics" className="mt-10 h-72 w-full rounded-[2rem] object-cover shadow-2xl" />
          <div className="rounded-[2rem] bg-gradient-to-br from-amber-300 to-orange-700 p-8 text-slate-950 shadow-2xl shadow-amber-900/20">
            <p className="text-5xl font-black">12,000+</p>
            <p className="mt-2 font-bold">metric tons annual handling capability across products and materials.</p>
          </div>
          <img src={images.steel} alt="Steel fabrication" className="h-72 w-full rounded-[2rem] object-cover shadow-2xl" />
        </Reveal>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section className="bg-[#0b171c] py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Industrial Services" title="End-to-end factory services for serious business buyers." text="Click any service to explore detailed capabilities, processes, and engagement models." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service }: { service: typeof services[number] }) {
  const Icon = service.icon
  return (
    <Reveal>
      <Link to={`/services/${service.id}`} className="group block h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-xl transition hover:-translate-y-2 hover:border-amber-300/50 hover:bg-white/[0.07]">
        <div className="relative h-44 overflow-hidden">
          <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071014] to-transparent" />
          <div className="absolute left-5 top-5 rounded-2xl bg-amber-300 p-3 text-slate-950"><Icon className="h-6 w-6" /></div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-black text-white">{service.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">{service.summary}</p>
          <span className="mt-5 inline-flex items-center font-black text-amber-300">View details <ChevronRight className="h-4 w-4" /></span>
        </div>
      </Link>
    </Reveal>
  )
}

function ProductsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Products" title="Industrial products engineered for dependable supply." text="Explore steel products, pipes, machinery parts, industrial tools, safety equipment, and construction materials." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: typeof products[number] }) {
  return (
    <Reveal>
      <Link to={`/products/${product.id}`} className="group block overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b171c] transition hover:-translate-y-2 hover:border-amber-300/50">
        <div className="h-60 overflow-hidden"><img src={product.image} alt={product.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" /></div>
        <div className="p-7">
          <span className="rounded-full bg-amber-300/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-300">{product.category}</span>
          <h3 className="mt-4 text-2xl font-black text-white">{product.title}</h3>
          <p className="mt-3 leading-7 text-slate-300">{product.summary}</p>
          <div className="mt-5 flex items-center justify-between text-sm font-black text-amber-300">
            Product details <ArrowRight className="h-5 w-5" />
          </div>
        </div>
      </Link>
    </Reveal>
  )
}

function InfrastructureSection() {
  return (
    <section className="bg-[#0b171c] py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Infrastructure" title="Factory units, warehouses, production lines and dispatch readiness." text="A premium industrial ecosystem designed for capacity, safety, quality, and reliable partner communication." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {infrastructure.map(([title, image, text]) => (
            <Reveal key={title} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
              <img src={image} alt={title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-6">
                <h3 className="text-2xl font-black text-white">{title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  const steps = [
    ['Raw Materials', 'Material sourcing, inward inspection, tagging, and storage planning.', Warehouse],
    ['Manufacturing', 'Production planning, machining, fabrication, and line supervision.', Cog],
    ['Quality Testing', 'Dimensional checks, visual inspection, sampling, and documentation.', ShieldCheck],
    ['Packaging', 'Protective packaging, labels, pallets, and dispatch-ready documentation.', PackageCheck],
    ['Dispatch', 'Loading supervision, transport coordination, and partner updates.', Truck],
  ]
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Production Process" title="A controlled workflow from material to movement." text="Every order follows a structured industrial process designed for consistency and accountability." />
        <div className="grid gap-5 lg:grid-cols-5">
          {steps.map(([title, text, Icon], index) => {
            const StepIcon = Icon as typeof Factory
            return (
              <Reveal key={title as string} className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6">
                <span className="text-sm font-black text-amber-300">0{index + 1}</span>
                <StepIcon className="mt-5 h-10 w-10 text-amber-300" />
                <h3 className="mt-6 text-xl font-black text-white">{title as string}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{text as string}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function WhyChooseSection() {
  const items = [
    ['Advanced machinery', 'Production-ready equipment, preventive maintenance and operator discipline.', Cog],
    ['Skilled engineers', 'Experienced Indian engineers, supervisors, welders, machinists, and QC teams.', HardHat],
    ['Fast production', 'Capacity planning and multi-shift operations for urgent industrial orders.', Gauge],
    ['Quality assurance', 'Inspection gates, check sheets, traceability and continuous improvement.', ShieldCheck],
    ['Timely delivery', 'Practical commitments, dispatch planning and transport coordination.', Clock],
    ['Nationwide supply', 'Reliable movement to major industrial corridors across India.', Globe2],
  ]
  return (
    <section className="bg-[#0b171c] py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Why Choose Us" title="The confidence of an enterprise manufacturer with the agility of an Indian partner." text="We are built for businesses that need quality, speed, and accountability at every stage." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, text, Icon]) => {
            const ItemIcon = Icon as typeof Factory
            return <Reveal key={title as string} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-2 hover:border-amber-300/40"><ItemIcon className="h-10 w-10 text-amber-300" /><h3 className="mt-5 text-2xl font-black text-white">{title as string}</h3><p className="mt-3 leading-7 text-slate-300">{text as string}</p></Reveal>
          })}
        </div>
      </div>
    </section>
  )
}

function CertificationsSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Certifications" title="Compliance-minded manufacturing for professional buyers." text="Our systems support audit-readiness, documentation, quality assurance and safe factory operations." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <Reveal key={cert} className="rounded-[2rem] border border-amber-300/20 bg-amber-300/10 p-7">
              <Award className="h-10 w-10 text-amber-300" />
              <h3 className="mt-5 text-xl font-black text-white">{cert}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">Maintained through internal SOPs, management review, vendor checks, training, and documented operations.</p>
            </Reveal>
          ))}
        </div>
        {!compact && <LongContentBlock />}
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section className="bg-[#0b171c] py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Projects" title="Completed industrial projects across Indian manufacturing corridors." text="A showcase of production, fabrication, warehouse, and supply-chain assignments delivered for business clients." />
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <Reveal key={project.id}>
              <Link to={`/projects/${project.id}`} className="group block overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition hover:-translate-y-2 hover:border-amber-300/50">
                <img src={project.image} alt={project.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-7">
                  <p className="flex items-center gap-2 text-sm font-bold text-amber-300"><MapPin className="h-4 w-4" />{project.location}</p>
                  <h3 className="mt-3 text-2xl font-black text-white">{project.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{project.summary}</p>
                  <p className="mt-4 font-black text-white">{project.value}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Team" title="Experienced Indian engineers and industrial management." text="Leadership focused on quality, operations, safety, customer relationships and scalable manufacturing systems." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {team.map(([name, role, bio, image]) => (
            <Reveal key={name} className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b171c]">
              <img src={image} alt={name} className="h-72 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-black text-white">{name}</h3>
                <p className="mt-1 font-bold text-amber-300">{role}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">{bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const reviews = [
    ['OEM Procurement Head', 'Bharat Industries improved our component supply reliability and gave us strong documentation for recurring orders.'],
    ['Infrastructure Contractor', 'Their steel fabrication and dispatch planning helped us keep a tight site schedule in Gujarat.'],
    ['Industrial Distributor', 'Premium packaging, clear communication and consistent product quality make them a trusted partner.'],
  ]
  return (
    <section className="bg-[#0b171c] py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Testimonials" title="Trusted by procurement teams, distributors and project buyers." text="Client feedback from industrial assignments across manufacturing, infrastructure and supply chain domains." />
        <div className="grid gap-6 lg:grid-cols-3">
          {reviews.map(([name, text]) => (
            <Reveal key={name} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
              <div className="mb-5 flex gap-1 text-amber-300">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
              <p className="text-lg leading-8 text-slate-200">“{text}”</p>
              <p className="mt-6 font-black text-white">{name}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function BlogSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle eyebrow="Industrial Blog" title="Insights for Indian manufacturing decision-makers." text="Practical articles on manufacturing trends, factory automation, safety and supply-chain management." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}
        </div>
      </div>
    </section>
  )
}

function BlogCard({ blog }: { blog: typeof blogs[number] }) {
  return (
    <Reveal className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b171c]">
      <img src={blog.image} alt={blog.title} className="h-48 w-full object-cover" />
      <div className="p-6">
        <span className="text-xs font-black uppercase tracking-widest text-amber-300">{blog.tag}</span>
        <h3 className="mt-3 text-xl font-black text-white">{blog.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{blog.excerpt}</p>
      </div>
    </Reveal>
  )
}

function FAQSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? 'bg-[#0b171c] py-24' : 'py-24'}>
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <SectionTitle eyebrow="FAQ" title="Industrial business questions answered." text="Common questions from buyers, distributors, OEM teams and business partners." />
        <div className="space-y-4">
          {faqs.map(([q, a]) => (
            <Reveal key={q} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-black text-white">{q}</h3>
              <p className="mt-3 leading-7 text-slate-300">{a}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <Reveal>
          <p className="mb-3 text-sm font-black uppercase tracking-[0.35em] text-amber-300">Contact Us</p>
          <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">Start your industrial inquiry.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">Share your product, drawing, quantity, location, and timeline. Our business team will coordinate production feasibility and commercial response.</p>
          <div className="mt-8 space-y-4">
            <ContactLine icon={<Phone />} title="Phone" text="1234567890" />
            <ContactLine icon={<Mail />} title="Email" text="noemail@gmail.com" />
            <ContactLine icon={<MapPin />} title="Factory Addresses" text="Pune, Maharashtra • Ahmedabad, Gujarat • Chennai, Tamil Nadu, India" />
            <ContactLine icon={<Clock />} title="Office Timings" text="Monday to Saturday, 9:30 AM - 6:30 PM" />
          </div>
        </Reveal>
        <InquiryForm />
      </div>
    </section>
  )
}

function ContactLine({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <div className="flex gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5"><span className="text-amber-300">{icon}</span><span><span className="block font-black text-white">{title}</span><span className="mt-1 block text-slate-300">{text}</span></span></div>
}

function InquiryForm() {
  const [sent, setSent] = useState(false)
  return (
    <Reveal className="rounded-[2rem] border border-white/10 bg-[#0b171c] p-6 shadow-2xl md:p-8">
      <h3 className="text-2xl font-black text-white">Inquiry Form</h3>
      {sent ? (
        <div className="mt-6 rounded-3xl border border-emerald-400/30 bg-emerald-400/10 p-6 text-emerald-100">
          <CheckCircle2 className="mb-3 h-10 w-10" />
          <p className="text-xl font-black">Inquiry captured successfully.</p>
          <p className="mt-2 text-emerald-100/80">This offline-ready demo stores no data, but the UI is ready to connect with your CRM or email workflow.</p>
        </div>
      ) : (
        <form className="mt-6 grid gap-4" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <div className="grid gap-4 md:grid-cols-2"><input required placeholder="Full name" className="input" /><input required placeholder="Company name" className="input" /></div>
          <div className="grid gap-4 md:grid-cols-2"><input required type="tel" placeholder="Phone number" className="input" /><input required type="email" placeholder="Email address" className="input" /></div>
          <select className="input" defaultValue=""><option value="" disabled>Select requirement</option><option>Product supply</option><option>Manufacturing service</option><option>Partnership / distributorship</option><option>Factory visit</option></select>
          <textarea required placeholder="Describe product, quantity, location and timeline" rows={5} className="input" />
          <button className="rounded-full bg-amber-400 px-7 py-4 font-black text-slate-950 transition hover:bg-white">Submit Industrial Inquiry</button>
        </form>
      )}
    </Reveal>
  )
}

function PageHero({ eyebrow, title, text, image = images.hero }: { eyebrow: string; title: string; text: string; image?: string }) {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071014] via-[#071014]/85 to-[#071014]/50" />
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal className="max-w-4xl">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.35em] text-amber-300">{eyebrow}</p>
          <h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-slate-200">{text}</p>
        </Reveal>
      </div>
    </section>
  )
}

function AboutPage() {
  return <main><PageHero eyebrow="About Us" title="A trusted Indian manufacturing partner." text="Bharat Industries brings together production capacity, engineering discipline, quality assurance, and nationwide industrial supply." image={images.engineers} /><AboutPreview /><WhyChooseSection /><TeamSection /><ContactSection /></main>
}

function ServicesPage() {
  return <main><PageHero eyebrow="Services" title="Factory services for enterprise-level industrial buyers." text="From fabrication and CNC machining to assembly, packaging, testing, automation, and logistics support." image={images.production} /><ServicesSection /><ContactSection /></main>
}

function ServiceDetailPage() {
  const { id } = useParams()
  const service = services.find((item) => item.id === id) ?? services[0]
  const Icon = service.icon
  return (
    <main>
      <PageHero eyebrow="Service Detail" title={service.title} text={service.summary} image={service.image} />
      <section className="py-24"><div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1fr_.7fr] lg:px-8"><Reveal><Icon className="h-14 w-14 text-amber-300" /><h2 className="mt-6 text-4xl font-black text-white">Capability Overview</h2><p className="mt-6 text-lg leading-9 text-slate-300">{service.details}</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{service.capabilities.map((cap) => <div key={cap} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"><CheckCircle2 className="mb-3 h-6 w-6 text-amber-300" /><p className="font-bold text-white">{cap}</p></div>)}</div><Link to="/contact" className="mt-9 inline-flex rounded-full bg-amber-400 px-7 py-4 font-black text-slate-950 hover:bg-white">Inquire for {service.title}</Link></Reveal><Reveal><img src={service.image} alt={service.title} className="h-[520px] w-full rounded-[2rem] object-cover" /></Reveal></div></section>
      <ProcessSection />
    </main>
  )
}

function ProductsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]
  const filtered = useMemo(() => products.filter((p) => (category === 'All' || p.category === category) && `${p.title} ${p.summary}`.toLowerCase().includes(query.toLowerCase())), [query, category])
  return (
    <main>
      <PageHero eyebrow="Products" title="Search industrial product categories." text="Clickable product cards with specifications, features, galleries, inquiry buttons, and related products." image={images.steel} />
      <section className="py-16"><div className="mx-auto max-w-7xl px-4 lg:px-8"><div className="mb-8 grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 md:grid-cols-[1fr_auto]"><label className="relative"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, categories, specifications..." className="input pl-12" /></label><div className="flex flex-wrap gap-2">{categories.map((cat) => <button key={cat} onClick={() => setCategory(cat)} className={`rounded-full px-4 py-2 text-sm font-black ${category === cat ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'}`}>{cat}</button>)}</div></div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>
    </main>
  )
}

function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id) ?? products[0]
  const related = products.filter((p) => p.id !== product.id).slice(0, 3)
  return (
    <main>
      <PageHero eyebrow="Product Detail" title={product.title} text={product.summary} image={product.image} />
      <section className="py-24"><div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1fr_.8fr] lg:px-8"><Reveal><span className="rounded-full bg-amber-300/10 px-4 py-2 text-sm font-black text-amber-300">{product.category}</span><h2 className="mt-6 text-4xl font-black text-white">Specifications</h2><div className="mt-6 grid gap-3">{product.specs.map((spec) => <div key={spec} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 font-semibold text-slate-200">{spec}</div>)}</div><h3 className="mt-10 text-3xl font-black text-white">Features</h3><div className="mt-5 grid gap-4 sm:grid-cols-2">{product.features.map((feature) => <div key={feature} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"><CheckCircle2 className="h-5 w-5 shrink-0 text-amber-300" /><span>{feature}</span></div>)}</div><Link to="/contact" className="mt-9 inline-flex rounded-full bg-amber-400 px-7 py-4 font-black text-slate-950 hover:bg-white">Send Product Inquiry</Link></Reveal><Reveal className="grid gap-4"><img src={product.image} alt={product.title} className="h-80 w-full rounded-[2rem] object-cover" /><div className="grid grid-cols-2 gap-4"><img src={images.engineers} alt="Quality team" className="h-44 rounded-3xl object-cover" /><img src={images.warehouse} alt="Warehouse" className="h-44 rounded-3xl object-cover" /></div></Reveal></div></section><section className="bg-[#0b171c] py-20"><div className="mx-auto max-w-7xl px-4 lg:px-8"><h2 className="mb-8 text-3xl font-black text-white">Related Products</h2><div className="grid gap-6 md:grid-cols-3">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div></div></section>
    </main>
  )
}

function InfrastructurePage() {
  return <main><PageHero eyebrow="Infrastructure" title="Modern manufacturing infrastructure across Indian industrial hubs." text="Production bays, warehouses, machinery, loading areas, QC stations and business offices designed for professional operations." image={images.warehouse} /><InfrastructureSection /><ProcessSection /><ContactSection /></main>
}

function ProjectsPage() {
  return <main><PageHero eyebrow="Projects" title="Industrial projects and supply programs delivered with confidence." text="Explore completed factory, fabrication, warehouse, and supply-chain assignments for Indian business clients." image={images.steel} /><ProjectsSection /></main>
}

function ProjectDetailPage() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id) ?? projects[0]
  return <main><PageHero eyebrow="Project Detail" title={project.title} text={project.summary} image={project.image} /><section className="py-24"><div className="mx-auto max-w-5xl px-4 lg:px-8"><Reveal className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8"><p className="text-amber-300"><MapPin className="mr-2 inline h-5 w-5" />{project.location}</p><h2 className="mt-4 text-4xl font-black text-white">Project Scope</h2><p className="mt-6 text-lg leading-9 text-slate-300">The assignment included requirement mapping, production planning, vendor coordination, fabrication or assembly supervision, quality inspection, packaging, dispatch documentation and milestone communication. Bharat Industries delivered a professional industrial workflow suitable for enterprise clients and recurring supply needs.</p><p className="mt-6 text-2xl font-black text-white">Impact: {project.value}</p></Reveal></div></section><ContactSection /></main>
}

function CertificationsPage() {
  return <main><PageHero eyebrow="Certifications" title="Quality, safety and compliance systems for reliable manufacturing." text="Certification cards, compliance details, documentation readiness and audit-minded operations." image={images.engineers} /><CertificationsSection /></main>
}

function CareersPage() {
  const roles = ['Production Supervisor', 'Quality Inspector', 'CNC Operator', 'Welding Technician', 'Sales Engineer', 'Warehouse Executive']
  return <main><PageHero eyebrow="Careers" title="Build your industrial career with Bharat Industries." text="Join a professional Indian manufacturing team focused on safety, skill development, discipline and growth." image={images.engineers} /><section className="py-24"><div className="mx-auto max-w-7xl px-4 lg:px-8"><SectionTitle eyebrow="Open Roles" title="Factory, engineering and business opportunities." text="We welcome skilled professionals who value quality, responsibility and teamwork." /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{roles.map((role) => <Reveal key={role} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7"><BriefcaseBusiness className="h-9 w-9 text-amber-300" /><h3 className="mt-5 text-2xl font-black text-white">{role}</h3><p className="mt-3 leading-7 text-slate-300">Full-time role with safety training, process discipline, team support and growth opportunities.</p><Link to="/contact" className="mt-5 inline-flex font-black text-amber-300">Apply now <ArrowRight className="ml-2 h-5 w-5" /></Link></Reveal>)}</div></div></section></main>
}

function BlogPage() {
  return <main><PageHero eyebrow="Blog" title="Industrial articles for manufacturers, buyers and distributors." text="Content-rich insights on manufacturing trends, automation, safety, logistics and supply-chain management." image={images.hero} /><BlogSection /><section className="bg-[#0b171c] py-20"><div className="mx-auto max-w-4xl px-4 text-lg leading-9 text-slate-300 lg:px-8"><h2 className="text-4xl font-black text-white">Knowledge for modern Indian factories</h2><p className="mt-6">Our editorial focus is practical: how to reduce downtime, improve dispatch predictability, manage suppliers, upgrade safety practices, standardize quality, and align factory teams with customer expectations. These articles are written for real business conversations between plant owners, procurement heads, project managers and distribution partners.</p></div></section></main>
}

function FAQPage() {
  return <main><PageHero eyebrow="FAQ" title="Frequently asked industrial and business questions." text="Answers for OEMs, distributors, procurement teams, project buyers and factory-visit requests." image={images.warehouse} /><FAQSection /></main>
}

function ContactPage() {
  return <main><PageHero eyebrow="Contact" title="Connect with our Indian manufacturing team." text="Share your requirement for products, services, projects, partnerships, careers or factory visits." image={images.warehouse} /><ContactSection /><section className="bg-[#0b171c] pb-24"><div className="mx-auto max-w-7xl px-4 lg:px-8"><div className="grid min-h-96 place-items-center rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(245,158,11,.16),rgba(255,255,255,.04)),radial-gradient(circle_at_30%_30%,rgba(245,158,11,.20),transparent_25%)] p-8 text-center"><MapPin className="mx-auto h-14 w-14 text-amber-300" /><h2 className="mt-5 text-3xl font-black text-white">Factory Network Map</h2><p className="mt-3 max-w-2xl text-slate-300">Offline-ready map placeholder for Pune, Ahmedabad and Chennai industrial addresses. This section can be connected to Google Maps on live deployment.</p></div></div></section></main>
}

function LongContentBlock() {
  return <Reveal className="mt-12 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8"><h3 className="text-3xl font-black text-white">Compliance Detail</h3><p className="mt-5 text-lg leading-9 text-slate-300">Our compliance approach covers documented SOPs, controlled production flows, inward and outward material checks, customer-specific inspection plans, workplace safety reviews, maintenance planning and dispatch documentation. For enterprise clients, we support quality records, material certificates where applicable, batch references, packaging labels and structured communication during production milestones.</p></Reveal>
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050b0e] py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-400 text-slate-950"><Factory /></span><span className="text-xl font-black text-white">Bharat Industries</span></div>
          <p className="mt-5 leading-7 text-slate-400">Premium Indian factory and manufacturing company website for enterprise products, services, infrastructure, certifications, projects and partnerships.</p>
          <div className="mt-5 flex gap-3"><span className="rounded-full bg-white/10 p-3"><Globe2 className="h-5 w-5" /></span><span className="rounded-full bg-white/10 p-3"><Users className="h-5 w-5" /></span><span className="rounded-full bg-white/10 p-3"><Headphones className="h-5 w-5" /></span></div>
        </div>
        <FooterList title="Quick Links" items={[['About Us','/about'],['Infrastructure','/infrastructure'],['Projects','/projects'],['Careers','/careers'],['Contact Us','/contact']]} />
        <FooterList title="Services" items={services.slice(0,5).map((s) => [s.title, `/services/${s.id}`])} />
        <FooterList title="Products" items={products.slice(0,5).map((p) => [p.title, `/products/${p.id}`])} />
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 pt-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© 2026 Bharat Industries. Industrial manufacturing website.</p>
        <p>Phone: 1234567890 • noemail@gmail.com • Pune / Ahmedabad / Chennai, India</p>
      </div>
    </footer>
  )
}

function FooterList({ title, items }: { title: string; items: string[][] }) {
  return <div><h3 className="mb-5 text-lg font-black text-white">{title}</h3><ul className="space-y-3">{items.map(([label, path]) => <li key={path}><Link to={path} className="text-slate-400 transition hover:text-amber-300">{label}</Link></li>)}</ul></div>
}

export default App
