import CampaignList from "@/components/CampaignList";
import type { Campaign } from "@/types/campaign";
import campaignsData from "@/data/campaigns.json";

export default function Home() {
  const campaigns = campaignsData as Campaign[];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Marketing Campaign Repository
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            Browse and filter marketing campaigns by brand and type
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <CampaignList campaigns={campaigns} />
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 py-6 dark:border-slate-800">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-500 dark:text-slate-400 sm:px-6 lg:px-8">
          Marketing Campaign Repository &copy; {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}
