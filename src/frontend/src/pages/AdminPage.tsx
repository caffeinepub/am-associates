import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Crown, Loader2, LogIn, LogOut, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";
import AdminLeadsTab from "../components/admin/AdminLeadsTab";
import AdminServicesTab from "../components/admin/AdminServicesTab";
import AdminSettingsTab from "../components/admin/AdminSettingsTab";
import AdminTeamTab from "../components/admin/AdminTeamTab";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllLeads,
  useInitializeSampleData,
  useIsAdmin,
} from "../hooks/useQueries";

export default function AdminPage() {
  const { login, clear, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const { isFetching: actorFetching } = useActor();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const initSampleData = useInitializeSampleData();
  const { data: leads } = useAllLeads();
  const [initialized, setInitialized] = useState(false);

  // Initialize sample data once on first admin load if no data present
  useEffect(() => {
    if (isAdmin && !initialized && !initSampleData.isPending) {
      setInitialized(true);
      initSampleData.mutate();
    }
  }, [isAdmin, initialized, initSampleData]);

  const isLoading =
    isInitializing || actorFetching || adminLoading || isLoggingIn;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-sm gold-gradient flex items-center justify-center">
              <span className="font-heading font-black text-ink text-xs tracking-tighter">
                AM
              </span>
            </div>
            <div>
              <span className="font-heading font-bold text-sm text-foreground">
                A M Associates
              </span>
              <span className="font-heading text-xs text-muted-foreground ml-2">
                Admin Panel
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {identity && (
              <span className="font-sans text-xs text-muted-foreground hidden sm:block truncate max-w-[180px]">
                {identity.getPrincipal().toString().slice(0, 10)}…
              </span>
            )}
            {identity ? (
              <Button
                variant="outline"
                size="sm"
                onClick={clear}
                className="font-heading text-xs gap-1.5"
              >
                <LogOut size={13} />
                Logout
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={login}
                disabled={isLoggingIn}
                className="font-heading text-xs bg-primary gap-1.5"
              >
                {isLoggingIn ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <LogIn size={13} />
                )}
                Login
              </Button>
            )}
            <a
              href="/"
              className="font-heading text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to Site
            </a>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-8 py-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="font-sans text-sm text-muted-foreground">Loading…</p>
          </div>
        ) : !identity ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] gap-6 text-center max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-sm bg-muted flex items-center justify-center">
              <LogIn size={28} className="text-muted-foreground" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl text-foreground mb-2">
                Admin Login
              </h2>
              <p className="font-sans text-sm text-muted-foreground">
                Sign in with your Internet Identity to access the admin panel.
              </p>
            </div>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="w-full font-heading font-semibold gap-2"
            >
              {isLoggingIn ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <LogIn size={14} />
              )}
              Login with Internet Identity
            </Button>
          </div>
        ) : !isAdmin ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] gap-6 text-center max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-sm bg-destructive/10 flex items-center justify-center">
              <ShieldAlert size={28} className="text-destructive" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl text-foreground mb-2">
                Access Denied
              </h2>
              <p className="font-sans text-sm text-muted-foreground">
                Your account does not have admin privileges for A M Associates.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={clear}
              className="font-heading font-semibold"
            >
              Logout & Try Another Account
            </Button>
          </div>
        ) : (
          <>
            {/* Welcome */}
            <div className="mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm gold-gradient flex items-center justify-center">
                <Crown size={18} className="text-ink" />
              </div>
              <div>
                <h1 className="font-heading font-bold text-xl text-foreground">
                  Welcome back, Admin
                </h1>
                <p className="font-sans text-xs text-muted-foreground">
                  Manage your A M Associates website content
                </p>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="leads" className="space-y-6">
              <TabsList className="font-heading">
                <TabsTrigger value="leads" data-ocid="admin.leads_tab">
                  Leads{" "}
                  {leads && leads.length > 0 && (
                    <span className="ml-1.5 bg-primary text-primary-foreground text-xs rounded-sm px-1.5 py-0.5">
                      {leads.length}
                    </span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="team" data-ocid="admin.team_tab">
                  Team
                </TabsTrigger>
                <TabsTrigger value="services" data-ocid="admin.services_tab">
                  Services
                </TabsTrigger>
                <TabsTrigger value="settings" data-ocid="admin.settings_tab">
                  Settings
                </TabsTrigger>
              </TabsList>

              <TabsContent value="leads">
                <AdminLeadsTab />
              </TabsContent>
              <TabsContent value="team">
                <AdminTeamTab />
              </TabsContent>
              <TabsContent value="services">
                <AdminServicesTab />
              </TabsContent>
              <TabsContent value="settings">
                <AdminSettingsTab />
              </TabsContent>
            </Tabs>
          </>
        )}
      </main>
    </div>
  );
}
