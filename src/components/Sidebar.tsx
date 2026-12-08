import {
  BarChart3,
  Building2,
  ClipboardList,
  FolderKanban,
  Landmark,
  Layers,
  LogOut,
  ShieldCheck,
  Sprout,
  Users,
  X,
} from 'lucide-react';
import type { SectorDto, UserAccessContext } from '../domain/types.ts';
import { formatRoleLabel } from '../lib/format.ts';

export type ActiveNav =
  | { view: 'dashboard' }
  | { view: 'members' }
  | { view: 'finance' }
  | { view: 'projects' }
  | { view: 'reports' }
  | { view: 'governance' }
  | { view: 'sector'; sectorSlug: string };

interface SidebarProps {
  activeNav: ActiveNav;
  onNavigate: (nav: ActiveNav) => void;
  sectors: SectorDto[];
  access: UserAccessContext;
  pendingApprovalsCount: number;
  onSignOut: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeNav,
  onNavigate,
  sectors,
  access,
  pendingApprovalsCount,
  onSignOut,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const isSelected = (nav: ActiveNav) => {
    if (nav.view !== activeNav.view) return false;
    if (nav.view === 'sector' && activeNav.view === 'sector') {
      return nav.sectorSlug === activeNav.sectorSlug;
    }
    return true;
  };

  const navBtnClass = (selected: boolean) =>
    `w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
      selected
        ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-[0_8px_24px_rgba(201,239,99,0.12)]'
        : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
    }`;

  const content = (
    <div className="flex h-full w-[256px] flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex items-center justify-between border-b border-sidebar-border px-5 py-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
              <Sprout className="h-4 w-4 shrink-0" />
            </span>
            <span className="truncate font-display text-sm font-bold tracking-tight">
              Gen Z AgriRise
            </span>
          </div>
          <p className="mt-1 truncate pl-10 text-[11px] font-medium text-sidebar-foreground/55">
            Internal Operations Hub
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="rounded-md p-1.5 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav
        className="flex-1 overflow-y-auto px-3 py-4 space-y-6"
        aria-label="Workspace navigation"
      >
        <div>
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-sidebar-foreground/45">
            Organisation
          </p>
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ view: 'dashboard' });
                  onCloseMobile();
                }}
                className={navBtnClass(isSelected({ view: 'dashboard' }))}
              >
                <span className="flex items-center gap-2.5">
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>Overview</span>
                </span>
              </button>
            </li>
            {access.isGlobalAdmin ||
            access.globalPermissionKeys.includes('members.view') ||
            access.sectorRoles.some((sr) =>
              sr.permissionKeys.includes('members.view')
            ) ? (
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ view: 'members' });
                    onCloseMobile();
                  }}
                  className={navBtnClass(isSelected({ view: 'members' }))}
                >
                  <span className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 shrink-0" />
                    <span>Members</span>
                  </span>
                </button>
              </li>
            ) : null}
            {access.isGlobalAdmin ||
            access.globalPermissionKeys.includes('finance.view') ||
            access.sectorRoles.some((sr) =>
              sr.permissionKeys.includes('finance.view')
            ) ? (
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ view: 'finance' });
                    onCloseMobile();
                  }}
                  className={navBtnClass(isSelected({ view: 'finance' }))}
                >
                  <span className="flex items-center gap-2.5">
                    <Landmark className="h-4 w-4 shrink-0" />
                    <span>Finance Ledger</span>
                  </span>
                  {pendingApprovalsCount > 0 && (
                    <span className="grid min-w-5 place-items-center rounded-full bg-[#f0bd69] px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[#30230f]">
                      {pendingApprovalsCount}
                    </span>
                  )}
                </button>
              </li>
            ) : null}
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ view: 'projects' });
                  onCloseMobile();
                }}
                className={navBtnClass(isSelected({ view: 'projects' }))}
              >
                <span className="flex items-center gap-2.5">
                  <FolderKanban className="h-4 w-4 shrink-0" />
                  <span>Projects</span>
                </span>
              </button>
            </li>
            {access.isGlobalAdmin ||
            access.globalPermissionKeys.includes('reports.export') ||
            access.sectorRoles.some((sr) =>
              sr.permissionKeys.includes('reports.export')
            ) ? (
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ view: 'reports' });
                    onCloseMobile();
                  }}
                  className={navBtnClass(isSelected({ view: 'reports' }))}
                >
                  <span className="flex items-center gap-2.5">
                    <BarChart3 className="h-4 w-4 shrink-0" />
                    <span>Reports</span>
                  </span>
                </button>
              </li>
            ) : null}
          </ul>
        </div>

        <div>
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-sidebar-foreground/45">
            Sectors
          </p>
          <ul className="space-y-1">
            {sectors.map((sector) => (
              <li key={sector.id}>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ view: 'sector', sectorSlug: sector.slug });
                    onCloseMobile();
                  }}
                  className={navBtnClass(
                    isSelected({ view: 'sector', sectorSlug: sector.slug })
                  )}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Layers className="h-4 w-4 shrink-0 text-sidebar-foreground/55" />
                    <span className="truncate">{sector.name}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-sidebar-foreground/45">
            Governance
          </p>
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ view: 'governance' });
                  onCloseMobile();
                }}
                className={navBtnClass(isSelected({ view: 'governance' }))}
              >
                <span className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>RBAC & Audit</span>
                </span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <div className="border-t border-sidebar-border px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-sidebar-foreground">
              {access.displayName}
            </p>
            <p className="truncate text-xs text-sidebar-foreground/55">
              {formatRoleLabel(access.globalRoleSlug)}
            </p>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            aria-label="Sign out"
            title="Sign out"
            className="shrink-0 rounded-lg p-2 text-sidebar-foreground/55 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0">
        {content}
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
