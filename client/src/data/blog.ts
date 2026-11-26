export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  metaTitle: string;
  metaDescription: string;
  /** Last real content update (sitemap lastmod + dateModified). */
  updated?: string;
  /** One- or two-sentence answer shown in a box at the top of the post. */
  shortAnswer?: string;
  /** Shown at the end of the post and emitted as FAQPage JSON-LD. */
  faqs?: { q: string; a: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "pool-deck-new-hampshire",
    title: "Building a Pool Deck in New Hampshire: A Planning Guide",
    excerpt:
      "Above-ground pool decks, raised decks beside an in-ground pool, and spa platforms all live through New Hampshire winters with the pool closed and the snow piled on. What to decide before you build: height, decking that stays cool and grippy, the barrier and gate rules, and footings below the frost line.",
    date: "2026-11-26",
    readTime: "8 min read",
    category: "Design & Inspiration",
    metaTitle: "Pool Decks in New Hampshire | Planning Guide | Innovate Deck",
    metaDescription:
      "Planning a pool deck in NH? Above-ground and in-ground pool decks, heat- and slip-resistant decking, barrier and gate rules, frost footings and permits.",
    shortAnswer:
      "A good New Hampshire pool deck sits on footings below the frost line, uses a light-colored capped composite or PVC board that stays cooler and grips when wet, and treats the deck edge as part of the pool barrier: guard height, baluster spacing and a self-closing, self-latching gate. Your town's building inspector signs off on the barrier, so plan it in from the first drawing.",
    faqs: [
      {
        q: "Do I need a permit for a deck around an above-ground pool in New Hampshire?",
        a: "Almost always. A raised pool deck is a structure with stairs and guards, and the pool barrier rules apply to it. New Hampshire enforces its building code through each town, so the permit and inspections come from your local building department. We draw the deck and pull the permit as part of the job.",
      },
      {
        q: "What decking stays coolest around a pool?",
        a: "Lighter colors in capped composite or PVC stay noticeably cooler than dark boards in July sun. PVC boards usually run a little cooler than composite of the same color. Ask to stand on a sample that has been sitting in the sun before you choose.",
      },
      {
        q: "Can the deck be part of the pool fence?",
        a: "Yes, and it often should be. The deck guard, stair gate and any fence that ties into the house become the barrier that keeps young children out of the pool when no one is watching. Height, gaps and gate hardware have to meet the code your town enforces, so we confirm the details with the inspector before we order materials.",
      },
      {
        q: "Will chlorine or salt water damage composite decking?",
        a: "Capped composite and PVC handle splash-out well. Rinse the deck with the hose a few times a season, and use stainless steel fasteners and hardware near a saltwater pool. Bare pressure-treated wood and plain steel fasteners take the most abuse from pool water.",
      },
      {
        q: "When should we build a pool deck in New Hampshire?",
        a: "Design and permit over the winter, then build in spring before the pool opens or right after it closes in the fall. Footings cannot be poured in frozen ground, so a fall build needs to start early enough to get concrete in before the ground freezes.",
      },
    ],
  },
  {
    slug: "deck-repair-or-replace",
    title: "Deck Repair or Replacement? How to Tell Before You Spend",
    excerpt:
      "Soft boards, a wobbly railing and rusty hangers can mean a weekend of repairs or a deck that needs to come down. A deck builder's checklist for New England decks: what to look at, which problems are cosmetic and which are structural, and what drives the repair price.",
    date: "2026-11-26",
    readTime: "8 min read",
    category: "Cost & Planning",
    metaTitle: "Repair or Replace Your Deck? Checklist | Innovate Deck",
    metaDescription:
      "Repair or replace your deck? Check the ledger, posts, footings, joists and railings, see what drives deck repair cost, and when a new deck is the better buy.",
    shortAnswer:
      "Repair when the frame is sound and the trouble is on the surface: worn boards, loose railings, failed stain, a bad stair tread. Replace when the structure is failing: a ledger that is rotting or only nailed to the house, rotten joists or posts, footings that have heaved, or rusted connectors throughout. The frame decides, not the boards.",
    faqs: [
      {
        q: "How do I know if my deck is safe to use?",
        a: "Look for a railing that moves when you push it, boards or stairs that feel soft, rust on joist hangers and bolts, a gap where the deck meets the house, and posts that lean or sit on rotten wood. Any one of these on the structure is a reason to stay off until someone has checked it.",
      },
      {
        q: "What makes deck repair cost more or less?",
        a: "How much of the frame is involved. Swapping boards or tightening a railing is a small job. Once joists, the ledger, posts or footings need work, the decking usually has to come up to reach them, a permit may be needed, and the price climbs quickly. Matching old boards that are no longer made can also push you toward new decking.",
      },
      {
        q: "Can I put new composite boards on my old deck frame?",
        a: "Sometimes. The frame has to be solid, the joist spacing has to suit the new boards (composite often needs closer spacing than old wood decking, especially on a diagonal), and the frame should have years of life left. Putting 25-year boards on a 15-year-old pressure-treated frame is a common and costly mistake.",
      },
      {
        q: "Do I need a permit to repair a deck in Massachusetts?",
        a: "Replacing a few boards usually does not. Structural work (joists, beams, posts, the ledger, footings, stairs or guards) generally does. Rules differ by town, so ask your local building department; we check before every job.",
      },
    ],
  },
  {
    slug: "composite-decking-maine-coast",
    title: "Composite Decks on the Maine Coast: What Holds Up",
    excerpt:
      "Salt spray, heavy snow and a short building season: Southern Maine asks a lot of a deck. How we build composite and PVC decks from Kittery to Portland, from board choice and fasteners to frost footings, snow load and shoreland rules.",
    date: "2026-11-26",
    readTime: "9 min read",
    category: "Materials",
    metaTitle: "Composite Decks on the Maine Coast | Innovate Deck",
    metaDescription:
      "Building a composite deck in coastal Maine? Board choice (TimberTech, Trex, Azek PVC), stainless fasteners, frost footings, snow load and shoreland zoning.",
    shortAnswer:
      "On the Maine coast, choose a capped composite or PVC board in a lighter color, fasten it with stainless steel screws or the manufacturer's hidden clips, and spend the real money on the frame: frost-depth footings, coated or stainless connectors, and a properly flashed ledger. Close to the water, PVC is the safest board choice.",
    faqs: [
      {
        q: "Is composite decking good for coastal Maine?",
        a: "Yes. Capped composite does not rot, needs no staining and shrugs off salt spray far better than pressure-treated or cedar decking. The weak point on coastal decks is usually the hardware, so stainless or heavily coated fasteners and connectors matter as much as the boards.",
      },
      {
        q: "Composite or PVC near the ocean?",
        a: "Both work. PVC boards (Azek is the best-known) contain no wood, so they are the safest choice for decks that take direct spray or stay damp. Capped composite (TimberTech, Trex) costs less and looks more like wood. We help you choose by looking at how exposed the deck really is.",
      },
      {
        q: "How deep do deck footings need to be in Southern Maine?",
        a: "Footings go below the frost line, which in Southern Maine is typically around four feet. Your town's code enforcement officer confirms the requirement for your address and inspects the holes before concrete.",
      },
      {
        q: "Do I need a permit to build a deck near the water in Maine?",
        a: "Usually yes. Beyond the building permit, Maine's shoreland zoning applies to land near the ocean, rivers, wetlands and great ponds, and can limit setbacks and expansion. Check with the town's code enforcement officer early; we prepare the drawings and handle the application.",
      },
      {
        q: "When is the best time to build a deck in Maine?",
        a: "Late spring through fall, once the ground has thawed. Booking design and permits over the winter is how you get a spring start date.",
      },
    ],
  },
  {
    slug: "composite-vs-wood-decking",
    title: "Composite vs Wood Decking: Which Is Right for Your New England Home?",
    excerpt:
      "Choosing between composite and wood decking is one of the biggest decisions you'll make when building a new deck. We break down the pros, cons, costs, and long-term value of each option so you can make the right choice for your home, lifestyle, and budget in the New England climate.",
    date: "2026-03-15",
    readTime: "8 min read",
    category: "Materials",
    metaTitle: "Composite vs Wood Decking in New England | 2026 Comparison Guide | Innovate Deck",
    metaDescription:
      "Composite vs wood decking: which is better for New England homes? Compare Trex, TimberTech, cedar, ipe costs, maintenance, lifespan & ROI. Expert guide from Innovate Deck.",
  },
  {
    slug: "deck-cost-massachusetts-2026",
    title: "How Much Does a Deck Cost in Massachusetts? 2026 Price Guide",
    excerpt:
      "Wondering what a new deck costs in Massachusetts? From budget-friendly pressure-treated builds to premium composite and hardwood installations, we break down the real costs per square foot, including materials, labor, permits, and design. Updated for 2026 pricing across the Greater Boston area.",
    date: "2026-02-28",
    readTime: "10 min read",
    category: "Cost & Planning",
    metaTitle: "Deck Cost in Massachusetts (2026) Per Sq Ft | Innovate Deck",
    metaDescription:
      "What a new deck costs in Massachusetts in 2026: price per square foot for pressure-treated, cedar, composite, PVC and ipe, plus railings, stairs and permits.",
    updated: "2026-11-26",
    shortAnswer:
      "A new deck in Massachusetts typically runs about $45 to $150+ per square foot installed, depending mostly on the decking material, the height of the deck and the railings and stairs. Pressure-treated sits at the low end, composite and PVC in the middle to upper range, and ipe at the top.",
    faqs: [
      {
        q: "What is the cheapest way to build a deck in Massachusetts?",
        a: "A simple, rectangular, low pressure-treated deck with wood railings and one short stair is the least expensive build. Keeping the deck close to the ground avoids tall posts and long stairs, which add cost quickly.",
      },
      {
        q: "Is composite worth the extra cost?",
        a: "For most Massachusetts homeowners who plan to stay, yes. Composite costs more on day one but skips the staining every year or two that wood needs in our climate, and it holds its looks longer.",
      },
      {
        q: "Does a permit add much to the cost?",
        a: "The permit fee itself is usually a small part of the budget. What adds cost is what the permit requires: proper frost-depth footings, a flashed and bolted ledger and code-height guards. Those are things a deck needs anyway.",
      },
      {
        q: "What about repairing an existing deck instead?",
        a: "If the frame is sound, repairs can make sense. See our guide to deciding between deck repair and replacement for what to check first.",
      },
    ],
  },
  {
    slug: "deck-permit-massachusetts",
    title: "Do You Need a Permit to Build a Deck in MA? Permits & Code Guide",
    excerpt:
      "Building a deck in Massachusetts almost always requires a building permit -- but the rules vary by town, deck size, and height. We explain Massachusetts deck permit requirements, what happens if you build without one, the inspection process, and how we handle permitting for every project we build.",
    date: "2026-02-10",
    readTime: "6 min read",
    category: "Permits & Regulations",
    metaTitle: "MA Deck Permits & Building Code (2026) | Innovate Deck",
    metaDescription:
      "Do you need a permit to build or extend a deck in Massachusetts? MA building code basics for decks: footings, ledger, guards, stairs, inspections and fees.",
    updated: "2026-11-26",
    shortAnswer:
      "Yes. Most Massachusetts towns require a building permit for any new deck, for extending an existing deck and for structural repairs. The Massachusetts building code (780 CMR, based on the International Residential Code with state amendments) sets the rules for footings, ledger attachment, guards and stairs, and your local building department reviews the plans and inspects the work.",
    faqs: [
      {
        q: "Do I need a permit to extend my deck in Massachusetts?",
        a: "Yes, in practically every town. An extension is new structure: new footings, new framing and often new stairs and guards. The inspector will usually look at how the new section ties into the old one, so expect questions about the condition of the existing frame and ledger.",
      },
      {
        q: "What building code applies to decks in Massachusetts?",
        a: "The Massachusetts State Building Code, 780 CMR. For houses it adopts the International Residential Code with Massachusetts amendments. Your local building commissioner enforces it and can tell you which details they want on the plans.",
      },
      {
        q: "How high can a deck be before it needs a railing?",
        a: "Guards are required where the walking surface is more than 30 inches above the grade below, measured anywhere within 36 inches of the edge. Residential guards are typically 36 inches tall with openings that will not pass a 4-inch sphere. Confirm the details with your building department.",
      },
      {
        q: "Do I need a permit for a small, low deck?",
        a: "Some towns exempt small freestanding decks that are close to the ground and not attached to the house. Many do not. Call your building department before you build; if you are working with us, we check this for you.",
      },
    ],
  },
  {
    slug: "best-deck-materials-new-england",
    title: "Best Deck Materials for New England and Coastal Weather",
    excerpt:
      "New England's freeze-thaw cycles, heavy snow, intense UV, and coastal salt air put deck materials to the ultimate test. We rank the best decking materials for the region -- from composite brands like Trex and Azek to hardwoods like ipe and cedar -- based on durability, maintenance, appearance, and value.",
    date: "2026-01-22",
    readTime: "9 min read",
    category: "Materials",
    metaTitle: "Best Decking for New England & Coastal Weather | Innovate Deck",
    metaDescription:
      "The best decking for the coastal Northeast: capped composite, PVC, ipe, cedar and pressure-treated ranked for freeze-thaw, snow, salt air and upkeep.",
    updated: "2026-11-26",
    shortAnswer:
      "For most New England decks, capped composite is the best all-round choice. On the coast, where salt spray and constant dampness are the enemy, PVC decking is the safest pick, paired with stainless steel fasteners. Ipe is the best natural wood if you accept occasional oiling or a silver-gray patina.",
    faqs: [
      {
        q: "What is the best decking option for coastal Northeast climates?",
        a: "PVC decking for decks that take direct salt spray or stay damp, and capped composite for most other coastal homes. Either way, use stainless steel screws, hidden fasteners rated for the board, and coated or stainless joist hangers. Hardware fails before good boards do near the ocean.",
      },
      {
        q: "Does composite decking crack in freezing weather?",
        a: "Modern capped composite handles freeze-thaw cycles well. The installation details matter more: correct gapping for the temperature on install day, joist spacing that matches the board, and good drainage under the deck.",
      },
      {
        q: "How long does a wood deck last in New England?",
        a: "Pressure-treated decking typically gives 10 to 15 years with regular staining, cedar 15 to 20, and ipe decades. The framing underneath is usually pressure-treated whatever the decking, so protecting the frame matters for every option.",
      },
      {
        q: "Is there a sustainable decking choice?",
        a: "Many composite boards are made with a high share of recycled plastic and wood fiber. If you prefer wood, ask for FSC-certified lumber. A deck that lasts longer and is not re-stained every year is also the lower-waste option.",
      },
    ],
  },
  {
    slug: "deck-design-ideas-small-backyards",
    title: "Top 10 Deck Design Ideas for Small Backyards",
    excerpt:
      "A small backyard doesn't mean you have to settle for a small outdoor living experience. From multi-level platforms and built-in seating to vertical gardens and clever lighting, these 10 deck design ideas prove that smart design can make any space feel larger, more functional, and more inviting.",
    date: "2026-01-08",
    readTime: "7 min read",
    category: "Design & Inspiration",
    metaTitle: "Small Backyard Deck Ideas | 10 Space-Maximizing Designs | Innovate Deck",
    metaDescription:
      "10 creative deck design ideas for small backyards. Multi-level platforms, built-in seating, vertical gardens & more. Maximize your outdoor space with Innovate Deck.",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
