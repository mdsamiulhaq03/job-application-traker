import { ClipboardList, LayoutDashboard, Bell } from "lucide-react";

export default function Example() {
  return (
    <section id="features" className="w-full py-20 mt-20 border-t border-white/10 text-white">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-semibold text-white">Powerful Features</h1>
        <p className="text-sm text-white/60 mt-2">
          Everything you need to track, organize, and manage your job
          applications in one place.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="flex flex-wrap items-start justify-center gap-25">
        {/* Feature 1 */}
        <div className="max-w-80 hover:-translate-y-1 transition duration-300 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl bg-white/10 text-white border border-white/10">
            <ClipboardList size={28} />
          </div>

          <h3 className="text-base font-semibold text-white mt-4">
            Smart Application Tracking
          </h3>

          <p className="text-sm text-white/60 mt-1">
            Keep all your job applications organized with status tracking like
            applied, interview, and offer.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="max-w-80 hover:-translate-y-1 transition duration-300 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl bg-white/10 text-white border border-white/10">
            <LayoutDashboard size={28} />
          </div>

          <h3 className="text-base font-semibold text-white mt-4">
            Clean Dashboard Overview
          </h3>

          <p className="text-sm text-white/60 mt-1">
            Get a quick snapshot of your job hunt progress with a simple and
            powerful dashboard.
          </p>
        </div>

        {/* Feature 3 — Updated */}
        <div className="max-w-80 hover:-translate-y-1 transition duration-300 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl bg-white/10 text-white border border-white/10">
            <Bell size={28} />
          </div>

          <h3 className="text-base font-semibold text-white mt-4">
            Track Progress, Stay Organized
          </h3>

          <p className="text-sm text-white/60 mt-1">
            Easily track your entire job search journey and stay organized at
            every step without stress.
          </p>
        </div>
      </div>
    </section>
  );
}
