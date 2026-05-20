import HeroSection from "./components/HeroSection";

type Story = {
  headline: string;
  lead: string;
  body: string;
  whyItMatters: string | null;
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
        headline: "Sudan's Civil War Enters Year Three With No Exit in Sight",
        lead: "Three years into Sudan's civil war, neither the military nor the paramilitary RSF has achieved a decisive victory — and the window for a negotiated end is closing fast.",
        body: `The numbers are staggering and still climbing. More than 10 million Sudanese have been displaced since fighting broke out in April 2023 between the Sudanese Armed Forces and the Rapid Support Forces — a paramilitary group that grew out of the Janjaweed militias responsible for the Darfur atrocities two decades ago. Aid agencies now describe famine conditions across Darfur and Kordofan. The UN calls it the world's largest displacement crisis. You'd be forgiven for not knowing that, because the world has largely looked away.

How we got here matters. The RSF didn't emerge from nowhere. It was cultivated by Sudan's former autocrat Omar al-Bashir as a counterweight to the regular army, then co-opted by General Mohamed Hamdan Dagalo — known as Hemeti — who turned it into a profitable private force with fingers in gold mining and regional mercenary markets. When the transitional government that replaced Bashir after his 2019 ouster tried to integrate the RSF into the regular military, Hemeti refused, and the two sides went to war.

The international response has been disjointed at best. The African Union, the Arab League, and Western governments have all issued statements and convened talks in Geneva and Jeddah. None of it has held. Part of the problem is that the outside parties with the most leverage — the UAE, Egypt, Saudi Arabia — each have their own preferred outcome and have been quietly fueling different sides.

Here's the uncomfortable truth: Sudan has no oil wealth to attract serious outside intervention, no strategic chokepoint that makes Western governments lose sleep, and no telegenic storyline that sustains media attention. That combination — high suffering, low strategic interest — is historically the most dangerous formula. It's how the first Darfur crisis became a slow-motion catastrophe that the world called "genocide" and then mostly ignored.`,
        whyItMatters:
          "A prolonged collapse in Sudan reshapes migration patterns across the Sahel and creates a vacuum that regional powers and armed groups are already racing to fill.",
        sources: ["Reuters", "BBC", "The Guardian"],
      },
      {
        headline: "China Tightens Its Grip on Southeast Asia as U.S. Tariffs Bite",
        lead: "A Beijing summit this week produced trade and infrastructure deals worth hundreds of billions of dollars — a quiet but consequential deepening of China's regional dominance.",
        body: `Five Southeast Asian nations signed new agreements with China at a summit in Beijing this week, covering ports, railways, digital infrastructure, and preferential trade terms. The deals expand the already-extensive Belt and Road footprint across Vietnam, Malaysia, Indonesia, Thailand, and the Philippines. The timing — with U.S. tariffs on Chinese goods still punishing cross-Pacific supply chains — is not accidental.

This is how Chinese economic statecraft works. It doesn't make grand strategic pronouncements. It shows up with money, engineers, and long loan terms, and it builds things. Whether those things are built well, and on what terms, is a separate conversation — but the presence is real and durable in a way that American diplomatic engagement in the region often isn't.

The countries in question are in an uncomfortable position that they've learned to manage with some sophistication. None of them trust China. Vietnam fought a border war with it in 1979. The Philippines has active territorial disputes in the South China Sea. They all watch Beijing's behavior in Taiwan and Tibet with varying degrees of alarm. But they also need investment, infrastructure, and access to the Chinese market. So they take the deals and try to balance them with security agreements and trade relationships elsewhere.

The strategic problem for Washington is that it keeps offering security guarantees and asking for alignment, while China offers infrastructure and asks for access. In the near term, infrastructure tends to win. The Biden administration's attempts to build an alternative — through PGII, through the Indo-Pacific Economic Framework — got some traction, but nothing at the scale or speed China deploys. The Trump administration has shown even less appetite for that kind of sustained multilateral economic engagement.`,
        whyItMatters:
          "Economic relationships in Southeast Asia are hardening in ways that will constrain U.S. options in the region for a generation, regardless of what happens on security.",
        sources: ["FT", "Reuters", "Nikkei Asia"],
      },
    ],
  },
  {
    id: "business",
    label: "Business",
    stories: [
      {
        headline: "OpenAI Raises $40 Billion at a $300 Billion Valuation",
        lead: "OpenAI just raised $40 billion at a $300 billion valuation — the largest private fundraise in history, for a company that is still burning cash on a scale that should make anyone pause.",
        body: `The round was led by SoftBank, which put in $30 billion, with the remainder from a group of other investors. It values OpenAI at $300 billion post-money — more than Goldman Sachs, more than Nike, more than most companies that have been generating actual profits for decades. For context, OpenAI's annual revenue run rate is roughly $12 billion. The implied multiple is around 25x revenue, for a company with rapidly growing but structurally uncertain economics.

Let's be honest about what's being priced in here. This isn't a bet on ChatGPT's current subscription revenue. It's a bet that OpenAI wins the foundational model race, that its technology becomes the default infrastructure for the AI-enabled economy, and that the margins eventually look like a platform business rather than a compute-intensive service. Those things might be true. They also might not be. The honest answer is that nobody knows.

What the round does buy is time and breathing room. Running frontier AI models requires enormous compute expenditure — OpenAI reportedly spent over $7 billion on infrastructure in 2024 alone. Without continued capital infusions, the company couldn't maintain its position at the frontier. With $40 billion in new money, it can fund operations and infrastructure well into the late 2020s, even at its current burn rate.

The competitive context matters too. Google, Meta, and xAI are all spending aggressively on model development. Anthropic recently raised $7 billion. The race is expensive, and the prize is potentially enormous — but it's genuinely not clear that there's room for more than one or two durable winners. OpenAI is betting that its head start, brand recognition, and distribution partnerships (particularly with Microsoft) are defensible advantages. That's a reasonable argument. It's also exactly what every company in every technology race believes about itself right before the market consolidates.`,
        whyItMatters:
          "When the world's most expensive startup is still losing money, investors are making a long bet on platform lock-in — and that bet will eventually be tested against real economics.",
        sources: ["FT", "WSJ", "Bloomberg"],
      },
      {
        headline: "Europe's Carmakers Are in Trouble, and It's Not Just About EVs",
        lead: "Volkswagen, Stellantis, and Renault all reported steep profit declines this quarter — and the industry's preferred explanation, the EV transition, is only part of the story.",
        body: `The numbers are bad. Volkswagen's operating profit fell sharply year-over-year. Stellantis, the Fiat-Chrysler-Peugeot conglomerate, posted its worst quarter in years and is now in a public dispute with its largest shareholder. Renault fared slightly better but still cut its guidance. The CEOs offered variations on the same explanation: the EV transition is proving slower and more expensive than expected, and demand in Europe has softened.

That's true, but it's a convenient framing that understates the deeper problem. The real issue is that Chinese automakers — BYD in particular — have cracked the formula for making a good electric vehicle at a price point that European manufacturers simply can't match. BYD's basic EV lineup starts around 15,000 euros in markets where it's available. A comparable Volkswagen or Renault product costs significantly more. The cost advantage comes from vertically integrated battery production, lower labor costs, and a domestic market that let them scale production while Western manufacturers were still deliberating about electrification timelines.

The EU tried to address this with tariffs on Chinese EVs, implemented last year. The tariffs have had some effect, but they've also drawn retaliatory measures on European exports to China — which matters a great deal to companies like BMW and Mercedes that generate significant revenue in the Chinese market.

What this quarter's results really signal is that European auto manufacturing is entering a structural adjustment, not a cyclical dip. Some plants will close. Workforce reductions will continue. The question isn't whether the European car industry survives — it almost certainly does in some form — but what it looks like on the other side, and which brands and governments manage the transition with the least social disruption.`,
        whyItMatters:
          "The European auto sector employs millions of people and sits at the center of German, French, and Italian political economy — a structural decline here is as much a governance crisis as a business one.",
        sources: ["Reuters", "FT", "Der Spiegel"],
      },
    ],
  },
  {
    id: "politics",
    label: "Politics",
    stories: [
      {
        headline: "Senate Passes Budget Bill That Cuts Medicaid and Extends Tax Cuts",
        lead: "The Senate passed a sweeping fiscal package along party lines that extends the 2017 tax cuts, increases border spending, and makes the deepest cuts to Medicaid in the program's history.",
        body: `The bill passed 51-49, with no Democratic support and one Republican dissent. It now moves to a House conference, where competing priorities — the House passed its own version with different Medicaid parameters — will need to be resolved before anything reaches the president's desk. That conference negotiation could take weeks or collapse entirely, but the Senate vote is a meaningful signal of where Republican priorities sit.

The tax cut extension is the most expensive piece. The 2017 Tax Cuts and Jobs Act lowered individual and corporate rates significantly; letting it expire, as it was scheduled to do, would have amounted to the largest tax increase in decades. The Senate bill makes the cuts permanent, at a cost of roughly $4 trillion in additional debt over the next decade, per the Congressional Budget Office.

The Medicaid cuts are the provision that deserves the most scrutiny. The bill introduces new work requirements for able-bodied adults without dependents, caps federal matching funds to states, and eliminates several eligibility expansions made during the COVID era. The CBO estimates the changes would reduce Medicaid enrollment by around 8 million people over ten years. Proponents frame this as efficiency and work incentives. What it actually means, concretely, is that millions of low-income Americans would lose health coverage — some because they can't satisfy work requirements due to caregiving or health limitations, others because states would face fiscal pressure to tighten eligibility.

The politics are complicated. Several Republican senators from states with large Medicaid populations quietly expressed concerns during negotiations. They voted yes anyway. The calculation: the political cost of being seen as blocking the tax cuts was higher than the political cost of the Medicaid changes, which are diffuse, delayed, and easy to explain away.`,
        whyItMatters:
          "If it becomes law, this bill will be the most consequential shift in federal social spending in two decades — and the Medicaid provisions will be felt in hospital emergency rooms, not just policy papers.",
        sources: ["AP", "Politico", "NYT"],
      },
      {
        headline: "France's National Rally Wins Regional Majorities for the First Time",
        lead: "Marine Le Pen's National Rally party won control of four regional councils this weekend — the far-right's strongest regional showing in French history, and a genuinely new kind of threat to the establishment.",
        body: `The results were decisive. NR won outright majorities in Hauts-de-France, Provence-Alpes-Côte d'Azur, and two other regions, and came close in several others. The governing centrist and center-right parties split the vote enough to hand NR clean wins in races that would have been unthinkable five years ago. Turnout was notably lower among urban, younger, and more left-leaning voters — a pattern that benefits NR in most French elections.

The standard explanation is that this is a cost-of-living backlash against Emmanuel Macron. That's true as far as it goes: inflation, energy costs, and pension reform have eroded Macron's approval ratings to historic lows. But the more important shift is cultural and organizational. NR has spent the past decade transforming itself from a fringe nationalist party into something that looks, at least superficially, like a conventional governing party. It has recruited local candidates, built ward-level infrastructure, and moderated its rhetoric on EU membership and the euro without changing its core platform on immigration and national identity.

Regional governance matters in France. Regional councils control significant budgets for transport, education, and economic development. More importantly, they provide a platform — and crucially, a record — that NR has never had at this level. Running a region competently, or at least without obvious scandal, is the next step in the normalization strategy that has defined the Le Pen project since Marine took over from her father.

The 2027 presidential election is already structurally different because of these results. Marine Le Pen is currently under a court ruling that could bar her from running, pending appeal — but even if she can't, NR now has enough regional infrastructure and electoral credibility that another candidate could mount a serious campaign.`,
        whyItMatters:
          "Regional wins give France's far-right a governing track record and a talent pipeline — both of which they've conspicuously lacked, and both of which matter enormously heading into 2027.",
        sources: ["Le Monde", "Reuters", "BBC"],
      },
    ],
  },
  {
    id: "culture",
    label: "Culture",
    stories: [
      {
        headline: "The Personal Essay Is Outselling the Debut Novel",
        lead: "A wave of debut essay collections is drawing large audiences and critical acclaim — and the personal essay, long considered a niche form, is quietly having its biggest commercial moment in decades.",
        body: `Publishers report that several debut essay collections have significantly outpaced their projected sales in the past eighteen months. The pattern is consistent enough that it's not a fluke: readers are choosing voice-driven, first-person nonfiction at rates that are surprising the industry. Many of the writers involved are under 35, published first on Substack or in literary magazines, and are writing in a mode that feels less like traditional literary journalism and more like an extended, rigorous version of the kind of thinking you'd do privately at 2 a.m.

There's a structural reason for this. The Substack era trained a generation of readers to expect a direct, intimate relationship with a writer's thinking — unmediated by editorial hedging or institutional voice. Essay collections, at their best, offer that same quality in a more sustained and crafted form. You're getting someone's actual mind at work, not their polished conclusions. Readers who found that in newsletters are now seeking it in books.

There's also something more interesting going on culturally. The essay thrives in periods of genuine uncertainty — moments when the culture is trying to think through something it can't yet name or resolve. Fiction demands plot, which demands resolution, which requires a kind of confidence about how things unfold. Essays can hold ambivalence. They can circle a problem without answering it. Right now, there's a lot that feels unresolved — politically, socially, about technology, about what kind of world we're actually building. The essay form is better suited to that condition than the novel is.

The writers who are breaking through tend to share certain qualities: intellectual seriousness, willingness to be wrong on the page, a distrust of easy conclusions, and a sentence-level commitment to precision. Those are not qualities that make for viral content, which makes the commercial success all the more striking.`,
        whyItMatters:
          "When a culture reaches for the essay, it's usually trying to think through something it can't yet name — pay attention to what these writers are circling.",
        sources: ["The Atlantic", "NYT Books", "The Believer"],
      },
      {
        headline: "Hollywood's Summer Slate Is Almost Entirely Sequels",
        lead: "Of the 22 wide-release films scheduled between May and August, 17 are sequels, reboots, or franchise extensions — a ratio that reflects something structural about the film industry, not just a bad creative year.",
        body: `The lineup is what it is: sequels to franchises that have already produced sequels to sequels, reboots of properties that were themselves reboots, and a handful of original films positioned in the shoulder weeks when studios expect lower competition. The major studios will tell you this is what audiences want, and they have box office data to support the claim — franchise films reliably outperform originals on opening weekends. What the data doesn't capture is cumulative fatigue, which tends to show up slowly and then suddenly.

The economics that drove Hollywood here are real and worth understanding. Streaming changed the theatrical calculus dramatically. When a film doesn't perform theatrically, it used to simply fail and disappear. Now it's a streaming asset that can generate value for years. That changes the risk calculus: studios are more willing to greenlight expensive franchise films, because the downside is lower, but also more reluctant to greenlight mid-budget originals, because those films — the ones that used to be the industry's creative engine — don't have the same streaming upside.

The result is a hollowing-out of the middle. You still get prestige dramas and serious films, but they're produced by streamers for awards season, not by studios for wide theatrical release. And you get an enormous volume of franchise content, much of which is technically competent and emotionally inert. The craft is often excellent. The ambition is often absent.

The interesting question is where the creative energy goes when the studio system stops being a viable path for certain kinds of filmmakers. Some of it goes to television. Some goes to streamers. Some — more than people realize — is going to the kind of micro-budget independent filmmaking that the internet now makes financially viable in ways it wasn't before. The interesting work is still being made. It's just increasingly outside the system that gets the summer release dates.`,
        whyItMatters:
          "When an industry's risk calculus points entirely toward repetition, creativity migrates — and the places it migrates to now are worth paying attention to.",
        sources: ["Variety", "The Hollywood Reporter", "IndieWire"],
      },
    ],
  },
];

function StoryCard({ story }: { story: Story }) {
  return (
    <article className="pt-16 pb-16 border-b border-rule last:border-b-0">
      <h3 className="font-serif text-[2rem] md:text-[2.5rem] font-bold leading-tight text-ink mb-5">
        {story.headline}
      </h3>
      <p className="font-sans text-xl leading-relaxed text-ink/90 italic mb-7">
        {story.lead}
      </p>
      <div className="mb-7">
        {story.body.split("\n\n").map((para, i) => (
          <p
            key={i}
            className="font-sans text-[18px] leading-[1.75] text-ink/80 mb-5 last:mb-0"
          >
            {para}
          </p>
        ))}
      </div>
      {story.whyItMatters && (
        <p className="font-sans text-base leading-relaxed text-ink mb-5">
          <span className="font-semibold">Why it matters: </span>
          <em>{story.whyItMatters}</em>
        </p>
      )}
      <p className="font-sans text-xs text-muted tracking-wide">
        Sources: {story.sources.join(" · ")}
      </p>
    </article>
  );
}

function NewsSection({ section }: { section: Section }) {
  return (
    <section className="mb-20" id={section.id}>
      <div className="flex items-center gap-4 mb-2">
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
