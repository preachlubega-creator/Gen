import { useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  CircleDollarSign,
  Heart,
  Leaf,
  Menu,
  Sprout,
  Users,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import heroImage from '../assets/images/agririse_portal_hero_1795477085816.jpg';
import type { SectorSlug } from '../domain/types.ts';
import { ACADEMY_PROGRAMS, MOBILE_MONEY_DETAILS } from '../domain/publicPrograms.ts';
import { formatCurrency } from '../lib/format.ts';

export type PublicPage = 'home' | 'donate' | 'academy' | 'join' | 'signin';

interface PublicSiteProps {
  page: PublicPage;
  authenticated: boolean;
  memberId: number | null;
  isAdmin: boolean;
  authError: string | null;
  enrollmentError: string | null;
  enrolling: boolean;
  onNavigate: (path: string) => void;
  onGoogleSignIn: () => void;
  onEnroll: (input: {
    fullName: string;
    phone: string;
    location: string;
    programSlug: SectorSlug;
  }) => Promise<void>;
}

function ActionLink({
  children,
  to,
  onNavigate,
  secondary = false,
}: {
  children: ReactNode;
  to: string;
  onNavigate: (path: string) => void;
  secondary?: boolean;
}) {
  return (
    <a
      href={to}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(to);
      }}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition-all ${
        secondary
          ? 'border border-white/35 bg-white/10 text-white hover:bg-white/20'
          : 'bg-[#c9ef63] text-[#18271d] hover:-translate-y-0.5 hover:bg-[#d5f483]'
      }`}
    >
      {children}
    </a>
  );
}

function SiteHeader({
  onNavigate,
}: {
  onNavigate: (path: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links: Array<{ label: string; path: string }> = [
    { label: 'Home', path: '/' },
    { label: 'Departments', path: '/#projects' },
    { label: 'Poultry', path: '/#poultry' },
    { label: 'Academy', path: '/academy' },
  ];

  const goTo = (path: string) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between gap-5 rounded-full border border-white/20 bg-[#183a2a]/75 px-4 py-2.5 text-white shadow-[0_16px_40px_rgba(15,35,25,0.28)] backdrop-blur-xl lg:px-6">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              goTo('/');
            }}
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-[#c9ef63] text-[#183a2a]">
              <Sprout className="size-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-extrabold tracking-tight">
                GenZ AgriRise
              </span>
              <span className="block text-[10px] font-medium text-white/60">
                Cooperative
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.path}
                onClick={(event) => {
                  event.preventDefault();
                  goTo(link.path);
                }}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center sm:flex">
            <ActionLink to="/join" onNavigate={goTo}>
              Join Academy <ArrowRight className="size-4" />
            </ActionLink>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white sm:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
        {menuOpen && (
          <nav
            className="mt-2 grid gap-1 rounded-3xl border border-white/20 bg-[#183a2a]/75 p-3 text-white shadow-[0_16px_40px_rgba(15,35,25,0.28)] backdrop-blur-xl sm:hidden"
            aria-label="Mobile navigation"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.path}
                onClick={(event) => {
                  event.preventDefault();
                  goTo(link.path);
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/join"
              onClick={(event) => {
                event.preventDefault();
                goTo('/join');
              }}
              className="mt-1 rounded-full bg-[#c9ef63] px-4 py-3 text-center text-sm font-bold text-[#183a2a]"
            >
              Join Academy
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

function SiteFooter({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <footer className="bg-[#142d21] px-5 py-10 text-white lg:px-10">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-display font-bold">
            <Sprout className="size-5 text-[#c9ef63]" />
            GenZ AgriRise Cooperative
          </div>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/60">
            Empowering Ugandan Youth Through Commercial Agriculture.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/70">
          {[
            ['Constitution & Governance Docs', '/#governance'],
            ['2030 Master Plan', '/#projects'],
            ['Financial Summaries', '/donate'],
            ['Contact Leadership', '/signin'],
          ].map(([label, path]) => (
            <a
              key={path}
              href={path}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(path);
              }}
              className="transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-[1280px] border-t border-white/10 pt-5 text-xs text-white/45">
        © {new Date().getFullYear()} GenZ AgriRise Cooperative
      </div>
    </footer>
  );
}

function ProgramCards({
  onJoin,
  showFees = false,
}: {
  onJoin: (slug: SectorSlug) => void;
  showFees?: boolean;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {ACADEMY_PROGRAMS.map((program, index) => (
        <article
          key={program.slug}
          className="group flex min-h-[260px] flex-col rounded-2xl border border-[#dfe6dc] bg-white p-5 shadow-[0_8px_28px_rgba(27,45,33,0.045)] transition-all hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(27,45,33,0.09)]"
        >
          <span className="grid size-11 place-items-center rounded-2xl bg-[#e9f2df] text-[#315d3d]">
            {index === 0 ? (
              <Leaf className="size-5" />
            ) : index === 1 ? (
              <Sprout className="size-5" />
            ) : index === 2 ? (
              <Users className="size-5" />
            ) : (
              <BookOpen className="size-5" />
            )}
          </span>
          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#78907c]">
            {program.sectorName}
          </p>
          <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#1b2c20]">
            {program.projectName}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-[#68756c]">
            {program.description}
          </p>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#edf0e9] pt-4">
            {showFees ? (
              <span className="text-sm font-extrabold text-[#254a33]">
                {formatCurrency(program.fee)}
              </span>
            ) : (
              <span className="text-xs font-semibold text-[#7a887c]">
                Hands-on learning
              </span>
            )}
            <button
              type="button"
              onClick={() => onJoin(program.slug)}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#28583b] transition-colors hover:text-[#668b24]"
            >
              Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

function HomePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <>
      <section className="relative min-h-[570px] overflow-hidden bg-[#172f23] text-white lg:min-h-[650px]">
        <img
          src={heroImage}
          alt="Young agricultural learners working together in a growing space"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10281f]/95 via-[#10281f]/75 to-[#10281f]/20" />
        <div className="relative mx-auto flex min-h-[570px] max-w-[1280px] items-center px-5 py-16 lg:min-h-[650px] lg:px-10">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#d5ef9e] backdrop-blur">
              <span className="size-1.5 rounded-full bg-[#c9ef63]" />
              Building Uganda’s agricultural future
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Building Uganda’s Next Generation of Commercial Agriculture.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
              GenZ AgriRise Cooperative equips youth with modern agricultural infrastructure,
              technical training, and direct market access—backed by transparent,
              milestone-driven capital deployment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink to="/donate" onNavigate={onNavigate}>
                Explore Investment Opportunities <ArrowRight className="size-4" />
              </ActionLink>
              <ActionLink to="/join" onNavigate={onNavigate} secondary>
                Join as a Youth Member <Users className="size-4" />
              </ActionLink>
            </div>
            <a
              href="/#mission"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/#mission');
              }}
              className="mt-12 inline-flex items-center gap-2 text-xs font-bold text-white/65 transition-colors hover:text-white"
            >
              Discover our model <ArrowDownRight className="size-4" />
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 hidden w-[33%] border-l border-t border-white/20 bg-[#193b2b]/75 p-6 backdrop-blur-md lg:block">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#c9ef63]">
            Rooted in community
          </p>
          <p className="mt-2 max-w-sm font-display text-lg font-semibold leading-7">
            Real learning, shared work, and a future built from the ground up.
          </p>
        </div>
      </section>

      <section id="mission" className="scroll-mt-24 bg-[#f3f5ef] px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#758b78]">
              OUR MODEL
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-[#203627] sm:text-5xl">
              Turning Youth Potential into Scalable Agribusiness.
            </h2>
          </div>
          <div className="lg:pb-1">
            <p className="text-lg leading-8 text-[#58675c]">
              East Africa’s agricultural future depends on modernizing production and empowering
              a young workforce. GenZ AgriRise bridges the gap between fragmented smallholder
              farming and institutional-grade agribusiness.
            </p>
            <p className="mt-4 text-base leading-7 text-[#58675c]">
              Operating across six specialized agricultural departments, we provide young
              entrepreneurs with hands-on training, shared industrial infrastructure, and
              guaranteed off-take networks—transforming subsistence farming into profitable,
              youth-owned enterprises.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#dfe6dc] bg-white p-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#758b78]">Vision</p>
                <p className="mt-2 text-sm leading-6 text-[#58675c]">
                  To establish a sustainable, technologically advanced agricultural ecosystem that
                  drives youth employment and strengthens Uganda’s food value chains.
                </p>
              </div>
              <div className="rounded-2xl border border-[#dfe6dc] bg-white p-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#758b78]">Mission</p>
                <p className="mt-2 text-sm leading-6 text-[#58675c]">
                  To equip young people with practical agribusiness skills, modern farming
                  technologies, productive capital, and reliable markets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#758b78]">
                VISION 2030 SECTORS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#203627] sm:text-4xl">
                Six Verticals. One Integrated Ecosystem.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#68756c]">
                Each department operates under an independent 2027–2030 master plan with dedicated
                budgets, measurable production targets, and ring-fenced project funding.
              </p>
            </div>
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#758b78]">2027 — 2030</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              ['01', 'Poultry', 'Flagship', 'Modern production units, automated hatchery and incubation centers, local feed mills, and centralized egg grading and packaging facilities.'],
              ['02', 'Piggery', '', 'Commercial breeding stock, bio-secure housing units, and processed pork value-chain integration.'],
              ['03', 'Food & Cash Crops', '', 'High-yield commercial acreage, post-harvest storage silos, and bulk off-take aggregation.'],
              ['04', 'Aquaculture', '', 'High-density pond and cage systems, fingerling production, and cold-chain distribution.'],
              ['05', 'Horticulture', '', 'Climate-controlled greenhouse farming, drip irrigation, and export-grade produce handling.'],
              ['06', 'Farm Tech & Environment', '', 'Precision agri-tech deployment, renewable farm energy, soil health analytics, and climate-resilient practices.'],
            ].map(([number, title, badge, copy]) => (
              <article key={title} className="group min-h-[250px] rounded-2xl border border-[#dfe6dc] bg-white p-5 shadow-[0_8px_28px_rgba(27,45,33,0.045)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#78904a]">{number}</span>
                  {badge && <span className="rounded-full bg-[#e8f2d7] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#52742f]">{badge}</span>}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#203627]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#68756c]">{copy}</p>
                <button
                  type="button"
                  onClick={() => onNavigate(title === 'Poultry' ? '/#poultry' : '/donate')}
                  className="mt-5 inline-flex min-h-10 items-center gap-2 text-xs font-extrabold text-[#315d3d]"
                >
                  View 2030 roadmap <ArrowRight className="size-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="poultry" className="scroll-mt-24 bg-[#e9f0e2] px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="overflow-hidden rounded-[28px] bg-[#204534] p-3">
            <img src={heroImage} alt="Poultry department agricultural facilities" className="h-[360px] w-full rounded-[20px] object-cover" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#758b78]">
              SECTOR DEEP DIVE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-[#203627] sm:text-5xl">
              End-to-End Poultry Infrastructure.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#58675c]">
              Our Poultry Department is structured to eliminate high feed costs, poor chick
              quality, and fragmented market access for young farmers.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ['Commercial Production Units', 'Standardized, bio-secure poultry farms managed by trained youth cohorts.'],
                ['Hatchery & Incubation Center', 'Centralized breeding producing high-yield, disease-resistant day-old chicks.'],
                ['Feed Production Facility', 'Local grain-to-feed milling to lower input costs across member farms.'],
                ['Egg Collection & Grading', 'Automated sorting, packaging, and cold-chain readiness for institutional buyers.'],
                ['Youth Enterprise Incubation', 'Startup kits and technical mentorship for independent youth units.'],
                ['Market Distribution Network', 'Direct supply contracts connecting producers to major wholesale and retail buyers.'],
              ].map(([title, copy]) => (
                <li key={title} className="rounded-xl border border-[#d7e1d3] bg-white p-4">
                  <p className="text-sm font-bold text-[#203627]">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-[#68756c]">{copy}</p>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink to="/donate" onNavigate={onNavigate}>Fund the Poultry Department <ArrowRight className="size-4" /></ActionLink>
              <ActionLink to="/donate" onNavigate={onNavigate} secondary> Sponsor a Facility </ActionLink>
            </div>
          </div>
        </div>
      </section>

      <section id="governance" className="scroll-mt-24 px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1180px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#758b78]">
            GOVERNANCE & ACCOUNTABILITY
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-[#203627] sm:text-5xl">
            Real-Time Visibility from Pledge to Harvest.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#58675c]">
            Digital infrastructure gives donors, grant committees, and strategic partners complete
            confidence in capital deployment and project delivery.
          </p>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {[
              ['Granular Capital Allocation', 'Support an entire department or ring-fence investment for a specific facility, such as a hatchery or feed mill.'],
              ['Milestone-Verified Reporting', 'Project completion is tracked against verified physical milestones and audited production output—never arbitrary estimates.'],
              ['Separated Financial Ledgers', 'Pledged capital, disbursed funds, and actual project expenditures are tracked independently with full audit trails.'],
              ['Verified Visual Documentation', 'Each project clearly distinguishes Concept Illustrations from on-site construction and operational photography.'],
            ].map(([title, copy]) => (
              <article key={title} className="rounded-2xl border border-[#dfe6dc] bg-[#f7f9f4] p-6">
                <Check className="size-5 text-[#668b24]" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#203627]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#68756c]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3f5ef] px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1180px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#758b78]">GET INVOLVED</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#203627] sm:text-4xl">Three Pathways to Engage</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ['For Investors & Donors', 'Review detailed capital budgets, 2027–2030 rollout schedules, and projected economic impact across all six departments.', 'Access the Investor & Donor Portal', '/donate'],
              ['For Strategic & Government Partners', 'Collaborate on infrastructure development, equipment supply, technical training, and policy alignment.', 'Explore Partnership Frameworks', '/signin'],
              ['For Ugandan Youth', 'Gain practical training, access shared production facilities, and launch a commercial agribusiness within the cooperative.', 'Apply for Youth Membership', '/join'],
            ].map(([title, copy, link, path]) => (
              <article key={title} className="flex min-h-[250px] flex-col rounded-2xl border border-[#dfe6dc] bg-white p-6">
                <h3 className="font-display text-xl font-bold text-[#203627]">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#68756c]">{copy}</p>
                <a href={path} onClick={(event) => { event.preventDefault(); onNavigate(path); }} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#315d3d]">
                  {link} <ArrowRight className="size-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-[#dfe6dc] bg-[#dfe6dc] md:grid-cols-4">
          {[
            ['Active Youth Members', '[Dynamic Count]'],
            ['Departments Operational', '06'],
            ['Capital Deployed', '[Verified Funds / Target]'],
            ['Projects Completed', '[Milestone Count]'],
          ].map(([label, value]) => (
            <div key={label} className="bg-[#204534] px-5 py-7 text-white">
              <p className="font-display text-xl font-extrabold text-[#c9ef63] sm:text-2xl">{value}</p>
              <p className="mt-2 text-xs font-semibold text-white/65">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function DonationPage() {
  const [amount, setAmount] = useState('25000');
  const [allocation, setAllocation] = useState('General support');
  const [showInstructions, setShowInstructions] = useState(false);
  const suggestedAmounts = ['10000', '25000', '50000'];
  const validAmount = Number.isFinite(Number(amount)) && Number(amount) >= 1;
  const paymentConfigured =
    Boolean(MOBILE_MONEY_DETAILS.phoneNumber) &&
    Boolean(MOBILE_MONEY_DETAILS.recipientName);

  return (
    <section className="min-h-[70vh] bg-[#f3f5ef] px-5 py-14 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[1fr_0.85fr]">
        <div className="pt-4">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#758b78]">
            INVESTOR & DONOR PORTAL
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-[-0.04em] text-[#203627] sm:text-6xl">
            Fund Infrastructure. Verify Progress.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#58675c]">
            Review ring-fenced opportunities across the cooperative and pledge capital to a full
            department or standalone facility. Choose a suggested amount or enter your own in
            Uganda shillings.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ['Sector Funding', 'Support a 2027–2030 department master plan'],
              ['Facility Funding', 'Sponsor a hatchery, feed mill, storage silo, or other asset'],
              ['Milestone Reporting', 'Track verified completion and audited production output'],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-2xl border border-[#dfe6dc] bg-white p-4">
                <p className="font-display font-bold text-[#274332]">{title}</p>
                <p className="mt-1 text-xs leading-5 text-[#718074]">{copy}</p>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (validAmount) setShowInstructions(true);
          }}
          className="rounded-[28px] border border-[#dfe6dc] bg-white p-6 shadow-[0_18px_48px_rgba(27,45,33,0.08)] sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-[#e9f2df] text-[#315d3d]">
              <CircleDollarSign className="size-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-[#203627]">
                Make a pledge
              </h2>
              <p className="text-xs text-[#77847a]">One-time contribution · UGX</p>
            </div>
          </div>

          <fieldset className="mt-7">
            <legend className="mb-2 text-xs font-bold text-[#46584a]">
              Choose an amount
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {suggestedAmounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={amount === value}
                  onClick={() => {
                    setAmount(value);
                    setShowInstructions(false);
                  }}
                  className={`rounded-xl border px-2 py-3 text-sm font-bold transition-colors ${
                    amount === value
                      ? 'border-[#315d3d] bg-[#e9f2df] text-[#234630]'
                      : 'border-[#e1e7df] text-[#657268] hover:bg-[#f7f9f5]'
                  }`}
                >
                  {formatCurrency(Number(value))}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="mt-5 block text-xs font-bold text-[#46584a]" htmlFor="donation-amount">
            Or enter another amount
            <div className="mt-2 flex items-center rounded-xl border border-[#d8e1d7] focus-within:ring-2 focus-within:ring-[#8dac53]/30">
              <span className="pl-3 text-sm font-bold text-[#77847a]">UGX</span>
              <input
                id="donation-amount"
                inputMode="numeric"
                type="number"
                min="1"
                step="1"
                value={amount}
                onChange={(event) => {
                  setAmount(event.target.value);
                  setShowInstructions(false);
                }}
                className="min-w-0 flex-1 rounded-xl border-0 bg-transparent px-3 py-3 text-sm font-semibold text-[#203627] outline-none"
              />
            </div>
          </label>

          <label className="mt-5 block text-xs font-bold text-[#46584a]" htmlFor="donation-allocation">
            Where would you like to support?
            <span className="relative mt-2 block">
              <select
                id="donation-allocation"
                value={allocation}
                onChange={(event) => setAllocation(event.target.value)}
                className="w-full appearance-none rounded-xl border border-[#d8e1d7] bg-white px-3 py-3 pr-9 text-sm font-medium text-[#203627]"
              >
                <option>General support</option>
                {ACADEMY_PROGRAMS.map((program) => (
                  <option key={program.slug}>{program.sectorName}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#718074]" />
            </span>
          </label>

          {!paymentConfigured && (
            <p className="mt-5 rounded-xl border border-[#eddfb9] bg-[#fff9e9] px-3.5 py-3 text-xs leading-5 text-[#705a28]">
              Mobile Money recipient details have not been configured yet.
              Donations can be enabled by adding the verified recipient name
              and number to the public site settings.
            </p>
          )}

          <button
            type="submit"
            disabled={!validAmount || !paymentConfigured}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#204534] px-5 text-sm font-bold text-white transition-colors hover:bg-[#2c5a40] disabled:cursor-not-allowed disabled:bg-[#9aa89b]"
          >
            {paymentConfigured ? 'View Mobile Money instructions' : 'Payment setup required'}
            <ArrowRight className="size-4" />
          </button>

          {showInstructions && paymentConfigured && (
            <div className="mt-5 rounded-2xl bg-[#f1f5ec] p-4 text-sm text-[#405246]">
              <p className="font-bold">Send {formatCurrency(Number(amount))} to:</p>
              <p className="mt-1 font-mono">{MOBILE_MONEY_DETAILS.phoneNumber}</p>
              <p className="mt-1">Registered name: {MOBILE_MONEY_DETAILS.recipientName}</p>
              <p className="mt-3 text-xs leading-5">
                Use “AgriRise donation — {allocation}” as the payment note.
                The finance team records confirmed gifts in the organisation ledger.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function AcademyPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <>
      <section className="bg-[#eaf0e5] px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1180px] gap-9 lg:grid-cols-[1fr_0.72fr] lg:items-center">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#758b78]">
              UGANDAN YOUTH MEMBERSHIP
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-[#203627] sm:text-6xl">
              Train in Modern Agriculture.
              <br />
              <span className="text-[#638b32]">Build a Commercial Enterprise.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#58675c]">
              Gain practical training, access shared production facilities, and launch your own
              agribusiness within a structured cooperative network.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/join"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/join');
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#204534] px-5 text-sm font-bold text-white hover:bg-[#2c5a40]"
              >
                Choose your pathway <ArrowRight className="size-4" />
              </a>
              <a
                href="/signin"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/signin');
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#cad7c7] px-5 text-sm font-bold text-[#31553b] hover:bg-white"
              >
                Member sign in
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[26px] bg-[#1a3929] p-3 shadow-[0_22px_55px_rgba(27,45,33,0.16)]">
            <img
              src={heroImage}
              alt="Young people learning together in an agricultural setting"
              className="h-[300px] w-full rounded-[18px] object-cover object-center sm:h-[360px]"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-b-[18px] bg-gradient-to-t from-[#132a1f]/95 to-transparent p-5 pt-14 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d0ee87]">
                Learn by doing
              </p>
              <p className="mt-1 font-display text-lg font-bold">
                Skills that take root in real projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#758b78]">
                Choose your area of interest
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#203627] sm:text-4xl">
                Find your growing ground.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-5 text-[#8a958c]">
              Sample fees are estimates for setup and can be updated in the
              Academy programme settings before launch.
            </p>
          </div>
          <ProgramCards
            showFees
            onJoin={(slug) => onNavigate(`/join?program=${slug}`)}
          />
          <p className="mt-4 text-[11px] leading-5 text-[#879287]">
            The fees shown are illustrative estimates, not confirmed tuition or
            a payment receipt. Mobile Money details must be configured before
            collecting payments.
          </p>
        </div>
      </section>

      <section className="bg-[#f3f5ef] px-5 py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1100px] gap-4 md:grid-cols-3">
          {[
            ['01', 'Create your member account', 'Sign in securely and share your contact details.'],
            ['02', 'Choose a project pathway', 'Select the area where you want to learn and contribute.'],
            ['03', 'Get member access', 'Your dashboard opens after registration; your contribution remains pending until verified.'],
          ].map(([number, title, copy]) => (
            <article key={number} className="rounded-2xl border border-[#dfe6dc] bg-white p-5">
              <p className="font-mono text-xs font-bold text-[#78904a]">{number}</p>
              <h3 className="mt-3 font-display text-lg font-bold text-[#203627]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#68756c]">{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function JoinPage({
  authenticated,
  memberId,
  isAdmin,
  authError,
  enrollmentError,
  enrolling,
  onNavigate,
  onGoogleSignIn,
  onEnroll,
}: Omit<PublicSiteProps, 'page'>) {
  const params = new URLSearchParams(window.location.search);
  const initialSlug = ACADEMY_PROGRAMS.some((program) => program.slug === params.get('program'))
    ? (params.get('program') as SectorSlug)
    : ACADEMY_PROGRAMS[0].slug;
  const [programSlug, setProgramSlug] = useState<SectorSlug>(initialSlug);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const program = ACADEMY_PROGRAMS.find((item) => item.slug === programSlug)!;

  return (
    <section className="min-h-[70vh] bg-[#f3f5ef] px-5 py-12 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-[1050px] gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[26px] bg-[#204534] p-7 text-white sm:p-9">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#c9ef63]">
            Your next step
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
            Join GenZ AgriRise as a youth member.
          </h1>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Start with the area that interests you. Once you register, your
            member dashboard becomes available immediately. Your sample fee
            remains marked unpaid until Mobile Money is verified.
          </p>
          <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-4">
            <p className="text-xs font-bold text-white/60">Selected programme</p>
            <p className="mt-1 font-display font-bold">{program.projectName}</p>
            <p className="mt-2 text-lg font-extrabold text-[#d7f293]">
              {formatCurrency(program.fee)}
            </p>
            <p className="mt-1 text-[10px] font-semibold text-white/50">
              Illustrative estimate · update before launch
            </p>
          </div>
          {!MOBILE_MONEY_DETAILS.phoneNumber && (
            <p className="mt-4 text-xs leading-5 text-[#e2e8dd]/65">
              Mobile Money recipient details are not yet configured. You can
              register now; payment stays pending until the team verifies it.
            </p>
          )}
        </div>

        <div className="rounded-[26px] border border-[#dfe6dc] bg-white p-6 shadow-[0_18px_48px_rgba(27,45,33,0.07)] sm:p-9">
          {memberId || isAdmin ? (
            <div className="py-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#e9f2df] text-[#315d3d]">
                <Check className="size-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#203627]">
                {isAdmin ? 'Your workspace account is ready.' : 'You’re already a member.'}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#68756c]">
                Open your workspace to continue.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/dashboard')}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#204534] px-5 text-sm font-bold text-white"
              >
                Open dashboard <ArrowRight className="size-4" />
              </button>
            </div>
          ) : !authenticated ? (
            <div className="py-4">
              <h2 className="font-display text-2xl font-bold text-[#203627]">
                Sign in to get started
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#68756c]">
                Use your Google account to create a secure member profile, then
                choose your agricultural department pathway.
              </p>
              {authError && (
                <p role="alert" className="mt-4 rounded-xl bg-[#fff0ee] p-3 text-sm text-[#9d3e35]">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={onGoogleSignIn}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#204534] px-5 text-sm font-bold text-white hover:bg-[#2c5a40]"
              >
                Continue with Google <ArrowRight className="size-4" />
              </button>
              <p className="mt-4 text-center text-xs text-[#879287]">
                Already a member?{' '}
                <a
                  href="/signin"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/signin');
                  }}
                  className="font-bold text-[#315d3d] underline underline-offset-2"
                >
                  Sign in
                </a>
              </p>
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void onEnroll({ fullName, phone, location, programSlug });
              }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-[#203627]">
                  Create your member profile
                </h2>
                <p className="mt-1 text-sm leading-6 text-[#68756c]">
                  Your Google account email will be used for your member sign-in.
                </p>
              </div>

              {enrollmentError && (
                <p role="alert" className="rounded-xl bg-[#fff0ee] p-3 text-sm text-[#9d3e35]">
                  {enrollmentError}
                </p>
              )}

              <label className="block text-xs font-bold text-[#46584a]" htmlFor="member-name">
                Full name
                <input
                  id="member-name"
                  autoComplete="name"
                  required
                  minLength={2}
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="mt-2 block w-full rounded-xl border border-[#d8e1d7] px-3.5 py-3 text-sm font-medium text-[#203627] outline-none focus:border-[#6f9845] focus:ring-2 focus:ring-[#8dac53]/20"
                />
              </label>

              <label className="block text-xs font-bold text-[#46584a]" htmlFor="member-phone">
                Mobile Money / contact phone
                <input
                  id="member-phone"
                  autoComplete="tel"
                  required
                  minLength={5}
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="mt-2 block w-full rounded-xl border border-[#d8e1d7] px-3.5 py-3 text-sm font-medium text-[#203627] outline-none focus:border-[#6f9845] focus:ring-2 focus:ring-[#8dac53]/20"
                />
              </label>

              <label className="block text-xs font-bold text-[#46584a]" htmlFor="member-location">
                District / location
                <input
                  id="member-location"
                  autoComplete="address-level2"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  className="mt-2 block w-full rounded-xl border border-[#d8e1d7] px-3.5 py-3 text-sm font-medium text-[#203627] outline-none focus:border-[#6f9845] focus:ring-2 focus:ring-[#8dac53]/20"
                />
              </label>

              <label className="block text-xs font-bold text-[#46584a]" htmlFor="academy-program">
                Choose a project of interest
                <select
                  id="academy-program"
                  value={programSlug}
                  onChange={(event) => setProgramSlug(event.target.value as SectorSlug)}
                  className="mt-2 block w-full rounded-xl border border-[#d8e1d7] bg-white px-3.5 py-3 text-sm font-medium text-[#203627] outline-none focus:border-[#6f9845] focus:ring-2 focus:ring-[#8dac53]/20"
                >
                  {ACADEMY_PROGRAMS.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.sectorName} · {item.projectName} · {formatCurrency(item.fee)}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                disabled={enrolling}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#204534] px-5 text-sm font-bold text-white transition-colors hover:bg-[#2c5a40] disabled:cursor-wait disabled:opacity-60"
              >
                {enrolling ? 'Creating your account…' : 'Join and open my dashboard'}
                {!enrolling && <ArrowRight className="size-4" />}
              </button>
              <p className="text-center text-[11px] leading-5 text-[#879287]">
                Your account opens immediately. The sample fee remains
                outstanding until an administrator verifies your payment.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function SignInPage({
  authenticated,
  memberId,
  isAdmin,
  authError,
  onNavigate,
  onGoogleSignIn,
}: Pick<
  PublicSiteProps,
  | 'authenticated'
  | 'memberId'
  | 'isAdmin'
  | 'authError'
  | 'onNavigate'
  | 'onGoogleSignIn'
>) {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-[#f3f5ef] px-5 py-14">
      <div className="w-full max-w-[480px] rounded-[28px] border border-[#dfe6dc] bg-white p-7 shadow-[0_18px_48px_rgba(27,45,33,0.08)] sm:p-10">
        <span className="grid size-12 place-items-center rounded-2xl bg-[#e9f2df] text-[#315d3d]">
          <Sprout className="size-6" />
        </span>
        {authenticated ? (
          <>
            <h1 className="mt-5 font-display text-3xl font-bold text-[#203627]">
              Welcome back.
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#68756c]">
              {memberId || isAdmin
                ? 'Your account is ready.'
                : 'Finish your youth membership application to set up member access.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate(memberId || isAdmin ? '/dashboard' : '/join')}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#204534] px-5 text-sm font-bold text-white"
            >
              {memberId || isAdmin ? 'Open dashboard' : 'Continue registration'}
              <ArrowRight className="size-4" />
            </button>
          </>
        ) : (
          <>
            <h1 className="mt-5 font-display text-3xl font-bold text-[#203627]">
              Member sign in
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#68756c]">
              Sign in with the Google account linked to your GenZ AgriRise Cooperative membership.
            </p>
            {authError && (
              <p role="alert" className="mt-4 rounded-xl bg-[#fff0ee] p-3 text-sm text-[#9d3e35]">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={onGoogleSignIn}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#204534] px-5 text-sm font-bold text-white hover:bg-[#2c5a40]"
            >
              Sign in with Google <ArrowRight className="size-4" />
            </button>
            <p className="mt-5 text-center text-xs text-[#879287]">
              New to the cooperative?{' '}
              <a
                href="/join"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/join');
                }}
                className="font-bold text-[#315d3d] underline underline-offset-2"
              >
                Create a member account
              </a>
            </p>
          </>
        )}
      </div>
    </section>
  );
}

export function PublicSite(props: PublicSiteProps) {
  const { page, onNavigate } = props;
  let content;
  if (page === 'home') {
    content = <HomePage onNavigate={onNavigate} />;
  } else if (page === 'donate') {
    content = <DonationPage />;
  } else if (page === 'academy') {
    content = <AcademyPage onNavigate={onNavigate} />;
  } else if (page === 'join') {
    content = <JoinPage {...props} />;
  } else {
    content = <SignInPage {...props} />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#203627]">
        <SiteHeader onNavigate={onNavigate} />
        <motion.main
          key={page}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {content}
        </motion.main>
        <SiteFooter onNavigate={onNavigate} />
      </div>
    </MotionConfig>
  );
}
