import { createFileRoute } from "@tanstack/react-router";
import edgeAiImage from "@/assets/edge-ai.jpg";
import techSolutionsImage from "@/assets/tech-solutions.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const tickerItems = [
  { label: "DUOT: $4.82", trend: "+2.4%" },
  { label: "Market Cap: $34.2M" },
  { label: "Edge Nodes: 480+" },
  { label: "Uptime: 99.99%" },
  { label: "Q4 Revenue: $7.4M" },
];

const capabilities = [
  {
    n: "01.",
    title: "Turnkey Deployment",
    body: "Rapid scaling from site selection to commissioned hardware in under twelve weeks.",
  },
  {
    n: "02.",
    title: "Predictive Operations",
    body: "Proprietary AI monitoring ensures continuous uptime for latency-critical workloads.",
  },
  {
    n: "03.",
    title: "Edge Localization",
    body: "High-density compute placed at the point of data generation, from urban cores to remote sites.",
  },
];

const news = [
  {
    title: "Duos Edge AI Secures $24M Modular Infrastructure Contract",
    date: "Feb 14, 2025",
  },
  {
    title: "Q4 2024 Earnings Call: Record Growth in Infrastructure Vertical",
    date: "Jan 28, 2025",
  },
  {
    title: "Duos Technology Solutions Expands Federal Deployment Footprint",
    date: "Dec 09, 2024",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Masthead */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="/" className="flex items-baseline gap-2">
            <span className="text-xl font-bold tracking-tighter">DUOS</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:inline">
              Technologies Group
            </span>
          </a>
          <div className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-widest md:flex">
            <a href="#solutions" className="transition-colors hover:text-accent">
              Solutions
            </a>
            <a href="#investors" className="font-bold text-accent transition-colors">
              Investor Relations
            </a>
            <a href="#news" className="transition-colors hover:text-accent">
              News
            </a>
            <a href="#careers" className="transition-colors hover:text-accent">
              Careers
            </a>
            <button
              type="button"
              className="bg-foreground px-4 py-2 text-background transition-colors hover:bg-accent"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-7xl border-x border-border px-6 pb-16 pt-24">
          <div className="animate-entry">
            <span className="mb-6 block font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              Public Listing — NASDAQ: DUOT
            </span>
            <h1 className="mb-12 text-balance text-5xl font-bold leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              The physical architecture of{" "}
              <span className="text-muted-foreground/40">intelligence.</span>
            </h1>
            <div className="grid gap-8 md:grid-cols-12 md:gap-12">
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:col-start-7 md:col-span-6 md:text-xl">
                Duos Technologies Group integrates large-scale data center operations
                with edge AI infrastructure — providing a unified backbone for the next
                era of industrial compute through two specialized operating companies.
              </p>
            </div>
          </div>
        </section>

        {/* Investor / credibility ticker */}
        <section
          id="investors"
          className="overflow-hidden border-y border-border bg-foreground text-background"
        >
          <div className="flex w-max animate-marquee whitespace-nowrap py-4 font-mono text-[11px] uppercase tracking-widest">
            {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
              <div key={i} className="flex items-center gap-12 px-6">
                <span>
                  {item.label}
                  {item.trend ? (
                    <span className="ml-2 text-emerald-400">{item.trend}</span>
                  ) : null}
                </span>
                <span className="text-background/30">/</span>
              </div>
            ))}
          </div>
        </section>

        {/* Brand architecture: split diptych */}
        <section id="solutions" className="grid border-b border-border md:grid-cols-2">
          <article className="group relative cursor-pointer border-b border-border p-12 transition-colors hover:bg-surface md:border-b-0 md:border-r md:p-24">
            <div className="mb-16">
              <span className="mb-4 block font-mono text-[10px] uppercase tracking-widest text-accent">
                Subsidiary 01
              </span>
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Duos Edge AI
              </h2>
              <p className="mb-8 max-w-sm text-muted-foreground">
                Modular data center platforms and edge compute clusters engineered
                for latency-critical AI workloads and harsh industrial environments.
              </p>
              <span className="flex w-fit items-center gap-2 border-b border-foreground pb-1 font-mono text-[10px] uppercase tracking-widest transition-all group-hover:gap-4">
                Explore Platforms →
              </span>
            </div>
            <img
              src={edgeAiImage}
              alt="Modular edge data center infrastructure"
              width={1280}
              height={960}
              loading="lazy"
              className="aspect-video w-full rounded object-cover outline outline-1 -outline-offset-1 outline-black/5"
            />
          </article>

          <article className="group relative cursor-pointer p-12 transition-colors hover:bg-surface md:p-24">
            <div className="mb-16">
              <span className="mb-4 block font-mono text-[10px] uppercase tracking-widest text-accent">
                Subsidiary 02
              </span>
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Duos Technology Solutions
              </h2>
              <p className="mb-8 max-w-sm text-muted-foreground">
                End-to-end data center deployment, strategic sourcing, and
                specialized engineering services for enterprise and government clients.
              </p>
              <span className="flex w-fit items-center gap-2 border-b border-foreground pb-1 font-mono text-[10px] uppercase tracking-widest transition-all group-hover:gap-4">
                View Services →
              </span>
            </div>
            <img
              src={techSolutionsImage}
              alt="Enterprise data center deployment"
              width={1280}
              height={960}
              loading="lazy"
              className="aspect-video w-full rounded object-cover outline outline-1 -outline-offset-1 outline-black/5"
            />
          </article>
        </section>

        {/* Capabilities */}
        <section className="mx-auto max-w-7xl border-x border-border px-6 py-24">
          <div className="mb-16 flex items-end justify-between gap-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Core Capabilities
            </h3>
            <div className="hidden h-px w-1/3 bg-border sm:block" />
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            {capabilities.map((c) => (
              <div key={c.n} className="space-y-4">
                <span className="font-mono text-sm text-accent">{c.n}</span>
                <h4 className="text-xl font-bold">{c.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* News */}
        <section id="news" className="border-y border-border">
          <div className="mx-auto flex max-w-7xl flex-col gap-12 border-x border-border px-6 py-12 md:flex-row md:items-baseline">
            <h3 className="shrink-0 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Latest News
            </h3>
            <div className="flex w-full flex-col gap-6">
              {news.map((n) => (
                <a
                  key={n.title}
                  href="#"
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-b border-border pb-4 transition-colors hover:border-accent"
                >
                  <span className="min-w-0 text-base font-medium group-hover:text-accent md:text-lg">
                    {n.title}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] uppercase text-muted-foreground">
                    {n.date}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="careers" className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl border-x border-border px-6 py-16">
          <div className="mb-16 grid grid-cols-2 gap-12 md:grid-cols-4">
            <div className="col-span-2">
              <div className="mb-4 text-2xl font-bold tracking-tighter">DUOS</div>
              <p className="max-w-xs text-sm text-muted-foreground">
                The physical backbone for autonomous intelligence. Duos Technologies
                Group, Inc. — NASDAQ Listed.
              </p>
            </div>
            <div className="space-y-4">
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-accent">
                Company
              </h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">About</a></li>
                <li><a href="#" className="hover:underline">Leadership</a></li>
                <li><a href="#" className="hover:underline">Careers</a></li>
                <li><a href="#" className="hover:underline">Contact</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-accent">
                Governance
              </h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Investor Relations</a></li>
                <li><a href="#" className="hover:underline">SEC Filings</a></li>
                <li><a href="#" className="hover:underline">Ethics & Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 border-t border-border pt-8 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground md:flex-row">
            <span>© 2025 Duos Technologies Group, Inc.</span>
            <div className="flex gap-6">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
