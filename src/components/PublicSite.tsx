import { useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  CircleDollarSign,
  Leaf,
  Menu,
  Sprout,
  Users,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import heroImage from '../assets/images/agririse_portal_hero_1795477085816.jpg';
import type { SectorSlug } from '../domain/types.ts';
import { ACADEMY_PROGRAMS, MOBILE_MONEY_DETAILS, PROJECT_ANALYSIS } from '../domain/publicPrograms.ts';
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
    email: string;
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
    { label: 'Projects', path: '/#projects' },
    { label: 'Academy', path: '/academy' },
  ];

  const goTo = (path: string) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between gap-5 rounded-full border border-white/10 bg-[#08120b]/80 px-4 py-2.5 text-white shadow-[0_16px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl lg:px-6 glass rounded-glass">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              goTo('/');
            }}
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-[#c9ef63] text-[#08120b]">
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
            className="mt-2 grid gap-1 rounded-3xl border border-white/15 bg-white/5 p-3 text-white shadow-[0_16px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:hidden glass rounded-glass"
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
              className="mt-1 rounded-full bg-[#c9ef63] px-4 py-3 text-center text-sm font-bold text-[#08120b]"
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
    <footer className="bg-[#0b1a12] px-5 py-14 text-white lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/');
            }}
            className="flex items-center gap-2.5 text-white"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-[#c9ef63] text-[#0b1a12]">
              <Sprout className="size-5" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              GenZ AgriRise
            </span>
          </a>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-white/60">
            {[
              ['Constitution & Governance', '/#governance'],
              ['2030 Master Plan', '/donate'],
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
          className="group flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_16px_40px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)] glass rounded-glass"
        >
          <span className="grid size-11 place-items-center rounded-2xl bg-white/10 text-[#c9ef63] backdrop-blur">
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
          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/60">
            {program.sectorName}
          </p>
          <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white">
            {program.projectName}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-white/60">
            {program.description}
          </p>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            {showFees ? (
              <span className="text-sm font-extrabold text-[#c9ef63]">
                {formatCurrency(program.fee)}
              </span>
            ) : (
              <span className="text-xs font-semibold text-white/50">
                Hands-on learning
              </span>
            )}
            <button
              type="button"
              onClick={() => onJoin(program.slug)}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#c9ef63] transition-colors hover:text-[#d8f778]"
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
  const statBand = [
    { label: 'Active Sectors', value: '4', detail: 'Poultry · Agriculture · Piggery · Vertical Farming' },
    { label: 'Youth Trainees', value: '180+', detail: 'Across all academy pathways' },
    { label: 'Daily Egg Output', value: '1,300+', detail: 'From climate-controlled layer houses' },
    { label: 'Vertical Density', value: '40×', detail: 'More yield per sqm vs open field' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[570px] overflow-hidden lg:min-h-[650px]">
        <img
          src={heroImage}
          alt="Young agricultural learners working together in a growing space"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08120b]/95 via-[#08120b]/80 to-[#08120b]/40" />
        <div className="relative mx-auto flex min-h-[570px] max-w-[1280px] items-center px-5 py-16 lg:min-h-[650px] lg:px-10">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#d5ef9e] backdrop-blur">
              <span className="size-1.5 rounded-full bg-[#c9ef63]" />
              Building Uganda’s agricultural future
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Building Uganda's Next Generation of{' '}
              <span className="bg-gradient-to-r from-[#d8f778] via-[#b6e06a] to-[#8fd07c] bg-clip-text text-transparent">
                Commercial Agriculture
              </span>
              .
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
              GenZ AgriRise Cooperative equips youth with modern agricultural infrastructure,
              technical training, and direct market access—backed by transparent,
              milestone-driven capital deployment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink to="/#projects" onNavigate={onNavigate}>
                Explore the Projects <ArrowRight className="size-4" />
              </ActionLink>
              <ActionLink to="/join" onNavigate={onNavigate} secondary>
                Join Academy <Users className="size-4" />
              </ActionLink>
            </div>
          </div>
        </div>
      </section>

      {/* Stat Band */}
      <section className="bg-[#0b1a12] px-5 py-12 lg:px-10 lg:py-16" aria-label="Key metrics">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 lg:grid-cols-4">
          {statBand.map((stat, i) => (
            <article key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5 glass rounded-glass">
              <p className="font-display text-3xl font-extrabold text-[#d8f778] sm:text-4xl lg:text-5xl tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 font-medium text-white">{stat.label}</p>
              <p className="mt-0.5 text-xs text-white/50">{stat.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="scroll-mt-24 px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7e9985]">
                OUR SECTORS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#d8f778] sm:text-4xl">
                Four Sectors. One Integrated Ecosystem.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#7e9985]">
                Each sector operates under a dedicated master plan with measurable production targets
                and ring-fenced project funding.
              </p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {ACADEMY_PROGRAMS.map((program, index) => (
              <article
                key={program.slug}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_16px_40px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)] glass rounded-glass"
              >
                <div className="absolute inset-0 z-0">
                  <video
                    className="absolute inset-0 size-full object-cover"
                    src={program.videoUrl}
                    poster={program.videoPoster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08120b]/95 via-[#08120b]/30 to-transparent" />
                </div>
                <div className="relative z-10 p-5">
                  <span className="grid size-11 place-items-center rounded-2xl bg-white/10 text-[#c9ef63] backdrop-blur">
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
                  <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/60">
                    {program.sectorName}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                    {program.projectName}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-white/60">
                    {program.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-xs font-semibold text-white/50">
                      {program.impactMetrics[0]?.label}: {program.impactMetrics[0]?.value}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/#${program.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#c9ef63] transition-colors hover:text-[#d8f778]"
                    >
                      Full breakdown <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Deep-Dive Analysis Rows — one per sector */}
      {ACADEMY_PROGRAMS.map((program) => {
        const analysis = PROJECT_ANALYSIS[program.slug];
        return (
          <section
            key={program.slug}
            id={program.slug}
            className="scroll-mt-28 px-5 py-20 lg:px-10 lg:py-28"
            style={{
              backgroundColor: program.slug === 'poultry' ? '#0b1a12' :
                              program.slug === 'agriculture' ? '#0c1b12' :
                              program.slug === 'piggery' ? '#0b1a12' : '#0c1b12',
            }}
          >
            <div className="mx-auto max-w-[1280px]">
              {/* Header */}
              <div className="mb-10 text-center">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7e9985]">
                  SECTOR ANALYSIS
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-[#d8f778] sm:text-5xl">
                  {program.projectName}
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-white/60">
                  {analysis.overview}
                </p>
              </div>

              {/* Video / Media */}
              <div className="relative overflow-hidden rounded-[28px] mb-12">
                <video
                  className="w-full h-[400px] sm:h-[500px] object-cover"
                  src={program.videoUrl}
                  poster={program.videoPoster}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08120b]/95 via-[#08120b]/30 to-transparent" />
              </div>

              {/* Specs Grid */}
              <div className="mb-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {analysis.specs.map((spec, i) => (
                  <article key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5 glass rounded-glass">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/50">
                      {spec.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      {spec.value}
                    </p>
                  </article>
                ))}
              </div>

              {/* Capabilities */}
              <div className="mb-12">
                <h3 className="font-display text-xl font-bold text-white mb-6">
                  Operational Capabilities
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {analysis.capabilities.map((cap, i) => (
                    <article
                      key={i}
                      className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 glass rounded-glass"
                    >
                      <Check className="size-5 shrink-0 text-[#c9ef63] mt-0.5" />
                      <p className="text-sm leading-6 text-white/80">{cap}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Advantages */}
              <div className="mb-12">
                <h3 className="font-display text-xl font-bold text-white mb-6">
                  Strategic Advantages
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {analysis.advantages.map((adv, i) => (
                    <article key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 glass rounded-glass">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#c9ef63]">
                        {adv.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-white/70">{adv.detail}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Sector CTAs — only Join Academy, no Support button */}
              <div className="flex flex-wrap gap-3 justify-center">
                <ActionLink to={`/join?program=${program.slug}`} onNavigate={onNavigate} secondary>
                  Join Academy <Users className="size-4" />
                </ActionLink>
              </div>
            </div>
          </section>
        );
      })}

      {/* Why Support Us / Governance */}
      <section id="governance" className="scroll-mt-24 bg-[#0b1a12] px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1180px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7e9985]">
            TRANSPARENT GOVERNANCE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#d8f778] sm:text-4xl">
            Transparent Impact. Verified Progress.
          </h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ['Granular Capital Allocation', 'Support an entire sector or ring-fence funding for a specific facility, such as a hatchery or feed mill.'],
              ['Milestone-Verified Reporting', 'Project completion is tracked against verified physical milestones and audited production output.'],
              ['Separated Financial Ledgers', 'Pledged capital, disbursed funds, and actual project expenditures are tracked independently with full audit trails.'],
              ['Verified Visual Documentation', 'Each project clearly distinguishes concept illustrations from on-site construction and operational photography.'],
            ].map(([title, copy]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6 glass rounded-glass">
                <Check className="size-5 text-[#c9ef63]" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Single End CTA — loop-ring panel */}
      <section className="px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1100px]">
          <div className="loop-ring relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-8 lg:p-14 glass rounded-glass">
            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#c9ef63]">
                SUPPORT THE ECOSYSTEM
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                Fund Infrastructure. Verify Every Milestone.
              </h2>
              <p className="mt-5 text-base leading-7 text-white/70">
                Choose a sector master plan or the general cooperative pool. All pledges are recorded
                in the organisation ledger with milestone-verified reporting.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                <ActionLink to="/donate" onNavigate={onNavigate}>
                  Support GenZ AgriRise <ArrowRight className="size-4" />
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SupportPage({ onNavigate, sectorSlug }: { onNavigate: (path: string) => void; sectorSlug?: string }) {
  const [amount, setAmount] = useState('25000');
  const [allocation, setAllocation] = useState(sectorSlug || 'General support');
  const [showInstructions, setShowInstructions] = useState(false);
  const suggestedAmounts = ['10000', '25000', '50000', '100000'];
  const validAmount = Number.isFinite(Number(amount)) && Number(amount) >= 1;
  const paymentConfigured =
    Boolean(MOBILE_MONEY_DETAILS.phoneNumber) &&
    Boolean(MOBILE_MONEY_DETAILS.recipientName);

  const sectorOptions = ['General support', ...ACADEMY_PROGRAMS.map((p) => p.sectorName)];

  return (
    <section className="min-h-[70vh] bg-[#08120b] px-5 py-14 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[1fr_0.85fr]">
        <div className="pt-4">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7e9985]">
            SUPPORT A PROJECT
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-[-0.04em] text-[#d8f778] sm:text-6xl">
            Fund Infrastructure. Verify Progress.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/60">
            Support ring-fenced opportunities across the cooperative and pledge capital to a full
            sector or standalone facility. Choose a suggested amount or enter your own in
            Uganda shillings.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ['Sector Funding', 'Support a 2027-2030 sector master plan'],
              ['Facility Funding', 'Sponsor a hatchery, feed mill, storage silo, or other asset'],
              ['Milestone Reporting', 'Track verified completion and audited production output'],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4 glass rounded-glass">
                <p className="font-display font-bold text-[#c9ef63]">{title}</p>
                <p className="mt-1 text-xs leading-5 text-white/50">{copy}</p>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (validAmount) setShowInstructions(true);
          }}
          className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_48px_rgba(0,0,0,0.3)] glass rounded-glass sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-white/10 text-[#c9ef63]">
              <CircleDollarSign className="size-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Make a pledge
              </h2>
              <p className="text-xs text-white/50">One-time contribution · UGX</p>
            </div>
          </div>

          <fieldset className="mt-7">
            <legend className="mb-2 text-xs font-bold text-white/50">
              Choose an amount
            </legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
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
                      ? 'border-[#c9ef63] bg-white/10 text-[#d8f778]'
                      : 'border-white/10 text-white/60 hover:bg-white/5'
                  }`}
                >
                  {formatCurrency(Number(value))}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="mt-5 block text-xs font-bold text-white/50" htmlFor="donation-amount">
            Or enter another amount
            <div className="mt-2 flex items-center rounded-xl border border-white/10 focus-within:ring-2 focus-within:ring-[#c9ef63]/30">
              <span className="pl-3 text-sm font-bold text-white/50">UGX</span>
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
                className="min-w-0 flex-1 rounded-xl border-0 bg-transparent px-3 py-3 text-sm font-semibold text-white outline-none"
              />
            </div>
          </label>

          <label className="mt-5 block text-xs font-bold text-white/50" htmlFor="donation-allocation">
            Which sector would you like to support?
            <span className="relative mt-2 block">
              <select
                id="donation-allocation"
                value={allocation}
                onChange={(event) => setAllocation(event.target.value)}
                className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-3 py-3 pr-9 text-sm font-medium text-white outline-none focus:border-[#c9ef63]/50"
              >
                {sectorOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-white/50" />
            </span>
          </label>

          {!paymentConfigured && (
            <p className="mt-5 rounded-xl border border-yellow/30 bg-yellow/10 px-3.5 py-3 text-xs leading-5 text-yellow/70">
              Mobile Money recipient details have not been configured yet.
              Donations can be enabled by adding the verified recipient name
              and number to the public site settings.
            </p>
          )}

          <button
            type="submit"
            disabled={!validAmount || !paymentConfigured}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c9ef63] px-5 text-sm font-bold text-[#08120b] transition-colors hover:bg-[#d8f778] disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/40"
          >
            {paymentConfigured ? 'View Mobile Money instructions' : 'Payment setup required'}
            <ArrowRight className="size-4" />
          </button>

          {showInstructions && paymentConfigured && (
            <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm text-white/70 glass rounded-glass">
              <p className="font-bold">Send {formatCurrency(Number(amount))} to:</p>
              <p className="mt-1 font-mono">{MOBILE_MONEY_DETAILS.phoneNumber}</p>
              <p className="mt-1">Registered name: {MOBILE_MONEY_DETAILS.recipientName}</p>
              <p className="mt-3 text-xs leading-5">
                Use "AgriRise support -- {allocation}" as the payment note.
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
      <section className="bg-[#0b1a12] px-5 py-16 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-center">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7e9985]">
              JOIN THE ACADEMY
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-[#d8f778] sm:text-6xl">
              Train in Modern Agriculture.
              <br />
              <span className="text-[#c9ef63]">Build a Commercial Enterprise.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60">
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
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c9ef63] px-5 text-sm font-bold text-[#08120b] hover:bg-[#d8f778]"
              >
                Choose your pathway <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[28px]">
            <video
              className="w-full h-[300px] sm:h-[400px] object-cover"
              src={ACADEMY_PROGRAMS[0].videoUrl}
              poster={ACADEMY_PROGRAMS[0].videoPoster}
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08120b]/95 via-[#08120b]/30 to-transparent" />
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

      <section className="bg-[#08120b] px-5 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7e9985]">
                Choose your area of interest
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#d8f778] sm:text-4xl">
                Find your growing ground.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-5 text-white/40">
              Sample fees are estimates for setup and can be updated in the
              Academy programme settings before launch.
            </p>
          </div>
          <ProgramCards
            showFees
            onJoin={(slug) => onNavigate('/join?program=' + slug)}
          />
          <p className="mt-4 text-[11px] leading-5 text-white/40">
            The fees shown are illustrative estimates, not confirmed tuition or
            a payment receipt. Mobile Money details must be configured before
            collecting payments.
          </p>
        </div>
      </section>

      <section className="bg-[#0b1a12] px-5 py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1100px] gap-4 md:grid-cols-3">
          {[
            ['01', 'Create your member account', 'Share your contact details and choose your pathway.'],
            ['02', 'Pick a project of interest', 'Select the area where you want to learn and contribute.'],
            ['03', 'Get member access', 'Your dashboard opens after registration; admin reviews your application.'],
          ].map(([number, title, copy]) => (
            <article key={number} className="rounded-2xl border border-white/10 bg-white/5 p-5 glass rounded-glass">
              <p className="font-mono text-xs font-bold text-[#c9ef63]">{number}</p>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
function JoinPage({
  onNavigate,
  onEnroll,
}: Omit<PublicSiteProps, 'page' | 'authenticated' | 'memberId' | 'isAdmin' | 'authError' | 'enrollmentError' | 'enrolling' | 'onGoogleSignIn'>) {
  const params = new URLSearchParams(window.location.search);
  const initialSlug = ACADEMY_PROGRAMS.some((program) => program.slug === params.get('program'))
    ? (params.get('program') as SectorSlug)
    : ACADEMY_PROGRAMS[0].slug;
  const [programSlug, setProgramSlug] = useState<SectorSlug>(initialSlug);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [enrolling, setEnrolling] = useState(false);
  const [enrollmentError, setEnrollmentError] = useState('');
  const [enrollmentSuccess, setEnrollmentSuccess] = useState(false);
  const program = ACADEMY_PROGRAMS.find((item) => item.slug === programSlug)!;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEnrolling(true);
    setEnrollmentError('');
    try {
      const response = await fetch('/api/members/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, location, programSlug }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Enrollment failed');
      }
      setEnrollmentSuccess(true);
      // Navigate to a confirmation page or show success
      setTimeout(() => {
        onNavigate('/join?success=true');
      }, 2000);
    } catch (err) {
      setEnrollmentError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setEnrolling(false);
    }
  };

  if (enrollmentSuccess) {
    return (
      <section className="min-h-[70vh] bg-[#08120b] px-5 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[500px] text-center py-12">
          <div className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-[#c9ef63]/20">
            <Check className="size-10 text-[#c9ef63]" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Application Submitted!
          </h1>
          <p className="mt-4 text-base leading-7 text-white/60">
            Thank you for joining GenZ AgriRise Academy. Our team will review your application
            and get back to you within 48 hours.
          </p>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 glass rounded-glass">
            <p className="text-xs font-bold text-white/50">Your selected pathway</p>
            <p className="mt-1 font-display font-bold text-white">{program.projectName}</p>
            <p className="mt-2 text-lg font-extrabold text-[#c9ef63]">
              {formatCurrency(program.fee)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c9ef63] px-6 text-sm font-bold text-[#08120b] hover:bg-[#d8f778]"
          >
            Return to Home <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[70vh] bg-[#08120b] px-5 py-12 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-[1050px] gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[26px] bg-[#0b1a12] p-7 text-white sm:p-9 glass rounded-glass">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#c9ef63]">
            Your next step
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
            Join GenZ AgriRise Academy as a member.
          </h1>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Start with the area that interests you. Once you register, your
            member dashboard becomes available immediately. Your sample fee
            remains marked unpaid until Mobile Money is verified.
          </p>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 glass rounded-glass">
            <p className="text-xs font-bold text-white/50">Selected programme</p>
            <p className="mt-1 font-display font-bold text-white">{program.projectName}</p>
            <p className="mt-2 text-lg font-extrabold text-[#d7f293]">
              {formatCurrency(program.fee)}
            </p>
            <p className="mt-1 text-[10px] font-semibold text-white/40">
              Illustrative estimate · update before launch
            </p>
          </div>
          {!MOBILE_MONEY_DETAILS.phoneNumber && (
            <p className="mt-4 text-xs leading-5 text-white/40">
              Mobile Money recipient details are not yet configured. You can
              register now; payment stays pending until the team verifies it.
            </p>
          )}
        </div>

        <div className="rounded-[26px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_48px_rgba(0,0,0,0.3)] glass rounded-glass sm:p-9">
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Create your member profile
              </h2>
              <p className="mt-1 text-sm leading-6 text-white/60">
                No Google account required. Just fill in your details below.
              </p>
            </div>

            {enrollmentError && (
              <p role="alert" className="rounded-xl border border-red/30 bg-red/10 p-3 text-sm text-red/70">
                {enrollmentError}
              </p>
            )}

            <label className="block text-xs font-bold text-white/50" htmlFor="member-email">
              Email
              <input
                id="member-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm font-medium text-white outline-none focus:border-[#c9ef63]/50 focus:ring-2 focus:ring-[#c9ef63]/20"
              />
            </label>

            <label className="block text-xs font-bold text-white/50" htmlFor="member-name">
              Full name
              <input
                id="member-name"
                autoComplete="name"
                required
                minLength={2}
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm font-medium text-white outline-none focus:border-[#c9ef63]/50 focus:ring-2 focus:ring-[#c9ef63]/20"
              />
            </label>

            <label className="block text-xs font-bold text-white/50" htmlFor="member-phone">
              Mobile Money / contact phone
              <input
                id="member-phone"
                autoComplete="tel"
                required
                minLength={5}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm font-medium text-white outline-none focus:border-[#c9ef63]/50 focus:ring-2 focus:ring-[#c9ef63]/20"
              />
            </label>

            <label className="block text-xs font-bold text-white/50" htmlFor="member-location">
              District / location
              <input
                id="member-location"
                autoComplete="address-level2"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm font-medium text-white outline-none focus:border-[#c9ef63]/50 focus:ring-2 focus:ring-[#c9ef63]/20"
              />
            </label>

            <label className="block text-xs font-bold text-white/50" htmlFor="academy-program">
              Choose a project of interest
              <select
                id="academy-program"
                value={programSlug}
                onChange={(event) => setProgramSlug(event.target.value as SectorSlug)}
                className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm font-medium text-white outline-none focus:border-[#c9ef63]/50 focus:ring-2 focus:ring-[#c9ef63]/20"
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
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c9ef63] px-5 text-sm font-bold text-[#08120b] transition-colors hover:bg-[#d8f778] disabled:cursor-wait disabled:opacity-60"
            >
              {enrolling ? 'Submitting your application...' : 'Join and get member access'}
              {!enrolling && <ArrowRight className="size-4" />}
            </button>
            <p className="text-center text-[11px] leading-5 text-white/40">
              Your account opens immediately. The sample fee remains
              outstanding until an administrator verifies your payment.
            </p>
          </form>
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
    content = <SupportPage onNavigate={onNavigate} />;
  } else if (page === 'academy') {
    content = <AcademyPage onNavigate={onNavigate} />;
  } else if (page === 'join') {
    content = <JoinPage {...props} />;
  } else {
    content = <SupportPage onNavigate={onNavigate} />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen overflow-x-clip bg-[#08120b] text-white">
        <div aria-hidden className="aurora-field fixed inset-0 -z-10" />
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
