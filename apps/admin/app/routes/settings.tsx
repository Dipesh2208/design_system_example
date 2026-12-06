import React from "react";
import { json, type LoaderFunctionArgs } from "@remix-run/node";
import { useLoaderData, useNavigate, useFetcher, Link } from "@remix-run/react";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Briefcase,
  Settings,
  LifeBuoy,
  Palette,
  Languages,
  Layout,
  Check,
  Maximize2,
  PanelLeftClose,
  Monitor,
} from "lucide-react";

import { requireAdminUser } from "~/session.server";
import { THEME_OPTIONS } from "~/components/ThemeProvider";
import { AppAdminLayout } from "@repo/ui/organisms/AppAdminLayout";
import { UserAvatarDropdownOrganism } from "@repo/ui/organisms/UserAvatarDropdownOrganism";
import { AppBadge } from "@repo/ui/atoms/AppBadge";
import {
  useAppStore,
  type ThemeType,
  type LanguageType,
} from "@repo/ui/stores";

const LANGUAGE_OPTIONS: Array<{
  code: LanguageType;
  label: string;
  nativeLabel: string;
}> = [
  { code: "en", label: "English", nativeLabel: "English (US)" },
  { code: "hi", label: "हिंदी", nativeLabel: "Hindi" },
  { code: "gu", label: "ગુજરાતી", nativeLabel: "Gujarati" },
];

export async function loader({ request }: LoaderFunctionArgs) {
  const user = await requireAdminUser(request);
  return json({ user });
}

export default function SettingsRoute() {
  const { user } = useLoaderData<typeof loader>();
  const { t, i18n } = useTranslation("common");
  const navigate = useNavigate();
  const fetcher = useFetcher();

  const currentTheme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);
  const currentLanguage = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  const isSidebarCollapsed = useAppStore((state) => state.isSidebarCollapsed);
  const toggleSidebar = useAppStore((state) => state.toggleSidebar);

  const isContentFullWidth = useAppStore((state) => state.isContentFullWidth);
  const toggleContentFullWidth = useAppStore(
    (state) => state.toggleContentFullWidth,
  );

  const isBrowserFullHeight = useAppStore((state) => state.isBrowserFullHeight);
  const toggleBrowserFullHeight = useAppStore(
    (state) => state.toggleBrowserFullHeight,
  );

  const handleLogout = async () => {
    await fetch("/auth", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ intent: "logout" }),
    });
    navigate("/auth");
  };

  const handleThemeSelect = (themeId: ThemeType) => {
    setTheme(themeId);
  };

  const handleLanguageSelect = (langCode: LanguageType) => {
    setLanguage(langCode);
    i18n.changeLanguage(langCode);
    fetcher.submit(
      { lng: langCode },
      { method: "post", action: "/api/set-language" },
    );
  };

  return (
    <AppAdminLayout
      currentPath="/settings"
      user={user}
      linkComponent={Link}
      navItems={[
        {
          id: "dashboard",
          label: t("nav.dashboard", "Dashboard"),
          href: "/dashboard",
          icon: <LayoutDashboard className="w-5 h-5" />,
        },
        {
          id: "customers",
          label: t("nav.customers", "Customers"),
          href: "/customers",
          icon: <Users className="w-5 h-5" />,
        },
        {
          id: "leads",
          label: t("nav.leads", "Leads"),
          href: "/leads",
          icon: <UserCheck className="w-5 h-5" />,
        },
        {
          id: "employees",
          label: t("nav.employees", "Employees"),
          href: "/employees",
          icon: <Briefcase className="w-5 h-5" />,
        },
        {
          id: "settings",
          label: t("nav.settings", "Settings"),
          href: "/settings",
          icon: <Settings className="w-5 h-5" />,
        },
        {
          id: "support",
          label: t("nav.support", "Support"),
          href: "/support",
          icon: <LifeBuoy className="w-5 h-5" />,
        },
      ]}
      headerRightContent={
        <div className="flex items-center gap-2 sm:gap-3">
          <UserAvatarDropdownOrganism
            user={user}
            onLogoutClick={handleLogout}
          />
        </div>
      }
    >
      <div className="@container space-y-6">
        {/* Page Header */}
        <div className="flex flex-col @lg:flex-row @lg:items-center justify-between gap-4 border-b border-border pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl @md:text-3xl font-bold tracking-tight text-foreground">
                {t("nav.settings", "Settings")}
              </h1>
              <AppBadge
                variant="default"
                icon={<Settings className="w-3.5 h-3.5" />}
              >
                Workspace Preferences
              </AppBadge>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Customize your theme palette, interface language, and workspace
              layout density.
            </p>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-6">
          {/* Theme Palette */}
          <div className="@3xl:col-span-7 rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <Palette className="w-5 h-5 text-primary" />
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Appearance & Theme
                </h2>
                <p className="text-xs text-muted-foreground">
                  Select a color palette for the admin portal.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 @sm:grid-cols-2 gap-3 pt-1">
              {THEME_OPTIONS.map((themeOpt) => {
                const isActive = currentTheme === themeOpt.id;
                return (
                  <button
                    key={themeOpt.id}
                    type="button"
                    onClick={() => handleThemeSelect(themeOpt.id)}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                      isActive
                        ? "border-primary bg-primary/10 ring-1 ring-primary"
                        : "border-border bg-background hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-5 h-5 rounded-full border border-border shrink-0"
                        style={{ backgroundColor: themeOpt.badgeColors[0] }}
                      />
                      <span className="text-sm font-medium text-foreground truncate">
                        {themeOpt.name}
                      </span>
                    </div>
                    {isActive && (
                      <Check className="w-4 h-4 text-primary shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language & Layout */}
          <div className="@3xl:col-span-5 space-y-6">
            {/* Language Selector */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <Languages className="w-5 h-5 text-primary" />
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    Language
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Switch between English, Hindi, and Gujarati.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {LANGUAGE_OPTIONS.map((lang) => {
                  const isActive = currentLanguage === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleLanguageSelect(lang.code)}
                      className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                        isActive
                          ? "border-primary bg-primary/10 ring-1 ring-primary"
                          : "border-border bg-background hover:bg-muted/50"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-foreground">
                          {lang.label}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {lang.nativeLabel}
                        </div>
                      </div>
                      {isActive && (
                        <Check className="w-4 h-4 text-primary shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layout Preferences */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <Layout className="w-5 h-5 text-primary" />
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    Layout & Viewport
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Adjust sidebar and container dimensions.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={toggleSidebar}
                  className="w-full flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <PanelLeftClose className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      Collapse Sidebar
                    </span>
                  </div>
                  <AppBadge
                    variant={isSidebarCollapsed ? "success" : "secondary"}
                  >
                    {isSidebarCollapsed ? "On" : "Off"}
                  </AppBadge>
                </button>

                <button
                  type="button"
                  onClick={toggleContentFullWidth}
                  className="w-full flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Maximize2 className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      Full-Width Content
                    </span>
                  </div>
                  <AppBadge
                    variant={isContentFullWidth ? "success" : "secondary"}
                  >
                    {isContentFullWidth ? "On" : "Off"}
                  </AppBadge>
                </button>

                <button
                  type="button"
                  onClick={toggleBrowserFullHeight}
                  className="w-full flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Monitor className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      Full-Height Viewport
                    </span>
                  </div>
                  <AppBadge
                    variant={isBrowserFullHeight ? "success" : "secondary"}
                  >
                    {isBrowserFullHeight ? "On" : "Off"}
                  </AppBadge>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppAdminLayout>
  );
}
