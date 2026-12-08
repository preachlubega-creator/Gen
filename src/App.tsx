import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { Menu, RefreshCw, Sprout } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { auth, googleAuthProvider } from './lib/firebase.ts';
import { apiFetch } from './lib/api.ts';
import type {
  AuditLogDto,
  FinancialTransactionDto,
  MemberDto,
  OrgFinanceSummary,
  PermissionDto,
  ProjectDto,
  RoleDto,
  SectorDto,
  SectorSlug,
  TransactionType,
  UserAccessContext,
} from './domain/types.ts';
import { Sidebar, type ActiveNav } from './components/Sidebar.tsx';
import { DashboardView } from './components/DashboardView.tsx';
import { MembersView } from './components/MembersView.tsx';
import { MemberHomeView } from './components/MemberHomeView.tsx';
import { FinanceView } from './components/FinanceView.tsx';
import { PublicSite, type PublicPage } from './components/PublicSite.tsx';
import {
  SectorWorkspaceView,
  type AgRecord,
  type PiggeryRecord,
  type PoultryRecord,
  type VfRecord,
} from './components/SectorWorkspaceView.tsx';
import { ProjectsView } from './components/ProjectsView.tsx';
import { ReportsView } from './components/ReportsView.tsx';
import { GovernanceView } from './components/GovernanceView.tsx';

function getPublicPage(pathname: string): PublicPage {
  if (pathname === '/donate') return 'donate';
  if (pathname === '/academy') return 'academy';
  if (pathname === '/join') return 'join';
  if (pathname === '/signin') return 'signin';
  return 'home';
}

export default function App() {
  const previewMode = import.meta.env.DEV;
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [access, setAccess] = useState<UserAccessContext | null>(null);
  const [sectors, setSectors] = useState<SectorDto[]>([]);
  const [roles, setRoles] = useState<RoleDto[]>([]);
  const [permissions, setPermissions] = useState<PermissionDto[]>([]);
  const [members, setMembers] = useState<MemberDto[]>([]);
  const [selfMember, setSelfMember] = useState<MemberDto | null>(null);
  const [financeSummary, setFinanceSummary] = useState<OrgFinanceSummary | null>(null);
  const [transactions, setTransactions] = useState<FinancialTransactionDto[]>([]);
  const [projects, setProjects] = useState<ProjectDto[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogDto[]>([]);
  const [agRecords, setAgRecords] = useState<AgRecord[]>([]);
  const [piggeryRecords, setPiggeryRecords] = useState<PiggeryRecord[]>([]);
  const [poultryRecords, setPoultryRecords] = useState<PoultryRecord[]>([]);
  const [vfRecords, setVfRecords] = useState<VfRecord[]>([]);

  const [activeNav, setActiveNav] = useState<ActiveNav>({ view: 'dashboard' });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [workspaceLoaded, setWorkspaceLoaded] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [enrolling, setEnrolling] = useState(false);
  const [enrollmentError, setEnrollmentError] = useState<string | null>(null);

  const navigate = useCallback((path: string) => {
    const target = new URL(path, window.location.origin);
    window.history.pushState({}, '', target);
    setPathname(target.pathname);
    window.setTimeout(() => {
      if (target.hash) {
        document.getElementById(target.hash.slice(1))?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 0);
  }, []);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (previewMode) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user) {
        setAccess(null);
      }
    });
    return () => unsub();
  }, [previewMode]);

  const getToken = useCallback(async () => {
    if (previewMode) return 'demo-preview';
    if (!auth.currentUser) return null;
    return await auth.currentUser.getIdToken();
  }, [previewMode]);

  const loadWorkspaceData = useCallback(async () => {
    if (!previewMode && !auth.currentUser) return;
    setLoadingData(true);
    setDataError(null);
    if (previewMode) {
      setAccess({
        userId: 1,
        uid: 'demo-preview',
        email: 'preachlubega@gmail.com',
        displayName: 'Preview Administrator',
        globalRoleSlug: 'founder',
        isGlobalAdmin: true,
        memberId: null,
        globalPermissionKeys: [
          'dashboard.view',
          'members.view',
          'members.write',
          'members.payments',
          'finance.view',
          'finance.record',
          'finance.approve',
          'projects.view',
          'projects.manage',
          'operations.view',
          'operations.write',
          'reports.export',
          'rbac.manage',
          'audit.view',
        ],
        sectorRoles: [],
      });
      setSectors([
        { id: 1, slug: 'agriculture', name: 'Agriculture', description: 'Open-field youth demonstration plots and staple crops.', focusArea: 'Crops, soil inputs, drip irrigation and harvests', isActive: true },
        { id: 2, slug: 'piggery', name: 'Piggery', description: 'Youth-operated commercial swine breeding and fattening pens.', focusArea: 'Livestock batches, breeding, feed and herd sales', isActive: true },
        { id: 3, slug: 'poultry', name: 'Poultry', description: 'Deep-litter layer and broiler units.', focusArea: 'Flock health, egg collection and feed conversion', isActive: true },
        { id: 4, slug: 'vertical_farming', name: 'Vertical Farming', description: 'Hydroponic towers and NFT growing channels.', focusArea: 'Growing systems, pH and EC calibration', isActive: true },
      ]);
      setRoles([]);
      setPermissions([]);
      setMembers([
        { id: 1, userId: null, memberCode: 'GZA-001', fullName: 'Amara Okafor', email: 'amara.okafor@genzagririse.org', phone: '', location: 'Central Hub - Wakiso', dateJoined: '2025-02-14', status: 'active', contributionRequired: 300, amountPaid: 300, outstandingBalance: 0, paymentStatus: 'paid', notes: '', sectorRoles: [] },
        { id: 2, userId: null, memberCode: 'GZA-002', fullName: 'Brian Mugisha', email: 'brian.mugisha@genzagririse.org', phone: '', location: 'Mukono Farmstead', dateJoined: '2025-03-02', status: 'active', contributionRequired: 300, amountPaid: 300, outstandingBalance: 0, paymentStatus: 'paid', notes: '', sectorRoles: [] },
        { id: 3, userId: null, memberCode: 'GZA-003', fullName: 'Chloe Namukasa', email: 'chloe.namukasa@genzagririse.org', phone: '', location: 'Kampala Urban Lab', dateJoined: '2025-03-19', status: 'active', contributionRequired: 300, amountPaid: 150, outstandingBalance: 150, paymentStatus: 'partially_paid', notes: '', sectorRoles: [] },
        { id: 4, userId: null, memberCode: 'GZA-004', fullName: 'Daniel Ssemakula', email: 'daniel.ssemakula@genzagririse.org', phone: '', location: 'Mukono Farmstead', dateJoined: '2025-04-08', status: 'active', contributionRequired: 250, amountPaid: 250, outstandingBalance: 0, paymentStatus: 'paid', notes: '', sectorRoles: [] },
        { id: 5, userId: null, memberCode: 'GZA-005', fullName: 'Esther Nabirye', email: 'esther.nabirye@genzagririse.org', phone: '', location: 'Wakiso North Plots', dateJoined: '2025-05-11', status: 'active', contributionRequired: 250, amountPaid: 250, outstandingBalance: 0, paymentStatus: 'paid', notes: '', sectorRoles: [] },
        { id: 6, userId: null, memberCode: 'GZA-006', fullName: 'Felix Kiggundu', email: 'felix.kiggundu@genzagririse.org', phone: '', location: 'Kampala Urban Lab', dateJoined: '2025-06-22', status: 'active', contributionRequired: 250, amountPaid: 100, outstandingBalance: 150, paymentStatus: 'partially_paid', notes: '', sectorRoles: [] },
        { id: 7, userId: null, memberCode: 'GZA-007', fullName: 'Grace Atwine', email: 'grace.atwine@genzagririse.org', phone: '', location: 'Mukono Farmstead', dateJoined: '2025-08-05', status: 'active', contributionRequired: 200, amountPaid: 0, outstandingBalance: 200, paymentStatus: 'unpaid', notes: '', sectorRoles: [] },
      ]);
      setSelfMember(null);
      setProjects([
        { id: 1, sectorId: 1, sectorName: 'Agriculture', sectorSlug: 'agriculture', managerMemberId: 1, managerName: 'Amara Okafor', code: 'PRJ-AG-01', name: 'Solar Drip Horticulture Expansion', description: '', budget: 8500, investmentReceived: 0, expenditure: 0, revenue: 0, status: 'active', startDate: '2026-07-10', targetEndDate: '2026-12-20', latestProgressPct: 72, progressLogs: [] },
        { id: 2, sectorId: 2, sectorName: 'Piggery', sectorSlug: 'piggery', managerMemberId: 2, managerName: 'Brian Mugisha', code: 'PRJ-PG-01', name: 'Farrowing Wing & Biogas Digester', description: '', budget: 11200, investmentReceived: 0, expenditure: 0, revenue: 0, status: 'active', startDate: '2026-08-01', targetEndDate: '2027-01-30', latestProgressPct: 55, progressLogs: [] },
        { id: 3, sectorId: 3, sectorName: 'Poultry', sectorSlug: 'poultry', managerMemberId: 4, managerName: 'Daniel Ssemakula', code: 'PRJ-PL-01', name: 'Layer House B - 1,500 Birds', description: '', budget: 9400, investmentReceived: 0, expenditure: 0, revenue: 0, status: 'active', startDate: '2026-06-15', targetEndDate: '2026-12-15', latestProgressPct: 88, progressLogs: [] },
        { id: 4, sectorId: 4, sectorName: 'Vertical Farming', sectorSlug: 'vertical_farming', managerMemberId: 3, managerName: 'Chloe Namukasa', code: 'PRJ-VF-01', name: 'NFT Leafy Greens Urban Pod', description: '', budget: 7600, investmentReceived: 0, expenditure: 0, revenue: 0, status: 'active', startDate: '2026-09-01', targetEndDate: '2027-02-15', latestProgressPct: 64, progressLogs: [] },
      ]);
      setTransactions([]);
      setAuditLogs([
        { id: 1, actorEmail: 'system@genzagririse.org', actorRole: 'founder', action: 'ORG_BOOTSTRAP', entityType: 'organisation', entityId: 'genz-agririse', summary: 'Initialised 4 sectors, 5 RBAC roles, 14 permission keys, and baseline ledger records.', metadataJson: '{}', sectorId: null, sectorName: null, createdAt: '2026-11-24T03:42:43.325Z' },
      ]);
      setFinanceSummary({
        membershipContributions: 1350,
        externalFunding: 0,
        donationsAndGrants: 0,
        totalInflows: 1350,
        totalFundsAllocated: 36700,
        unallocatedPool: 0,
        totalOperationalExpenditure: 0,
        totalProjectInvestment: 0,
        totalActualExpenditure: 0,
        totalRevenue: 0,
        currentAvailableBalance: 1350,
        pendingApprovalCount: 0,
        sectorBreakdown: [
          { sectorId: 1, sectorSlug: 'agriculture', sectorName: 'Agriculture', memberCount: 2, allocated: 8500, actualExpenditure: 0, projectInvestment: 0, revenue: 0, remainingAllocation: 8500, netPosition: 0, pendingCount: 0 },
          { sectorId: 2, sectorSlug: 'piggery', sectorName: 'Piggery', memberCount: 2, allocated: 11200, actualExpenditure: 0, projectInvestment: 0, revenue: 0, remainingAllocation: 11200, netPosition: 0, pendingCount: 0 },
          { sectorId: 3, sectorSlug: 'poultry', sectorName: 'Poultry', memberCount: 2, allocated: 9400, actualExpenditure: 0, projectInvestment: 0, revenue: 0, remainingAllocation: 9400, netPosition: 0, pendingCount: 0 },
          { sectorId: 4, sectorSlug: 'vertical_farming', sectorName: 'Vertical Farming', memberCount: 2, allocated: 7600, actualExpenditure: 0, projectInvestment: 0, revenue: 0, remainingAllocation: 7600, netPosition: 0, pendingCount: 0 },
        ],
      });
      setWorkspaceLoaded(true);
      setLoadingData(false);
      return;
    }
    try {
      const meRes = await apiFetch<{ access: UserAccessContext }>(
        '/api/accounts/me',
        getToken
      );
      setAccess(meRes.access);
      if (!meRes.access.isGlobalAdmin && !meRes.access.memberId) {
        setSelfMember(null);
        setWorkspaceLoaded(true);
        return;
      }

      const [
        secRes,
        rbacRes,
        memRes,
        selfMemberRes,
        finSumRes,
        finTxRes,
        projRes,
        agRes,
        pigRes,
        plRes,
        vfRes,
      ] = await Promise.all([
        apiFetch<{ sectors: SectorDto[] }>('/api/sectors', getToken),
        apiFetch<{ roles: RoleDto[]; permissions: PermissionDto[] }>(
          '/api/rbac',
          getToken
        ),
        apiFetch<{ members: MemberDto[] }>('/api/members', getToken).catch(
          () => ({ members: [] })
        ),
        apiFetch<{ member: MemberDto | null }>('/api/members/me', getToken),
        apiFetch<{ summary: OrgFinanceSummary }>(
          '/api/finance/summary',
          getToken
        ).catch(() => ({ summary: null })),
        apiFetch<{ transactions: FinancialTransactionDto[] }>(
          '/api/finance/transactions',
          getToken
        ).catch(() => ({ transactions: [] })),
        apiFetch<{ projects: ProjectDto[] }>('/api/projects', getToken).catch(
          () => ({ projects: [] })
        ),
        apiFetch<{ records: AgRecord[] }>(
          '/api/operations/agriculture',
          getToken
        ).catch(() => ({ records: [] })),
        apiFetch<{ records: PiggeryRecord[] }>(
          '/api/operations/piggery',
          getToken
        ).catch(() => ({ records: [] })),
        apiFetch<{ records: PoultryRecord[] }>(
          '/api/operations/poultry',
          getToken
        ).catch(() => ({ records: [] })),
        apiFetch<{ records: VfRecord[] }>(
          '/api/operations/vertical-farming',
          getToken
        ).catch(() => ({ records: [] })),
      ]);

      setSectors(secRes.sectors);
      setRoles(rbacRes.roles);
      setPermissions(rbacRes.permissions);
      setMembers(memRes.members);
      setSelfMember(selfMemberRes.member);
      if (finSumRes.summary) setFinanceSummary(finSumRes.summary);
      setTransactions(finTxRes.transactions);
      setProjects(projRes.projects);
      setAgRecords(agRes.records);
      setPiggeryRecords(pigRes.records);
      setPoultryRecords(plRes.records);
      setVfRecords(vfRes.records);

      // Load audit logs if authorized
      try {
        const auditRes = await apiFetch<{ logs: AuditLogDto[] }>(
          '/api/audit?limit=80',
          getToken
        );
        setAuditLogs(auditRes.logs);
      } catch {
        setAuditLogs([]);
      }
      setWorkspaceLoaded(true);
    } catch (err: unknown) {
      setDataError(
        err instanceof Error ? err.message : 'Failed to load workspace data.'
      );
    } finally {
      setLoadingData(false);
    }
  }, [getToken, previewMode]);

  useEffect(() => {
    if (previewMode || firebaseUser) {
      loadWorkspaceData();
    }
  }, [firebaseUser, loadWorkspaceData, previewMode]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (err: unknown) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'code' in err &&
        err.code === 'auth/unauthorized-domain'
      ) {
        const hostname =
          typeof window !== 'undefined' ? window.location.hostname : 'this domain';
        setAuthError(
          `Google sign-in is blocked because "${hostname}" is not an authorized Firebase domain. Ask a Firebase project owner to add this hostname in Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else {
        setAuthError(
          err instanceof Error
            ? err.message
            : 'Unable to complete Google Sign-In.'
        );
      }
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    navigate('/');
  };

  const handleAcademyEnroll = async (input: {
    fullName: string;
    phone: string;
    location: string;
    programSlug: SectorSlug;
  }) => {
    setEnrollmentError(null);
    if (previewMode) {
      setEnrollmentError(
        'Member registration is disabled in the administrator preview. Use a configured Firebase account to create a member.'
      );
      return;
    }

    setEnrolling(true);
    try {
      const result = await apiFetch<{ member: MemberDto }>('/api/members/join', getToken, {
        method: 'POST',
        body: JSON.stringify(input),
      });
      setSelfMember(result.member);
      navigate('/dashboard');
      await loadWorkspaceData();
    } catch (error: unknown) {
      setEnrollmentError(
        error instanceof Error ? error.message : 'Unable to create your member account.'
      );
    } finally {
      setEnrolling(false);
    }
  };

  const publicSite = (page: PublicPage) => (
    <PublicSite
      page={page}
      authenticated={Boolean(firebaseUser)}
      memberId={access?.memberId ?? null}
      isAdmin={access?.isGlobalAdmin ?? false}
      authError={authError}
      enrollmentError={enrollmentError}
      enrolling={enrolling}
      onNavigate={navigate}
      onGoogleSignIn={handleGoogleSignIn}
      onEnroll={handleAcademyEnroll}
    />
  );

  if (pathname !== '/dashboard') {
    return publicSite(getPublicPage(pathname));
  }

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-600">
        Loading workspace...
      </div>
    );
  }

  if (!previewMode && !firebaseUser) {
    return publicSite('signin');
  }

  if (
    !previewMode &&
    firebaseUser &&
    workspaceLoaded &&
    access &&
    !access.memberId &&
    !access.isGlobalAdmin
  ) {
    return publicSite('join');
  }

  const currentTitle = (() => {
    if (activeNav.view === 'dashboard') return 'Organisation Overview';
    if (activeNav.view === 'members') return 'Member Management';
    if (activeNav.view === 'finance') return 'Central Financial Ledger';
    if (activeNav.view === 'projects') return 'Sector Projects';
    if (activeNav.view === 'reports') return 'Reports & Exports';
    if (activeNav.view === 'governance') return 'Roles, Permissions & Audit';
    if (activeNav.view === 'sector') {
      const sec = sectors.find((s) => s.slug === activeNav.sectorSlug);
      return sec ? `${sec.name} Sector` : 'Sector Workspace';
    }
    return 'Gen Z AgriRise';
  })();

  const activeSector =
    activeNav.view === 'sector'
      ? sectors.find((s) => s.slug === activeNav.sectorSlug) ?? null
      : null;

  const activeViewKey =
    activeNav.view === 'sector'
      ? `${activeNav.view}:${activeNav.sectorSlug}`
      : activeNav.view;

  return (
    <MotionConfig reducedMotion="user">
    <div className="app-shell flex min-h-screen bg-background text-foreground">
      {access && (
        <Sidebar
          activeNav={activeNav}
          onNavigate={setActiveNav}
          sectors={sectors}
          access={access}
          pendingApprovalsCount={financeSummary?.pendingApprovalCount ?? 0}
          onSignOut={handleSignOut}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="app-topbar sticky top-0 z-30 px-4 lg:px-7 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 hidden sm:inline whitespace-nowrap">
                Gen Z AgriRise
              </span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <h1 className="truncate font-display text-base font-bold text-foreground">
                {currentTitle}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex h-9 items-center gap-2 rounded-xl border border-border bg-card/80 px-3 text-[11px] font-bold text-muted-foreground">
              <span className="size-2 rounded-full bg-[var(--lime-strong)] shadow-[0_0_0_3px_rgba(169,207,67,0.14)]" />
              Workspace live
            </div>
            <button
              type="button"
              onClick={loadWorkspaceData}
              disabled={loadingData}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-card px-3 text-xs font-bold text-muted-foreground hover:text-foreground"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        <main className="app-main mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-5 lg:p-8">
          {dataError && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
              {dataError}
            </div>
          )}

          <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeViewKey}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
          {!access || !workspaceLoaded ? (
            <div className="bg-white border border-slate-200 rounded-lg p-8 space-y-4">
              <div className="h-5 bg-slate-100 rounded w-1/4" />
              <div className="grid grid-cols-4 gap-4">
                <div className="h-24 bg-slate-100 rounded" />
                <div className="h-24 bg-slate-100 rounded" />
                <div className="h-24 bg-slate-100 rounded" />
                <div className="h-24 bg-slate-100 rounded" />
              </div>
            </div>
          ) : activeNav.view === 'dashboard' ? (
            !access.isGlobalAdmin && selfMember ? (
              <MemberHomeView
                member={selfMember}
                onNavigate={setActiveNav}
              />
            ) : financeSummary ? (
              <DashboardView
                financeSummary={financeSummary}
                members={members}
                projects={projects}
                auditLogs={auditLogs}
                onNavigate={setActiveNav}
              />
            ) : (
              <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
                <h2 className="text-base font-semibold text-slate-900">
                  Welcome to Gen Z AgriRise
                </h2>
                <p className="text-sm text-slate-600">
                  Select an assigned sector or Projects from the workspace sidebar to view operational records and milestones.
                </p>
              </div>
            )
          ) : activeNav.view === 'members' ? (
            <MembersView
              members={members}
              sectors={sectors}
              roles={roles}
              access={access}
              onCreateMember={async (payload) => {
                await apiFetch('/api/members', getToken, {
                  method: 'POST',
                  body: JSON.stringify(payload),
                });
                await loadWorkspaceData();
              }}
              onUpdateMember={async (memberId, payload) => {
                await apiFetch(`/api/members/${memberId}`, getToken, {
                  method: 'PATCH',
                  body: JSON.stringify(payload),
                });
                await loadWorkspaceData();
              }}
              onRecordPayment={async (memberId, payload) => {
                await apiFetch(`/api/members/${memberId}/payments`, getToken, {
                  method: 'POST',
                  body: JSON.stringify(payload),
                });
                await loadWorkspaceData();
              }}
            />
          ) : activeNav.view === 'finance' ? (
            financeSummary ? (
              <FinanceView
                summary={financeSummary}
                transactions={transactions}
                sectors={sectors}
                projects={projects}
                access={access}
                onCreateTransaction={async (payload: {
                  reference: string;
                  txType: TransactionType;
                  amount: number;
                  txDate: string;
                  description: string;
                  sectorId: number | null;
                  projectId: number | null;
                  counterparty: string;
                  approveImmediately: boolean;
                }) => {
                  await apiFetch('/api/finance/transactions', getToken, {
                    method: 'POST',
                    body: JSON.stringify(payload),
                  });
                  await loadWorkspaceData();
                }}
                onDecideTransaction={async (id, decision, rejectionReason) => {
                  await apiFetch(`/api/finance/transactions/${id}/approve`, getToken, {
                    method: 'POST',
                    body: JSON.stringify({ decision, rejectionReason }),
                  });
                  await loadWorkspaceData();
                }}
                onReverseTransaction={async (id, reason) => {
                  await apiFetch(`/api/finance/transactions/${id}/reverse`, getToken, {
                    method: 'POST',
                    body: JSON.stringify({ reason }),
                  });
                  await loadWorkspaceData();
                }}
              />
            ) : (
              <div className="bg-white border border-slate-200 rounded-lg p-6 text-sm text-slate-600">
                Financial ledger access requires the finance.view permission.
              </div>
            )
          ) : activeNav.view === 'sector' && activeSector ? (
            <SectorWorkspaceView
              sector={activeSector}
              finance={financeSummary?.sectorBreakdown.find(
                (b) => b.sectorId === activeSector.id
              )}
              members={members}
              projects={projects}
              agRecords={agRecords}
              piggeryRecords={piggeryRecords}
              poultryRecords={poultryRecords}
              vfRecords={vfRecords}
              access={access}
              onLogOperation={async (sectorSlug, payload) => {
                const endpoint =
                  sectorSlug === 'agriculture'
                    ? '/api/operations/agriculture'
                    : sectorSlug === 'piggery'
                    ? '/api/operations/piggery'
                    : sectorSlug === 'poultry'
                    ? '/api/operations/poultry'
                    : '/api/operations/vertical-farming';
                await apiFetch(endpoint, getToken, {
                  method: 'POST',
                  body: JSON.stringify(payload),
                });
                await loadWorkspaceData();
              }}
            />
          ) : activeNav.view === 'projects' ? (
            <ProjectsView
              projects={projects}
              sectors={sectors}
              members={members}
              access={access}
              onCreateProject={async (payload) => {
                await apiFetch('/api/projects', getToken, {
                  method: 'POST',
                  body: JSON.stringify(payload),
                });
                await loadWorkspaceData();
              }}
              onLogProgress={async (projectId, payload) => {
                await apiFetch(`/api/projects/${projectId}/progress`, getToken, {
                  method: 'POST',
                  body: JSON.stringify(payload),
                });
                await loadWorkspaceData();
              }}
            />
          ) : activeNav.view === 'reports' ? (
            <ReportsView getToken={getToken} />
          ) : (
            <GovernanceView
              roles={roles}
              permissions={permissions}
              auditLogs={auditLogs}
              sectors={sectors}
              access={access}
              onUpdateRolePermissions={async (roleId, permissionKeys) => {
                await apiFetch(`/api/rbac/roles/${roleId}/permissions`, getToken, {
                  method: 'PUT',
                  body: JSON.stringify({ permissionKeys }),
                });
                await loadWorkspaceData();
              }}
              onCreateSector={async (payload) => {
                await apiFetch('/api/sectors', getToken, {
                  method: 'POST',
                  body: JSON.stringify(payload),
                });
                await loadWorkspaceData();
              }}
            />
          )}
          </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
    </MotionConfig>
  );
}
