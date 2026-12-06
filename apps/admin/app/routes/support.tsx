import React, { useState, Suspense } from "react";
import { json, type LoaderFunctionArgs } from "@remix-run/node";
import { useLoaderData, useNavigate, Link } from "@remix-run/react";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Briefcase,
  LifeBuoy,
  Settings,
  MessageCircle,
  Mail,
  Phone,
  CheckCircle2,
  Send,
  ExternalLink,
} from "lucide-react";

import { requireAdminUser } from "~/session.server";
import { AppAdminLayout } from "@repo/ui/organisms/AppAdminLayout";
import { UserAvatarDropdownOrganism } from "@repo/ui/organisms/UserAvatarDropdownOrganism";
import { AppButton } from "@repo/ui/atoms/AppButton";
import { AppBadge } from "@repo/ui/atoms/AppBadge";
import { AppInput } from "@repo/ui/atoms/AppInput";
import { AppTextarea } from "@repo/ui/atoms/AppTextarea";

const DEMO_WHATSAPP_RAW = "919876543210";

export async function loader({ request }: LoaderFunctionArgs) {
  const user = await requireAdminUser(request);
  return json({ user });
}

export default function SupportRoute() {
  const { user } = useLoaderData<typeof loader>();
  const { t } = useTranslation("common");
  const navigate = useNavigate();

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleLogout = async () => {
    await fetch("/auth", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ intent: "logout" }),
    });
    navigate("/auth");
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setSubject("");
      setMessage("");
    }, 600);
  };

  const whatsappUrl = `https://wa.me/${DEMO_WHATSAPP_RAW}?text=${encodeURIComponent(
    t(
      "support.whatsapp.prefillMessage",
      "Hello Support Team, I need assistance with the Enterprise Admin Portal.",
    ),
  )}`;

  return (
    <AppAdminLayout
      currentPath="/support"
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
            onSettingsClick={() => navigate("/dashboard")}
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
                {t("support.title", "Contact Us for Support")}
              </h1>
              <AppBadge
                variant="success"
                icon={<LifeBuoy className="w-3.5 h-3.5" />}
              >
                {t("support.badge", "24/7 Enterprise Support")}
              </AppBadge>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl">
              {t(
                "support.subtitle",
                "Get instant assistance from our enterprise support team via WhatsApp, email, or a direct support ticket.",
              )}
            </p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-6">
          {/* Left Column: WhatsApp Demo Card & Other Channels */}
          <div className="@3xl:col-span-5 space-y-6">
            {/* WhatsApp Demo Support Card */}
            <div className="rounded-2xl border border-emerald-500/30 bg-card p-6 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {t("support.whatsapp.title", "WhatsApp Support (Demo)")}
                    </h2>
                    <AppBadge variant="warning" className="mt-1">
                      {t("support.whatsapp.demoBadge", "Demo Number")}
                    </AppBadge>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(
                  "support.whatsapp.description",
                  "Chat directly with our support engineers on WhatsApp for quick troubleshooting and account assistance.",
                )}
              </p>

              <div className="rounded-xl bg-muted/50 border border-border p-4 space-y-2">
                <div className="text-xs font-medium text-muted-foreground">
                  {t("support.whatsapp.numberLabel", "Demo WhatsApp Number")}
                </div>
                <div className="text-xl font-bold font-mono text-foreground tracking-wide">
                  {t("support.whatsapp.numberValue", "+91 98765 43210")}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                  <span>
                    {t(
                      "support.whatsapp.hours",
                      "We will contact you shortly.",
                    )}
                  </span>
                </div>
              </div>

              <AppButton
                asChild
                variant="primary"
                size="lg"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                leftIcon={<MessageCircle className="w-4 h-4" />}
                rightIcon={<ExternalLink className="w-4 h-4" />}
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {t("support.whatsapp.cta", "Chat on WhatsApp")}
                </a>
              </AppButton>
            </div>

            {/* Secondary Channels */}
            <div className="grid grid-cols-1 @sm:grid-cols-2 @3xl:grid-cols-1 gap-4">
              <div className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <div className="flex items-center gap-2.5 text-foreground font-semibold">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>
                    {t("support.channels.emailTitle", "Email Support")}
                  </span>
                </div>
                <div className="text-sm font-mono text-foreground">
                  {t(
                    "support.channels.emailValue",
                    "support@enterprise-demo.local",
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {t(
                    "support.channels.emailDesc",
                    "Average response time: under 2 business hours.",
                  )}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <div className="flex items-center gap-2.5 text-foreground font-semibold">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>{t("support.channels.phoneTitle", "Phone & SLA")}</span>
                </div>
                <div className="text-sm font-mono text-foreground">
                  {t("support.channels.phoneValue", "+91 98765 43210 (Demo)")}
                </div>
                <p className="text-xs text-muted-foreground">
                  {t(
                    "support.channels.phoneDesc",
                    "Priority SLA for enterprise and corporate accounts.",
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Support Ticket Form */}
          <div className="@3xl:col-span-7">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-5">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-foreground">
                  {t("support.form.title", "Send a Support Request")}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {t(
                    "support.form.subtitle",
                    "Fill out the form below and our team will get back to you shortly.",
                  )}
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>
                    {t(
                      "support.form.successMessage",
                      "Your support request has been received! Our team will reach out shortly.",
                    )}
                  </span>
                </div>
              )}

              <form onSubmit={handleSupportSubmit} className="space-y-4">
                <AppInput
                  id="support-subject"
                  inputSize="md"
                  label={t("support.form.subjectLabel", "Subject")}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  required
                />

                <AppTextarea
                  id="support-message"
                  rows={5}
                  label={t("support.form.messageLabel", "Message")}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  required
                />

                <div className="pt-2">
                  <AppButton
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isSubmitting}
                    leftIcon={<Send className="w-4 h-4" />}
                    className="w-full @sm:w-auto"
                  >
                    {isSubmitting
                      ? t("support.form.submitting", "Submitting...")
                      : t("support.form.submit", "Submit Support Request")}
                  </AppButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AppAdminLayout>
  );
}
