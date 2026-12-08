import { ArrowRight, BadgeCheck, BookOpen, Clock3, Sprout } from 'lucide-react';
import type { MemberDto } from '../domain/types.ts';
import { ACADEMY_PROGRAMS, MOBILE_MONEY_DETAILS } from '../domain/publicPrograms.ts';
import { formatCurrency } from '../lib/format.ts';
import type { ActiveNav } from './Sidebar.tsx';

interface MemberHomeViewProps {
  member: MemberDto;
  onNavigate: (nav: ActiveNav) => void;
}

export function MemberHomeView({ member, onNavigate }: MemberHomeViewProps) {
  const program = ACADEMY_PROGRAMS.find((item) =>
    member.sectorRoles.some((role) => role.sectorSlug === item.slug)
  );
  const paymentMessage =
    member.paymentStatus === 'paid'
      ? 'Contribution verified'
      : member.paymentStatus === 'partially_paid'
        ? 'Balance outstanding'
        : 'Payment pending';

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[26px] bg-[#204534] p-6 text-white sm:p-9">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-[#c9ef63]">
              Gen Z AgriRise Academy · Member portal
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              Welcome, {member.fullName.split(' ')[0]}.
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
              Your next chapter grows through practical learning, shared work,
              and your chosen project pathway.
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/55">
              Member code
            </p>
            <p className="mt-1 font-mono text-sm font-bold">{member.memberCode}</p>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-muted-foreground">Your pathway</p>
            <BookOpen className="size-4 text-[#527a4c]" />
          </div>
          <p className="mt-3 font-display text-lg font-bold text-foreground">
            {program?.sectorName ?? 'Academy member'}
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {program?.projectName ?? 'Your programme selection is being updated.'}
          </p>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-muted-foreground">Academy contribution</p>
            <Clock3 className="size-4 text-[#bd8b35]" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-foreground">
            {formatCurrency(member.contributionRequired)}
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {paymentMessage} · {formatCurrency(member.outstandingBalance)} remaining
          </p>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-muted-foreground">Member status</p>
            <BadgeCheck className="size-4 text-[#527a4c]" />
          </div>
          <p className="mt-3 font-display text-lg font-bold capitalize text-foreground">
            {member.status}
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Member since {member.dateJoined}
          </p>
        </article>
      </div>

      {member.paymentStatus !== 'paid' && (
        <section className="rounded-2xl border border-[#eadcb8] bg-[#fffaf0] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f6e8c8] text-[#846322]">
              <Clock3 className="size-4" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-[#4f4228]">
                Your payment is pending verification
              </h2>
              {MOBILE_MONEY_DETAILS.phoneNumber ? (
                <p className="mt-1 text-sm leading-6 text-[#746341]">
                  Send the contribution to {MOBILE_MONEY_DETAILS.recipientName} at{' '}
                  <span className="font-mono font-bold">
                    {MOBILE_MONEY_DETAILS.phoneNumber}
                  </span>
                  . The team will verify your Mobile Money transaction and update
                  your member record.
                </p>
              ) : (
                <p className="mt-1 text-sm leading-6 text-[#746341]">
                  Mobile Money recipient details have not been configured yet.
                  Your dashboard is available now; your contribution remains
                  outstanding until the team verifies it.
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
              Keep growing
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-foreground">
              Explore your project space
            </h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {ACADEMY_PROGRAMS.map((item) => {
            const assigned = member.sectorRoles.some(
              (role) => role.sectorSlug === item.slug
            );
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() =>
                  onNavigate({
                    view: 'sector',
                    sectorSlug: item.slug,
                  })
                }
                className="group flex min-h-28 items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9f2df] text-[#315d3d]">
                  <Sprout className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-extrabold text-foreground">
                    {item.sectorName}
                  </span>
                  <span className="mt-1 block line-clamp-2 text-[11px] leading-4 text-muted-foreground">
                    {assigned ? 'Your selected pathway' : 'Explore this pathway'}
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
