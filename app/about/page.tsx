import { getCurrentSchool } from "@/lib/db/school";
import { Target, Zap, ShieldCheck, Heart, ArrowRight, Globe, Award, Compass, TrendingUp, Building2 } from "lucide-react";
import Link from "next/link";

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string }>;
}) {
  // 1. Get Params
  const params = await searchParams;
  const isSuccess = params.success === "true";
  
  const school = await getCurrentSchool();
  const schoolName = school?.name || "Test Explorer";

  const values = [
    { title: "Student-First", desc: "Every feature we build starts with the question: 'How does this help a student learn?'", icon: <Heart className="w-6 h-6" />, color: "text-rose-500 bg-rose-50" },
    { title: "Radical Access", desc: "Premium testing infrastructure should be available to every school, regardless of budget.", icon: <Globe className="w-6 h-6" />, color: "text-blue-500 bg-blue-50" },
    { title: "Data Integrity", desc: "We provide honest, raw, and actionable insights to help educators make better decisions.", icon: <ShieldCheck className="w-6 h-6" />, color: "text-emerald-500 bg-emerald-50" },
    { title: "Speed to Feedback", desc: "Waiting days for results is over. We believe in instant gratification in learning.", icon: <Zap className="w-6 h-6" />, color: "text-amber-500 bg-amber-50" },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Matching Dashboard/Legal Style */}
      <section className="bg-slate-900 pt-28 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -mr-48 -mt-48" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-black uppercase tracking-widest mb-6">
            <Compass className="w-3.5 h-3.5" /> Discover our story
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            We are <span className="text-blue-500">{schoolName}</span>.
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Revolutionizing the way the world prepares. We bridge the gap between classroom learning and exam-day confidence.
          </p>
          <div className="mt-7 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-slate-300 text-sm">
            <Building2 className="w-4 h-4 text-blue-400 shrink-0" />
            <span>
              An initiative of <span className="font-bold text-white">GS Foundation</span> (G S Educational Foundation)
            </span>
          </div>
        </div>
      </section>

      {/* Stats Bento Grid */}
      <section className="py-10 px-6 -mt-14 relative z-20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Students", value: "10K+", icon: <Target className="w-4 h-4" /> },
            { label: "Solved Questions", value: "500k+", icon: <Zap className="w-4 h-4" /> },
            { label: "Partner Schools", value: "100+", icon: <Award className="w-4 h-4" /> },
            { label: "Average Growth", value: "42%", icon: <TrendingUp className="w-4 h-4" /> },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-7 rounded-[2rem] shadow-xl shadow-slate-200/50 text-center border border-slate-100 group hover:border-blue-500 transition-all">
              <div className="w-9 h-9 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-3 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {stat.icon}
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h3>
              <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-[2.5rem] bg-gradient-to-br from-slate-950 via-[#0e1b44] to-[#132257] p-7 sm:p-8 shadow-2xl border border-slate-800/80">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-[10px] font-black uppercase tracking-widest mb-6">
                  <Building2 className="w-3.5 h-3.5" /> Foundation &amp; Platform
                </div>

                {/* Parent Organization Card */}
                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 backdrop-blur-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-sky-400">
                      Parent Organization
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 text-[10px] font-bold">
                      Est. Academic Excellence
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">GS Foundation</h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    G S Educational Foundation — Preparing students for national entrance exams including CUET, JEE, NEET &amp; CLAT.
                  </p>
                </div>

                {/* Connector */}
                <div className="w-[2px] h-7 bg-blue-500 mx-auto my-3 rounded-full" />

                {/* Digital Assessment Arm Card */}
                <div className="rounded-2xl bg-white p-6 shadow-xl">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">
                      Digital Assessment Arm
                    </span>
                    <Target className="w-4 h-4 text-blue-600 shrink-0" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-2">{schoolName}</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                    NTA-style CBT mock tests, real-time analytics, and AI rank &amp; college predictions across 15+ states.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["JEE Main & Adv", "NEET-UG", "CUET-UG", "CLAT"].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Our Mission: To make mastery <span className="text-blue-600">accessible.</span>
              </h2>
              <div className="space-y-5 text-slate-600 text-base leading-relaxed">
                <p>
                  Education has evolved, but assessment is often left behind. At <span className="font-bold text-slate-900">{schoolName}</span>, we realized that students were spending hours studying but had no way to measure their progress in real-time.
                </p>
                <div className="rounded-2xl bg-blue-50/70 border border-blue-100 p-5">
                  <div className="flex items-center gap-2 text-blue-700 text-[11px] font-black uppercase tracking-widest mb-2">
                    <Building2 className="w-3.5 h-3.5" /> Backed by GS Foundation
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    <span className="font-bold text-slate-900">{schoolName}</span> is the digital assessment arm and child initiative of <span className="font-bold text-slate-900">GS Foundation (G S Educational Foundation)</span>, dedicated to preparing students for national competitive exams including <span className="font-bold text-slate-900">CUET, JEE (Main &amp; Advanced), NEET, CLAT</span>, and more.
                  </p>
                </div>
                <p>
                  We built this platform to give students and schools the power to practice with realistic, scalable mock tests in minutes. From automated grading to deep analytics, we provide the tools that turn guesswork into data-driven success.
                </p>
                <div className="pt-2">
                  <Link href="/contact" className="inline-flex items-center gap-2 text-blue-600 font-black text-sm hover:gap-3 transition-all">
                    Partner with us <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 px-6 bg-slate-50 rounded-[3rem] mx-4 mb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black text-slate-900 mb-3">What we stand for</h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">These principles guide every line of code we write and every school we onboard.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div key={i} className="bg-white p-7 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all">
                <div className={`w-12 h-12 ${v.color} rounded-2xl flex items-center justify-center mb-5`}>
                  {v.icon}
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-2">{v.title}</h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-5xl mx-auto px-6 pb-20 text-center">
        <div className="bg-blue-600 rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <h2 className="text-2xl md:text-4xl font-black text-white mb-6 relative z-10">Join the education revolution.</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
             <Link href="/signup" className="px-8 py-4 bg-white text-blue-600 text-sm font-black rounded-xl hover:bg-blue-50 transition-all">Get Started for Free</Link>
             <Link href="/contact" className="px-8 py-4 bg-blue-700 text-white text-sm font-black rounded-xl border border-blue-500 hover:bg-blue-800 transition-all">Contact Sales</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
