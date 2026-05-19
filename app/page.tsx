import HeroSection from "./components/HeroSection";

type Story = {
  headline: string;
  summary: string;
  whyItMatters: string;
  sources: string[];
};

type Section = {
  id: string;
  label: string;
  stories: Story[];
};

const sections: Section[] = [
  {
    id: "world",
    label: "World",
    stories: [
      {
        headline: "Sudan's civil war enters its third year with no end in sight",
        summary:
          "Fighting between the Sudanese Armed Forces and the Rapid Support Forces has displaced over 10 million people, making it the world's largest displacement crisis. Aid agencies warn that famine conditions are spreading across Darfur and Kordofan.",
        whyItMatters:
          "The scale of suffering has outpaced international attention. A prolonged conflict here reshapes migration flows across the entire Sahel.",
        sources: ["Reuters", "BBC", "The Guardian"],
      },
      {
        headline:
          "China and Southeast Asia deepen trade ties as U.S. tariffs bite",
        summary:
          "A summit in Beijing this week produced new infrastructure agreements between China and five ASEAN nations. The deals come as U.S. tariffs on Chinese goods continue to push supply chains southward into Vietnam, Thailand, and Malaysia.",
        whyItMatters:
          "Economic gravity is shifting. The countries caught in between are quietly repositioning — and the U.S. is noticing.",
        sources: ["FT", "Reuters", "Nikkei Asia"],
      },
    ],
  },
  {
    id: "business",
    label: "Business",
    stories: [
      {
        headline: "OpenAI raises $40 billion at a $300 billion valuation",
        summary:
          "The funding round, led by SoftBank, is the largest in startup history. It gives OpenAI a longer runway to compete with Google and Meta on frontier AI models, though the company remains unprofitable by a wide margin.",
        whyItMatters:
          "This is less a vote of confidence in OpenAI specifically than a bet that whoever wins the AI race wins everything. The numbers are getting hard to justify on fundamentals alone.",
        sources: ["FT", "WSJ", "Bloomberg"],
      },
      {
        headline: "European carmakers face an existential quarter",
        summary:
          "Volkswagen, Stellantis, and Renault all reported steep profit declines this week, squeezed by slowing EV demand in Europe, Chinese competition, and the end of pandemic-era pricing power. Layoffs across the sector are accelerating.",
        whyItMatters:
          "The European auto industry employs millions and underpins entire regional economies. A structural decline here isn't just a business story — it's a political one.",
        sources: ["Reuters", "FT", "Der Spiegel"],
      },
    ],
  },
  {
    id: "politics",
    label: "Politics",
    stories: [
      {
        headline: "Senate passes sweeping budget bill along party lines",
        summary:
          "The legislation extends the 2017 tax cuts, adds new spending on border enforcement, and makes significant cuts to Medicaid. It now heads to a House that has its own competing version, setting up weeks of negotiation.",
        whyItMatters:
          "Whoever prevails in conference committee will shape federal fiscal policy for the next decade. The Medicaid cuts are the biggest flashpoint — they affect tens of millions of Americans.",
        sources: ["AP", "Politico", "NYT"],
      },
      {
        headline: "France's far-right makes gains in regional elections",
        summary:
          "Marine Le Pen's National Rally party won majorities in four regional councils, its strongest regional showing ever. The results come amid a broader cost-of-living backlash against President Macron's centrist coalition.",
        whyItMatters:
          "Regional control gives the far-right a governing track record to campaign on — and a platform they've never had before.",
        sources: ["Le Monde", "Reuters", "BBC"],
      },
    ],
  },
  {
    id: "culture",
    label: "Culture",
    stories: [
      {
        headline: "A new generation of writers is remaking the literary essay",
        summary:
          "A wave of debut essay collections — many by writers under 35 — is drawing large audiences and critical acclaim. Publishers report that the personal essay, long considered a niche form, is outselling many debut novels.",
        whyItMatters:
          "When a culture reaches for the essay, it's usually trying to think through something it can't yet name. Pay attention to what these writers are circling.",
        sources: ["The Atlantic", "NYT Books", "The Believer"],
      },
      {
        headline:
          "Hollywood's summer slate is quietly dominated by sequels to sequels",
        summary:
          "Of the 22 wide-release films scheduled between May and August, 17 are sequels, reboots, or franchise extensions. Studios cite streaming economics and risk aversion, but audience fatigue is becoming measurable at the box office.",
        whyItMatters:
          "When the risk calculus of an entire industry points toward repetition, creativity doesn't disappear — it migrates. Watch what's getting made outside the studio system.",
        sources: ["Variety", "The Hollywood Reporter", "IndieWire"],
      },
    ],
  },
];

function StoryCard({ story }: { story: Story }) {
  return (
    <article className="py-10 border-b border-rule last:border-b-0">
      <h3 className="font-serif text-3xl md:text-4xl font-bold leading-tight text-ink mb-4">
        {story.headline}
      </h3>
      <p className="font-sans text-base md:text-[17px] leading-relaxed text-ink/80 mb-4">
        {story.summary}
      </p>
      <p className="font-sans text-base md:text-[17px] leading-relaxed text-ink mb-4">
        <span className="font-semibold not-italic">Why it matters: </span>
        <em>{story.whyItMatters}</em>
      </p>
      <p className="font-sans text-xs text-muted tracking-wide">
        Sources: {story.sources.join(" · ")}
      </p>
    </article>
  );
}

function NewsSection({ section }: { section: Section }) {
  return (
    <section className="mb-16" id={section.id}>
      <div className="flex items-center gap-4 mb-8">
        <span className="font-sans text-xs font-semibold tracking-widest uppercase text-burgundy">
          {section.label}
        </span>
        <div className="flex-1 h-px bg-rule" />
      </div>
      <div>
        {section.stories.map((story, i) => (
          <StoryCard key={i} story={story} />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-paper min-h-screen">
      <HeroSection />

      {/* Masthead */}
      <div id="digest" className="max-w-[700px] mx-auto px-6 pt-16 pb-12">
        <p className="font-sans text-xs font-medium tracking-widest uppercase text-burgundy mb-4">
          Monday, May 19, 2025
        </p>
        <h1 className="font-serif text-8xl md:text-[10rem] font-bold leading-none tracking-tight text-ink mb-3">
          Skim
        </h1>
        <p className="font-sans text-base text-muted">
          Today&apos;s news, honestly.
        </p>
        <div className="mt-10 h-px bg-ink/20" />
      </div>

      {/* Sections */}
      <main className="max-w-[700px] mx-auto px-6 pt-4 pb-24">
        {sections.map((section) => (
          <NewsSection key={section.id} section={section} />
        ))}
      </main>

      {/* Footer */}
      <footer className="border-t border-rule">
        <div className="max-w-[700px] mx-auto px-6 py-16">
          <p className="font-serif text-2xl font-bold text-ink mb-2">
            Get Skim in your inbox.
          </p>
          <p className="font-sans text-sm text-muted mb-6">
            One email. Every weekday morning.
          </p>
          <div className="flex gap-2 mb-10">
            <input
              type="email"
              placeholder="your@email.com"
              className="font-sans text-sm flex-1 px-4 py-3 border border-rule bg-paper text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink/40 rounded-none"
            />
            <button className="font-sans text-sm font-semibold px-6 py-3 bg-ink text-paper hover:bg-burgundy transition-colors rounded-none">
              Subscribe
            </button>
          </div>
          <div className="flex gap-6 items-center">
            <a
              href="#"
              className="font-sans text-xs text-muted hover:text-ink transition-colors"
            >
              About
            </a>
            <a
              href="#"
              className="font-sans text-xs text-muted hover:text-ink transition-colors"
            >
              Archive
            </a>
            <span className="font-sans text-xs text-muted/50">
              © 2025 Skim
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
