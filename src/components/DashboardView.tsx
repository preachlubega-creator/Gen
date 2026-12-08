import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  FolderKanban,
  Landmark,
  PieChart,
  Users,
  WalletCards,
} from 'lucide-react';
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DashboardCard } from '@/components/dashboard-card';
import type {
  AuditLogDto,
  MemberDto,
  OrgFinanceSummary,
  ProjectDto,
} from '../domain/types.ts';
import { formatCurrency } from '../lib/format.ts';
import { FundingCompositionBar, SectorFinanceComparisonChart } from './Charts.tsx';
import type { ActiveNav } from './Sidebar.tsx';

interface DashboardViewProps {
  financeSummary: OrgFinanceSummary;
  members: MemberDto[];
  projects: ProjectDto[];
  auditLogs: AuditLogDto[];
  onNavigate: (nav: ActiveNav) => void;
}

export function DashboardView({
  financeSummary,
  members,
  projects,
  auditLogs,
  onNavigate,
}: DashboardViewProps) {
  const [range, setRange] = useState<'Today' | '7 days' | '30 days'>('7 days');
  const [analyticsMode, setAnalyticsMode] = useState<'sectors' | 'funding'>('sectors');

  const activeMembers = members.filter((member) => member.status === 'active').length;
  const activeProjects = projects.filter((project) => project.status === 'active').length;
  const paidCount = members.filter((member) => member.paymentStatus === 'paid').length;
  const partialCount = members.filter((member) => member.paymentStatus === 'partially_paid').length;
  const unpaidCount = members.filter((member) => member.paymentStatus === 'unpaid').length;

  const visibleAuditLogs = useMemo(() => {
    const limit = range === 'Today' ? 3 : range === '7 days' ? 5 : 7;
    return auditLogs.slice(0, limit);
  }, [auditLogs, range]);

  const stats = [
    {
      label: 'Available balance',
      value: formatCurrency(financeSummary.currentAvailableBalance),
      description: `Inflows ${formatCurrency(financeSummary.totalInflows)} · Spend ${formatCurrency(financeSummary.totalActualExpenditure)}`,
      icon: WalletCards,
    },
    {
      label: 'Funds allocated',
      value: formatCurrency(financeSummary.totalFundsAllocated),
      description: `Spend ${formatCurrency(financeSummary.totalActualExpenditure)} · Unallocated ${formatCurrency(financeSummary.unallocatedPool)}`,
      icon: Landmark,
    },
    {
      label: 'External funding & grants',
      value: formatCurrency(financeSummary.externalFunding + financeSummary.donationsAndGrants),
      description: `Revenue generated ${formatCurrency(financeSummary.totalRevenue)}`,
      icon: PieChart,
    },
    {
      label: 'Registered members',
      value: String(members.length),
      description: `${activeMembers} active · Contributions ${formatCurrency(financeSummary.membershipContributions)}`,
      icon: Users,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4 px-1">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Live workspace / overview
          </p>
          <h2 className="mt-1 font-heading text-3xl font-semibold tracking-tight">
            Organisation overview
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border bg-card p-1" aria-label="Dashboard time range">
            {(['Today', '7 days', '30 days'] as const).map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={range === item}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  range === item
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
                onClick={() => setRange(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'finance' })}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Open ledger <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <DashboardCard key={stat.label} className="min-h-36 justify-between">
              <CardHeader className="flex flex-row items-center justify-between gap-3">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold tabular-nums tracking-tight">
                  {stat.value}
                </p>
              </CardContent>
              <CardFooter className="border-t bg-background text-xs text-muted-foreground">
                {stat.description}
              </CardFooter>
            </DashboardCard>
          );
        })}

        <DashboardCard className="gap-0 sm:col-span-2">
          <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 border-b">
            <div className="grid gap-1">
              <CardTitle>Financial overview</CardTitle>
              <CardDescription>
                {analyticsMode === 'sectors'
                  ? 'Budget, spend and revenue by sector.'
                  : 'Where organisation inflows come from.'}
              </CardDescription>
            </div>
            <div className="flex items-center rounded-lg border bg-card p-1">
              <button
                type="button"
                aria-label="Show sector comparisons"
                aria-pressed={analyticsMode === 'sectors'}
                onClick={() => setAnalyticsMode('sectors')}
                className={`grid size-8 place-items-center rounded-md transition-colors ${
                  analyticsMode === 'sectors'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                <BarChart3 className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Show funding composition"
                aria-pressed={analyticsMode === 'funding'}
                onClick={() => setAnalyticsMode('funding')}
                className={`grid size-8 place-items-center rounded-md transition-colors ${
                  analyticsMode === 'funding'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                <PieChart className="size-4" aria-hidden="true" />
              </button>
            </div>
          </CardHeader>
          <CardContent className="min-h-72 pt-5">
            {analyticsMode === 'sectors' ? (
              <div className="grid gap-5">
                <SectorFinanceComparisonChart sectors={financeSummary.sectorBreakdown} />
                <div className="overflow-x-auto border-t pt-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Sector</TableHead>
                        <TableHead className="text-right">Members</TableHead>
                        <TableHead className="text-right">Allocated</TableHead>
                        <TableHead className="text-right">Actual spend</TableHead>
                        <TableHead className="text-right">Remaining</TableHead>
                        <TableHead className="text-right">Revenue</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {financeSummary.sectorBreakdown.map((sector) => (
                        <TableRow key={sector.sectorId}>
                          <TableCell>
                            <button
                              type="button"
                              onClick={() => onNavigate({ view: 'sector', sectorSlug: sector.sectorSlug })}
                              className="font-medium hover:text-primary"
                            >
                              {sector.sectorName}
                            </button>
                          </TableCell>
                          <TableCell className="text-right tabular-nums">{sector.memberCount}</TableCell>
                          <TableCell className="text-right tabular-nums">{formatCurrency(sector.allocated)}</TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatCurrency(sector.actualExpenditure + sector.projectInvestment)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">{formatCurrency(sector.remainingAllocation)}</TableCell>
                          <TableCell className="text-right tabular-nums">{formatCurrency(sector.revenue)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            ) : (
              <FundingCompositionBar summary={financeSummary} />
            )}
          </CardContent>
        </DashboardCard>

        <DashboardCard className="gap-0">
          <CardHeader className="border-b">
            <CardTitle className="text-base">Needs attention</CardTitle>
            <CardDescription>
              Pending transactions and member contributions.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-center gap-4 py-5">
            {financeSummary.pendingApprovalCount > 0 ? (
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-800">
                  <Clock3 className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">Transactions awaiting review</p>
                  <p className="text-xs text-muted-foreground">
                    {financeSummary.pendingApprovalCount} pending approval
                    {financeSummary.pendingApprovalCount === 1 ? '' : 's'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium">All transactions reviewed</p>
                  <p className="text-xs text-muted-foreground">No pending approvals.</p>
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-2 border-t pt-4 text-xs">
              <Badge variant="secondary">{paidCount} paid</Badge>
              <Badge variant="outline">{partialCount} partial</Badge>
              <Badge variant="outline">{unpaidCount} unpaid</Badge>
            </div>
          </CardContent>
          <CardFooter className="border-t">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'finance' })}
              className="inline-flex items-center gap-1 text-xs font-semibold hover:text-primary"
            >
              Open finance ledger <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </CardFooter>
        </DashboardCard>

        <DashboardCard className="gap-0 sm:col-span-2">
          <CardHeader className="border-b">
            <CardTitle className="text-base">Project portfolio</CardTitle>
            <CardDescription>
              {projects.length} projects · {activeProjects} active across sectors.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            {projects.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="ps-6">Project</TableHead>
                    <TableHead>Sector</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="pe-6 text-right">Progress</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projects.slice(0, 5).map((project) => (
                    <TableRow key={project.id}>
                      <TableCell className="max-w-56 ps-6">
                        <button
                          type="button"
                          onClick={() => onNavigate({ view: 'projects' })}
                          className="block max-w-full truncate text-left font-medium hover:text-primary"
                        >
                          {project.name}
                        </button>
                        <p className="text-xs text-muted-foreground">{project.code}</p>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {project.sectorName}
                      </TableCell>
                      <TableCell>
                        <Badge variant={project.status === 'active' ? 'secondary' : 'outline'}>
                          {project.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="pe-6">
                        <div className="flex items-center justify-end gap-2">
                          <div
                            className="h-1.5 w-16 overflow-hidden rounded-full bg-muted"
                            role="progressbar"
                            aria-label={`${project.name} progress`}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={project.latestProgressPct}
                          >
                            <span
                              className="block h-full rounded-full bg-primary"
                              style={{ width: `${project.latestProgressPct}%` }}
                            />
                          </div>
                          <span className="w-9 text-right text-xs tabular-nums">
                            {project.latestProgressPct}%
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="px-6 py-10 text-center text-sm text-muted-foreground">
                No projects are available yet.
              </p>
            )}
          </CardContent>
          <CardFooter className="border-t">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'projects' })}
              className="inline-flex items-center gap-1 text-xs font-semibold hover:text-primary"
            >
              View all projects <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </CardFooter>
        </DashboardCard>

        <DashboardCard className="gap-0">
          <CardHeader className="border-b">
            <CardTitle className="text-base">Recent activity</CardTitle>
            <CardDescription>{range} audit trail</CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            {visibleAuditLogs.length > 0 ? (
              <ul className="flex flex-col divide-y divide-border">
                {visibleAuditLogs.map((log) => (
                  <li className="flex min-h-16 items-center gap-3 px-5 py-3" key={log.id}>
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground"
                    >
                      <Clock3 className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm leading-snug">{log.summary}</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {log.actorEmail}
                        {log.sectorName ? ` · ${log.sectorName}` : ''}
                      </p>
                    </div>
                    <time className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      {new Date(log.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </time>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-6 py-10 text-center text-sm text-muted-foreground">
                No administrative activity recorded yet.
              </p>
            )}
          </CardContent>
          <CardFooter className="border-t">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'governance' })}
              className="inline-flex items-center gap-1 text-xs font-semibold hover:text-primary"
            >
              Open audit log <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </CardFooter>
        </DashboardCard>
      </div>
    </div>
  );
}
