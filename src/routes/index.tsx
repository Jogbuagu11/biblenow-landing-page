import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Apple,
  BookOpen,
  Bookmark,
  Headphones,
  Heart,
  Home,
  Menu,
  MessageSquare,
  Monitor,
  MonitorSmartphone,
  Play,
  Search,
  ShieldCheck,
  Smartphone,
  User,
  Users,
  GraduationCap,
  Video,
  ChevronLeft,
} from "lucide-react";
import type { ReactNode } from "react";
import hero from "@/assets/hero.jpg.asset.json";
import live from "@/assets/live.jpg.asset.json";
import groups from "@/assets/groups.jpg.asset.json";
import courses from "@/assets/courses.jpg.asset.json";
import bible from "@/assets/bible.jpg.asset.json";
import sunset from "@/assets/sunset.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BibleNOW — The Christian App of the Decade" },
      { name: "description", content: "Read. Worship. Connect. Learn. All in one place with BibleNOW on iOS, Android and desktop." },
      { property: "og:title", content: "BibleNOW — The Christian App of the Decade" },
      { property: "og:description", content: "Read. Worship. Connect. Learn. All in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = ["Read", "Social", "Live", "Learn", "Play"];

const features = [
  { title: "Livestream", img: live.url, live: true, text: "Experience live worship, sermons, and ministry broadcasts from around the world." },
  { title: "Groups", img: groups.url, text: "Find your people, join faith-based groups, and build real community." },
  { title: "Courses", img: courses.url, text: "Grow in your faith with Bible courses, studies, and practical teaching." },
  { title: "Bible", img: bible.url, text: "Read and study Scripture with powerful tools and commentaries." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="h-1.5 bg-maroon" />
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex shrink-0 items-center gap-2">
            <span className="font-display text-2xl font-bold text-maroon sm:text-3xl">BibleNOW</span>
            <span className="hidden rounded-full bg-gold/15 px-2.5 py-0.5 text-sm text-maroon sm:inline">biblenow.io</span>
          </a>
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <a key={n} href="#explore" className="text-[15px] font-medium hover:text-gold">{n}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button className="hidden rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-muted md:block">Sign In</button>
            <button className="hidden rounded-md bg-gold px-4 py-2 text-sm font-semibold text-gold-foreground hover:opacity-90 sm:block">Sign Up</button>
            <button className="rounded-md bg-maroon px-4 py-2 text-sm font-semibold text-maroon-foreground hover:opacity-90">Open App</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <img src={hero.url} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div>
            <h1 className="font-display text-5xl font-bold leading-[1.02] text-maroon sm:text-6xl xl:text-[66px]">
              The Christian App <br className="hidden sm:block" />of the{" "}
              <span className="relative inline-block">
                Decade.
                <svg className="absolute -bottom-3 left-0 w-full text-gold" viewBox="0 0 200 12" fill="none" aria-hidden>
                  <path d="M2 9C50 2 140 1 198 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-8 max-w-md text-2xl leading-snug text-foreground/75 sm:text-[28px]">
              Read. Worship. Connect. Learn. All in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="inline-flex items-center gap-2 rounded-lg bg-gold px-8 py-4 text-lg font-semibold text-gold-foreground shadow-lg hover:opacity-90">
                Sign Up Now <ArrowRight className="h-5 w-5" />
              </button>
              <a href="#explore" className="inline-flex items-center rounded-lg border-2 border-maroon/70 bg-background/60 px-8 py-4 text-lg font-semibold text-maroon hover:bg-background">
                Explore BibleNOW
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-8 text-sm font-medium">
              <span className="flex items-center gap-2"><Apple className="h-5 w-5" /> iOS</span>
              <span className="flex items-center gap-2"><Smartphone className="h-5 w-5" /> Android</span>
              <span className="flex items-center gap-2"><Monitor className="h-5 w-5" /> Desktop</span>
            </div>
          </div>
          <div className="relative mx-auto flex h-[480px] w-full max-w-[460px] justify-center">
            <div className="absolute right-0 top-12 w-[200px] rotate-6 sm:w-[220px]"><ReaderPhone /></div>
            <div className="absolute left-0 top-0 w-[240px] -rotate-3 sm:left-4 sm:w-[260px]"><HomePhone /></div>
          </div>
        </div>
      </section>

      {/* Explore */}
      <section id="explore" className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-display text-4xl font-bold text-maroon sm:text-5xl">Explore the BibleNOW Experience</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <a key={f.title} href="#explore" className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-2xl shadow-lg">
                <img src={f.img} alt={f.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-maroon via-maroon/70 to-transparent" />
                {f.live && <LiveBadge className="absolute left-6 top-5" />}
                <div className="relative p-6 text-maroon-foreground">
                  <h3 className="font-display text-4xl font-bold">{f.title}</h3>
                  <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
                    <p className="text-[15px] leading-snug opacity-90">{f.text}</p>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-background text-maroon"><ArrowRight className="h-4 w-4" /></span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Everywhere */}
      <section className="overflow-hidden text-maroon-foreground" style={{ background: "var(--gradient-maroon)" }}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-14 sm:px-6 lg:grid-cols-2">
          <div className="pb-14">
            <h2 className="font-display text-5xl font-bold leading-tight sm:text-6xl">Take Your Faith Everywhere.</h2>
            <p className="mt-5 max-w-md text-xl leading-relaxed opacity-90">
              Join a growing community of believers who are reading, worshiping, learning, and building together on BibleNOW.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <StoreBadge icon={<Apple className="h-8 w-8" />} small="Download on the" big="App Store" />
              <StoreBadge icon={<Play className="h-7 w-7 fill-current text-gold" />} small="GET IT ON" big="Google Play" />
            </div>
          </div>
          <div className="relative mx-auto h-[380px] w-full max-w-[480px]">
            <div className="absolute right-0 top-10 w-[210px] rotate-6"><CoursesPhone /></div>
            <div className="absolute left-0 top-0 w-[250px] -rotate-3"><CommunityPhone /></div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 sm:divide-x sm:divide-border">
          {[
            { icon: Users, t: "A Faith-Focused Community", d: "Real people. Real faith." },
            { icon: ShieldCheck, t: "Built for Believers", d: "Safe, positive, and purpose-driven." },
            { icon: MonitorSmartphone, t: "On Any Device", d: "Mobile, tablet, or desktop." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex flex-col items-center px-4 text-center">
              <Icon className="h-10 w-10 text-gold" strokeWidth={1.5} />
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} BibleNOW · biblenow.io
      </footer>
    </div>
  );
}

function LiveBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded bg-live px-2 py-0.5 text-xs font-bold text-maroon-foreground ${className}`}>
      <Play className="h-3 w-3 fill-current" /> LIVE
    </span>
  );
}

function StoreBadge({ icon, small, big }: { icon: ReactNode; small: string; big: string }) {
  return (
    <a href="#top" className="flex items-center gap-3 rounded-xl border border-maroon-foreground/40 bg-foreground px-5 py-2.5 hover:opacity-90">
      {icon}
      <span className="leading-tight">
        <span className="block text-[11px]">{small}</span>
        <span className="block text-2xl font-semibold">{big}</span>
      </span>
    </a>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[2.6rem] bg-linear-to-b from-muted-foreground/60 to-foreground/80 p-[6px] shadow-2xl">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[2.2rem] bg-background">
        <div className="flex items-center justify-between px-6 pt-3 text-[10px] font-semibold">
          <span>9:41</span>
          <span className="h-5 w-20 rounded-full bg-foreground" />
          <span>●●●</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function HomePhone() {
  return (
    <Phone>
      <div className="flex items-center justify-between px-4 py-3">
        <Menu className="h-4 w-4" />
        <span className="font-semibold text-maroon">BibleNOW</span>
        <User className="h-4 w-4" />
      </div>
      <div className="relative mx-3 h-36 overflow-hidden rounded-xl">
        <img src={live.url} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-maroon/90 to-transparent" />
        <LiveBadge className="absolute left-2 top-2 text-[9px]" />
        <div className="absolute bottom-2 left-3 text-maroon-foreground">
          <p className="text-sm font-semibold">Sunday Worship</p>
          <p className="text-xs">Live Now</p>
        </div>
        <span className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-live text-maroon-foreground"><Play className="h-3 w-3 fill-current" /></span>
      </div>
      <div className="grid grid-cols-2 gap-2 p-3">
        {[{ i: BookOpen, t: "Read" }, { i: Users, t: "Social" }, { i: GraduationCap, t: "Learn" }, { i: Video, t: "Live" }].map(({ i: I, t }) => (
          <div key={t} className="flex flex-col items-center gap-1 rounded-xl border border-border py-4 text-xs font-medium shadow-sm">
            <I className="h-5 w-5 text-gold" /> {t}
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-border py-3 text-muted-foreground">
        <Home className="h-4 w-4 text-gold" /><Bookmark className="h-4 w-4" /><Heart className="h-4 w-4" /><User className="h-4 w-4" />
      </div>
    </Phone>
  );
}

function ReaderPhone() {
  return (
    <Phone>
      <div className="px-4 py-3">
        <p className="font-display text-lg font-bold">John 1</p>
        <div className="mt-2 flex justify-end gap-3 text-muted-foreground"><span className="text-xs">Aa</span><Headphones className="h-3.5 w-3.5" /><Bookmark className="h-3.5 w-3.5" /></div>
        <p className="mt-3 font-display text-[13px] leading-relaxed">
          1 In the beginning <mark className="bg-highlight">was the Word, and the Word was with God, and the Word was God.</mark>
        </p>
        <p className="mt-3 font-display text-[13px] leading-relaxed">2 He was in the beginning with God.</p>
      </div>
    </Phone>
  );
}

function CommunityPhone() {
  return (
    <Phone>
      <div className="flex items-center justify-between px-4 py-3">
        <Menu className="h-4 w-4" />
        <span className="font-semibold text-maroon">BibleNOW</span>
        <Search className="h-4 w-4" />
      </div>
      <p className="mx-4 border-b-2 border-gold pb-1 text-xs font-semibold text-maroon w-fit">Community</p>
      <div className="p-4 text-foreground">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-full bg-gold/40" />
          <div><p className="text-[11px] font-semibold">FaithNetwork</p><p className="text-[9px] text-muted-foreground">2h ago</p></div>
        </div>
        <p className="mt-3 text-sm">Today's reminder: God is still working. 🙏</p>
        <img src={sunset.url} alt="" loading="lazy" className="mt-3 h-24 w-full rounded-lg object-cover" />
        <div className="mt-3 flex gap-4 text-xs">
          <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5 fill-live text-live" /> 248</span>
          <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" /> 36</span>
        </div>
      </div>
    </Phone>
  );
}

function CoursesPhone() {
  return (
    <Phone>
      <div className="flex items-center gap-2 px-4 py-3 text-foreground">
        <ChevronLeft className="h-4 w-4" /><span className="mx-auto text-sm font-semibold text-maroon">Courses</span>
      </div>
      <div className="relative mx-3 h-36 overflow-hidden rounded-xl">
        <img src={sunset.url} alt="" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-maroon/40" />
        <div className="absolute left-3 top-3 text-maroon-foreground">
          <p className="text-sm font-semibold leading-tight">Understanding<br />The Gospels</p>
          <p className="mt-1 text-[10px]">8 Lessons</p>
        </div>
        <span className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-background text-maroon"><Play className="h-3 w-3 fill-current" /></span>
      </div>
      <img src={hero.url} alt="" loading="lazy" className="mx-3 mt-3 h-24 w-[calc(100%-1.5rem)] rounded-xl object-cover" />
    </Phone>
  );
}
