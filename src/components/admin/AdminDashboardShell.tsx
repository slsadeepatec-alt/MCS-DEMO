'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Database,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  FolderKanban,
  Globe,
  History,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Leaf,
  Lock,
  LogOut,
  MapPin,
  Menu,
  Package,
  Plus,
  RotateCcw,
  Settings,
  ShieldAlert,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { McsGroupLogo } from '@/components/ui/BrandMark';
import { AdminMediaBrowser } from '@/components/admin/AdminMediaPicker';
import { AdminSiteCmsEditor } from '@/components/admin/AdminSiteCmsEditor';
import { PreviewVitaCatalogEditor } from '@/components/admin/PreviewVitaCatalogEditor';
import { PreviewGrowthPanel } from '@/components/admin/PreviewGrowthPanel';
import { PreviewAuditLogsPanel } from '@/components/admin/PreviewAuditLogsPanel';
import { PreviewDataToolsPanel } from '@/components/admin/PreviewDataToolsPanel';
import { PreviewAdminUsersPanel } from '@/components/admin/PreviewAdminUsersPanel';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';
import { Button } from '@/components/ui/Button';
import { FormInput, SelectInput, TextareaField } from '@/components/ui/FormFields';
import { Modal } from '@/components/ui/Modal';
import { Pagination, SearchField } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/States';
import { TableSkeleton } from '@/components/ui/Skeletons';
import { useToast } from '@/components/ui/ToastProvider';
import { dataProvider } from '@/services/data-provider';
import {
  AdminUser,
  ContactEnquiry,
  DashboardStatistics,
  Destination,
  EngineeringProject,
  EngineeringService,
  EnquiryStatus,
  ProductEnquiry,
  TravelEnquiry,
  TravelPackage,
  VitaNatureCategory,
  VitaNatureProduct,
} from '@/types';
import { SITE_CONFIG } from '@/data/site-config';

type AdminTab =
  | 'overview'
  | 'growth'
  | 'enquiries'
  | 'content'
  | 'media'
  | 'services'
  | 'projects'
  | 'destinations'
  | 'packages'
  | 'vitanature'
  | 'settings'
  | 'audit'
  | 'data'
  | 'users';

const NAV_ITEMS: Array<{
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'growth', label: 'Popups, Coupons & Prices', icon: Sparkles },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'content', label: 'Website Studio', icon: FileText },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'services', label: 'Engineering Services', icon: Building2 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'destinations', label: 'Destinations', icon: MapPin },
  { id: 'packages', label: 'Travel Packages', icon: Package },
  { id: 'vitanature', label: 'MCS VitaNature (Demo)', icon: Leaf },
  { id: 'settings', label: 'Quick Contact Settings', icon: Settings },
  { id: 'audit', label: 'Activity Log', icon: History },
  { id: 'data', label: 'Data & Backups', icon: Database },
  { id: 'users', label: 'Admin Users', icon: Users },
];

export function AdminDashboardShell() {
  const { showToast } = useToast();
  const { setCms } = useSiteCms();
  const [demoUser, setDemoUser] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Login screen state
  const [email, setEmail] = useState('tester@preview.local');
  const [password, setPassword] = useState('preview123');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Mock data state (local-only CRUD simulation)
  const [stats, setStats] = useState<DashboardStatistics | null>(null);
  const [contactEnquiries, setContactEnquiries] = useState<ContactEnquiry[]>([]);
  const [travelEnquiries, setTravelEnquiries] = useState<TravelEnquiry[]>([]);
  const [services, setServices] = useState<EngineeringService[]>([]);
  const [projects, setProjects] = useState<EngineeringProject[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [packages, setPackages] = useState<TravelPackage[]>([]);
  const [vitaCategories, setVitaCategories] = useState<VitaNatureCategory[]>([]);
  const [vitaProducts, setVitaProducts] = useState<VitaNatureProduct[]>([]);
  const [vitaEnquiries, setVitaEnquiries] = useState<ProductEnquiry[]>([]);
  const [vitaStatus, setVitaStatus] = useState<'proposed' | 'under_development' | 'active'>(
    'under_development'
  );
  const [vitaMarketFilter, setVitaMarketFilter] = useState('All');

  // Filters & Pagination
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  // Modals
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalInput, setModalInput] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'service' | 'destination' | 'enquiry' | 'project';
    id: string;
    label: string;
  } | null>(null);

  async function loadMockData() {
    setLoading(true);
    setLoadError(null);
    try {
      const [st, enq, svc, prj, dst, pkg, vCat, vProd] = await Promise.all([
        dataProvider.getDashboardStatistics(),
        dataProvider.getSampleEnquiries(),
        dataProvider.getEngineeringServices(),
        dataProvider.getEngineeringProjects(),
        dataProvider.getDestinations(),
        dataProvider.getTravelPackages(),
        dataProvider.getVitaNatureCategories(),
        dataProvider.getVitaNatureProducts(),
      ]);
      setStats(st);
      setContactEnquiries(enq.contactEnquiries);
      setTravelEnquiries(enq.travelEnquiries);
      setVitaEnquiries(enq.productEnquiries);
      setServices(svc);
      setProjects(prj);
      setDestinations(dst);
      setPackages(pkg);
      setVitaCategories(vCat);
      setVitaProducts(vProd);
    } catch (error) {
      console.error('Preview admin data load failed', error);
      const message =
        'Preview data could not be loaded. Refresh the page and try again.';
      setLoadError(message);
      showToast({
        variant: 'warning',
        title: 'Preview data unavailable',
        message,
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    const res = await dataProvider.demoLogin(email, password);
    if (!res.ok || !res.data) {
      setLoginError(res.message);
      return;
    }
    setDemoUser(res.data);
    void loadMockData();
    showToast({
      variant: 'info',
      title: 'Demo Admin Preview Opened',
      message: 'All data and actions below are local mock simulations.',
    });
  }

  function handleTabChange(tab: AdminTab) {
    setActiveTab(tab);
    setSearch('');
    setPage(1);
    setSidebarOpen(false);
  }

  const filteredDestinations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return destinations.filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
    );
  }, [destinations, search]);

  const pagedDestinations = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredDestinations.slice(start, start + pageSize);
  }, [filteredDestinations, page]);

  if (!demoUser) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="text-center">
            <Link href="/" className="inline-block">
              <McsGroupLogo />
            </Link>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-950 border border-amber-300">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              DEMO MODE – BACKEND NOT CONNECTED
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#142747]">
              Preview Admin Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-[#667085]">
              Simulated login for UI testing only. No real authentication or database is connected.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleDemoLogin} noValidate className="space-y-5">
              <FormInput
                id="demo-admin-email"
                label="Demo Tester Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div className="space-y-1.5">
                <label
                  htmlFor="demo-admin-password"
                  className="block text-sm font-semibold text-[#19263A]"
                >
                  Demo Password
                </label>
                <div className="relative">
                  <input
                    id="demo-admin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 pr-11 text-sm text-[#19263A]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700" role="alert">
                  {loginError}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                iconLeft={<Lock className="h-4 w-4" aria-hidden="true" />}
              >
                Enter Demo Admin Preview
              </Button>
            </form>
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#274A9B] hover:text-[#142747]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Preview Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#142747]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-68 transform bg-[#142747] text-slate-200 transition-transform duration-200 lg:static lg:translate-x-0 flex flex-col ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <Link href="/">
            <McsGroupLogo inverted compact />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Demo Admin navigation" className="flex-1 space-y-1 p-4 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#274A9B] text-white shadow-xs'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-2">
          <button
            type="button"
            onClick={() => {
              void loadMockData();
              showToast({
                variant: 'info',
                title: 'Demo Data Reset',
                message: 'Sample records restored from mock JSON files.',
              });
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-amber-300 hover:bg-white/10 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
          <Link
            href="/"
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>Public Preview Site</span>
          </Link>
          <button
            type="button"
            onClick={() => setDemoUser(null)}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-300 hover:bg-red-500/15 cursor-pointer"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Exit Demo Admin</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="rounded-lg border border-slate-200 p-2 text-[#142747] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-bold text-[#142747]">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-[#667085]">
                Signed in as {demoUser.email} (Demo Tester)
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-950">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            <span>DEMO MODE – BACKEND NOT CONNECTED</span>
          </span>
        </header>

        <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 font-semibold">
            PREVIEW ADMIN DASHBOARD – No real database or authentication is connected. All records and edits below are simulated locally for interface testing and do not modify real MCS Group content.
          </div>

          {loadError && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-950 sm:flex-row sm:items-center sm:justify-between"
            >
              <p>{loadError}</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void loadMockData()}
                className="shrink-0"
              >
                Retry loading preview data
              </Button>
            </div>
          )}

          {loading ? (
            <TableSkeleton rows={5} />
          ) : (
            <>
              {activeTab === 'overview' && stats && (
                <div className="space-y-6">
                  <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#142747] via-[#1B3765] to-[#274A9B] p-6 text-white shadow-lg sm:p-8">
                    <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-2 -top-10 h-44 w-44 rounded-full border border-white/10" />
                    <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                      <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          MCS GROUP PREVIEW WORKSPACE
                        </span>
                        <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                          Welcome back, {demoUser.displayName}
                        </h2>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/90">
                          Explore the dashboard layout and sample content. All records and actions here are simulated locally.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleTabChange('enquiries')}
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#142747] shadow-sm transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <Inbox className="h-4 w-4" aria-hidden="true" />
                          View sample enquiries
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTabChange('services')}
                          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          Explore services
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </section>

                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#142747]">Workspace overview</h2>
                      <p className="mt-1 text-sm text-[#667085]">
                        Select a metric to explore the corresponding preview section.
                      </p>
                    </div>
                    <span className="text-xs font-medium text-amber-800">Sample data</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {[
                      {
                        label: 'Sample Enquiries (Demo)',
                        value: String(contactEnquiries.length + travelEnquiries.length),
                        note: 'DEMO DATA — Simulated local + mock records',
                        icon: Inbox,
                        target: 'enquiries' as const,
                        accent: 'bg-blue-50 text-[#274A9B]',
                      },
                      {
                        label: 'Engineering Enquiries (Demo)',
                        value: String(contactEnquiries.length),
                        note: 'DEMO DATA — Simulated sample queue',
                        icon: Building2,
                        target: 'enquiries' as const,
                        accent: 'bg-orange-50 text-[#C94A1D]',
                      },
                      {
                        label: 'Travel Enquiries (Demo)',
                        value: String(travelEnquiries.length),
                        note: 'DEMO DATA — Simulated sample queue',
                        icon: MapPin,
                        target: 'enquiries' as const,
                        accent: 'bg-cyan-50 text-[#0F4C81]',
                      },
                      {
                        label: 'Engineering Services',
                        value: String(services.length),
                        note: 'From verified company profile',
                        icon: Globe,
                        target: 'services' as const,
                        accent: 'bg-indigo-50 text-[#4338CA]',
                      },
                      {
                        label: 'Demo Projects',
                        value: String(projects.length),
                        note: 'Empty by default (no fictional projects)',
                        icon: FolderKanban,
                        target: 'projects' as const,
                        accent: 'bg-violet-50 text-[#6D28D9]',
                      },
                      {
                        label: 'Destinations / Route Ideas',
                        value: `${destinations.length} / ${packages.length}`,
                        note: 'Company profile destinations & sample routes',
                        icon: Package,
                        target: 'destinations' as const,
                        accent: 'bg-teal-50 text-[#0F766E]',
                      },
                    ].map((stat) => (
                      <button
                        type="button"
                        key={stat.label}
                        onClick={() => handleTabChange(stat.target)}
                        aria-label={`Open ${stat.label} preview`}
                        className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#274A9B]/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274A9B] sm:p-6"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${stat.accent}`}>
                            <stat.icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#274A9B]" aria-hidden="true" />
                        </div>
                        <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#667085]">
                          {stat.label}
                        </p>
                        <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#142747]">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-xs leading-5 text-[#667085]">{stat.note}</p>
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-4 lg:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2 sm:p-6">
                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                          <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold text-[#142747]">
                            Preview environment
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-[#667085]">
                            Changes in this dashboard use mock data in your browser only. They are not sent to or saved in MCS Group production systems.
                          </p>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleTabChange('content')}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-[#274A9B]/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274A9B] sm:p-6"
                    >
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#667085]">Next step</p>
                        <p className="mt-2 font-display text-base font-bold text-[#142747]">Review website content</p>
                        <p className="mt-1 text-xs leading-5 text-[#667085]">Open the confirmation checklist</p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-[#274A9B] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'enquiries' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                    <h2 className="font-display text-lg font-bold text-[#142747]">
                      Sample Engineering &amp; General Enquiries (Demo)
                    </h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs uppercase text-[#667085]">
                            <th className="py-3 pr-4">Sender</th>
                            <th className="py-3 px-4">Subject</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 pl-4 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {contactEnquiries.map((enq) => (
                            <tr key={enq.id}>
                              <td className="py-3 pr-4 font-semibold text-[#142747]">
                                {enq.fullName}
                                <p className="text-xs font-normal text-[#667085]">{enq.email}</p>
                              </td>
                              <td className="py-3 px-4 text-[#19263A]">{enq.subject}</td>
                              <td className="py-3 px-4">
                                <select
                                  aria-label={`Status for ${enq.subject}`}
                                  value={enq.status}
                                  onChange={(e) => {
                                    const nextStatus = e.target.value as EnquiryStatus;
                                    setContactEnquiries((prev) =>
                                      prev.map((item) =>
                                        item.id === enq.id
                                          ? { ...item, status: nextStatus }
                                          : item
                                      )
                                    );
                                    showToast({
                                      variant: 'info',
                                      title: 'Demo Status Updated',
                                      message: `Updated locally to "${nextStatus}".`,
                                    });
                                  }}
                                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold"
                                >
                                  <option value="new">new</option>
                                  <option value="in_review">in_review</option>
                                  <option value="responded">responded</option>
                                  <option value="archived">archived</option>
                                </select>
                              </td>
                              <td className="py-3 pl-4 text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDeleteTarget({
                                      type: 'enquiry',
                                      id: enq.id,
                                      label: enq.subject,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-lg font-bold text-[#142747]">
                      Engineering Services ({services.length})
                    </h2>
                    <Button
                      variant="primary"
                      size="sm"
                      iconLeft={<Plus className="h-4 w-4" aria-hidden="true" />}
                      onClick={() => {
                        setModalTitle('Simulate Add Engineering Service');
                        setModalInput('');
                        setModalOpen(true);
                      }}
                    >
                      Add Demo Item
                    </Button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs uppercase text-[#667085]">
                          <th className="py-3 pr-4">Title</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 pl-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {services.map((svc) => (
                          <tr key={svc.id}>
                            <td className="py-3 pr-4 font-semibold text-[#142747]">{svc.title}</td>
                            <td className="py-3 px-4 text-[#667085]">{svc.category}</td>
                            <td className="py-3 pl-4 text-right space-x-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setModalTitle(`Edit (Demo): ${svc.title}`);
                                  setModalInput(svc.title);
                                  setModalOpen(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium cursor-pointer"
                              >
                                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                                Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-lg font-bold text-[#142747]">
                      Engineering Projects (Empty by Default)
                    </h2>
                    <Button
                      variant="primary"
                      size="sm"
                      iconLeft={<Plus className="h-4 w-4" aria-hidden="true" />}
                      onClick={() => {
                        setProjects((prev) => [
                          ...prev,
                          {
                            id: `demo-proj-${Date.now()}`,
                            title: '[DEMO] Sample Test Project Record',
                            category: 'Solar',
                            location: 'Polgahawela (Demo)',
                            description:
                              'Temporary simulated project record created locally during UI testing.',
                            images: ['/images/engineering/solar.jpg'],
                            status: 'published',
                            createdAt: new Date().toISOString(),
                            isDemoRecord: true,
                          },
                        ]);
                        showToast({
                          variant: 'info',
                          title: 'Local Demo Project Added',
                          message: 'Simulated project added for UI table inspection only.',
                        });
                      }}
                    >
                      Simulate Add Demo Project
                    </Button>
                  </div>
                  {projects.length === 0 ? (
                    <EmptyState
                      title="No Completed Projects Fabricated"
                      description="Real projects are omitted to avoid fabricating company history. Use the button above to test adding a temporary local demo project."
                    />
                  ) : (
                    <ul className="space-y-3">
                      {projects.map((p) => (
                        <li
                          key={p.id}
                          className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm"
                        >
                          <div>
                            <p className="font-bold text-[#142747]">{p.title}</p>
                            <p className="text-xs text-[#667085]">{p.location}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setProjects((prev) => prev.filter((item) => item.id !== p.id))
                            }
                            className="text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {activeTab === 'destinations' && (
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <SearchField
                      value={search}
                      onChange={(v) => {
                        setSearch(v);
                        setPage(1);
                      }}
                      placeholder="Search destinations..."
                      className="sm:w-80"
                    />
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs uppercase text-[#667085]">
                          <th className="py-3 pr-4">Destination</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Region</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pagedDestinations.map((dest) => (
                          <tr key={dest.id}>
                            <td className="py-3 pr-4 font-semibold text-[#0F4C81]">{dest.name}</td>
                            <td className="py-3 px-4 text-[#667085]">{dest.category}</td>
                            <td className="py-3 px-4 text-[#667085]">{dest.region}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <Pagination
                    page={page}
                    totalPages={Math.ceil(filteredDestinations.length / pageSize)}
                    onPageChange={setPage}
                  />
                </div>
              )}

              {activeTab === 'packages' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#0F4C81]">
                    Suggested Travel Routes (Mock Config)
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {packages.map((pkg) => (
                      <div key={pkg.id} className="rounded-xl border border-[#E6D5B8] p-4">
                        <p className="font-bold text-[#0F4C81]">{pkg.packageName}</p>
                        <p className="text-xs font-medium text-[#0D9488] mt-1">{pkg.route}</p>
                        <p className="text-xs text-[#667085] mt-2">
                          Price &amp; Duration: Null (Unconfirmed)
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'vitanature' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
                    <strong>DEMO ADMIN VIEW — MCS VitaNature:</strong> Changes here only simulate local UI state for testers and never publish commercial products or update a live database.
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#174D32]">
                        Simulated Division Positioning
                      </h2>
                      <p className="text-xs text-[#667085]">
                        Super Admin status selector preview ({vitaStatus})
                      </p>
                    </div>
                    <SelectInput
                      id="demo-vita-status"
                      label="Division Status (Demo)"
                      value={vitaStatus}
                      onChange={(e) => {
                        const next = e.target.value as 'proposed' | 'under_development' | 'active';
                        setVitaStatus(next);
                        showToast({
                          variant: 'info',
                          title: 'Demo Status Toggled',
                          message: `Simulated VitaNature positioning set to "${next}".`,
                        });
                      }}
                      options={[
                        { value: 'proposed', label: 'Proposed' },
                        { value: 'under_development', label: 'Under Development' },
                        { value: 'active', label: 'Active' },
                      ]}
                    />
                  </div>

                  <PreviewVitaCatalogEditor />

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
                    <h3 className="font-display text-base font-bold text-[#174D32]">
                      VitaNature Categories ({vitaCategories.length})
                    </h3>
                    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-sm text-[#233126]">
                      {vitaCategories.map((c) => (
                        <li
                          key={c.id}
                          className="flex items-center justify-between rounded-xl bg-[#F7F9F2] px-3.5 py-2"
                        >
                          <span className="font-medium">{c.name}</span>
                          <span className="text-xs text-[#667085]">/{c.slug}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-base font-bold text-[#174D32]">
                        Sample Product &amp; Export Enquiries ({vitaEnquiries.length})
                      </h3>
                      <select
                        aria-label="Filter demo VitaNature enquiries"
                        value={vitaMarketFilter}
                        onChange={(e) => setVitaMarketFilter(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
                      >
                        <option value="All">All Markets</option>
                        <option value="domestic">Domestic Market</option>
                        <option value="export">Export Market</option>
                        <option value="both">Both</option>
                      </select>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs uppercase text-[#667085]">
                            <th className="py-2.5 pr-4">Demo Tester</th>
                            <th className="py-2.5 px-4">Market</th>
                            <th className="py-2.5 px-4">Category</th>
                            <th className="py-2.5 pl-4">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {vitaEnquiries
                            .filter(
                              (item) =>
                                vitaMarketFilter === 'All' ||
                                item.marketType === vitaMarketFilter
                            )
                            .map((enq) => (
                              <tr key={enq.id}>
                                <td className="py-3 pr-4 font-medium text-[#142747]">
                                  {enq.fullName}
                                  <p className="text-xs text-[#667085]">{enq.country}</p>
                                </td>
                                <td className="py-3 px-4 capitalize text-xs font-semibold text-[#2E7D32]">
                                  {enq.marketType}
                                </td>
                                <td className="py-3 px-4 text-xs text-[#667085]">
                                  {enq.productCategory}
                                </td>
                                <td className="py-3 pl-4 text-xs font-semibold text-amber-800">
                                  {enq.status}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'growth' && <PreviewGrowthPanel />}

              {activeTab === 'audit' && <PreviewAuditLogsPanel />}

              {activeTab === 'data' && <PreviewDataToolsPanel />}

              {activeTab === 'users' && <PreviewAdminUsersPanel />}

              {activeTab === 'content' && (
                <AdminSiteCmsEditor
                  onFeedback={(msg) =>
                    showToast({
                      variant: 'success',
                      title: 'Preview Updated',
                      message: msg,
                    })
                  }
                />
              )}

              {activeTab === 'media' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <AdminMediaBrowser />
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#142747]">
                    Preview Settings (Local Browser Session)
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Use Website Studio for full header, footer, page titles, images, custom sections, and social links.
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = new FormData(e.currentTarget);
                      const engEmail = String(form.get('engEmail') ?? '').trim();
                      const trvEmail = String(form.get('trvEmail') ?? '').trim();
                      setCms((prev) => ({
                        ...prev,
                        contact: {
                          ...prev.contact,
                          ...(engEmail ? { engineeringPrimaryEmail: engEmail } : {}),
                          ...(trvEmail ? { travelsEmail: trvEmail } : {}),
                        },
                      }));
                      showToast({
                        variant: 'success',
                        title: 'Preview Contact Updated',
                        message: 'Updated contact emails in local preview state.',
                      });
                    }}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <FormInput
                      id="prev-eng-email"
                      name="engEmail"
                      label="Engineering Email"
                      defaultValue={SITE_CONFIG.engineering.primaryEmail}
                    />
                    <FormInput
                      id="prev-trv-email"
                      name="trvEmail"
                      label="Travels Email"
                      defaultValue={SITE_CONFIG.travels.email}
                    />
                    <div className="sm:col-span-2">
                      <Button type="submit" variant="primary" size="sm">
                        Apply Locally
                      </Button>
                    </div>
                  </form>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        subtitle="DEMO MODE — Local UI interaction only"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setModalOpen(false);
            showToast({
              variant: 'info',
              title: 'Demo Modal Submitted',
              message: 'No backend changes were persisted.',
            });
          }}
          className="space-y-4"
        >
          <FormInput
            id="demo-modal-title"
            label="Title"
            value={modalInput}
            onChange={(e) => setModalInput(e.target.value)}
            required
          />
          <SelectInput
            id="demo-modal-status"
            label="Status"
            defaultValue="draft"
            options={[
              { value: 'draft', label: 'Draft' },
              { value: 'published', label: 'Published' },
            ]}
          />
          <TextareaField id="demo-modal-notes" label="Notes" rows={3} />
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Simulate Save
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Local Demo Removal"
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-[#667085]">
          Remove demo record <strong>{deleteTarget?.label}</strong> from the current preview session?
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              if (deleteTarget?.type === 'enquiry') {
                setContactEnquiries((prev) =>
                  prev.filter((item) => item.id !== deleteTarget.id)
                );
              }
              showToast({
                variant: 'info',
                title: 'Demo Record Removed Locally',
                message: 'Refresh or click Reset Demo Data to restore.',
              });
              setDeleteTarget(null);
            }}
          >
            Remove Demo Item
          </Button>
        </div>
      </Modal>
    </div>
  );
}
