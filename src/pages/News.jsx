import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Search,
  Newspaper,
  X,
} from "lucide-react";
import "./News.css";

const newsItems = [
  {
    id: 1,
    category: "Events",
    date: "12 December 2026",
    title: "4th Annual Alfalah Brain of Gujrat 2026",
    excerpt: "A district-level academic competition celebrating the talent, hard work and potential of 10th class students across Gujrat.",
    image: "/images/about/BOG.JPEG",
    featured: true,
  },
  {
    id: 2,
    category: "Announcements",
    date: "05 December 2026",
    title: "Registration for Brain of Gujrat 2026",
    excerpt: "Registration updates and important information for participating institutions across District Gujrat.",
    image: "/images/about/Alfalah.png",
  },
  {
    id: 3,
    category: "Events",
    date: "20 November 2026",
    title: "Competition Schedule & Guidelines",
    excerpt: "Important event information, competition guidelines and preparation details for participating schools.",
    image: "/images/about/Students.jpeg",
  },
  {
    id: 5,
    category: "Media Coverage",
    date: "12 December 2026",
    title: "A Day Dedicated to Talent and Learning",
    excerpt: "Highlights and moments from an academic event bringing schools and students together.",
    image: "/images/about/a day.jpeg",
  },
];

const categories = ["All News", "Events", "Media Coverage"];

function News() {
  const [activeCategory, setActiveCategory] = useState("All News");
  const [search, setSearch] = useState("");
  const [selectedStory, setSelectedStory] = useState(null);

  const featured = newsItems[0];
  const filteredItems = useMemo(() => {
    return newsItems.slice(1).filter((item) => {
      const matchesCategory = activeCategory === "All News" || item.category === activeCategory;
      const query = search.trim().toLowerCase();
      const matchesSearch = !query || `${item.title} ${item.excerpt} ${item.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const showFeatured = (activeCategory === "All News" || featured.category === activeCategory)
    && (!search.trim() || `${featured.title} ${featured.excerpt}`.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className="news-page">
      <section className="news-hero">
        <div className="news-hero__image" />
        <div className="news-container news-hero__content">
          <p className="news-eyebrow"><span /> NEWS &amp; UPDATES</p>
          <p className="news-hero__intro">
            Stay connected with the latest updates, events and announcements from Alfalah Scholarship Scheme.
          </p>
        </div>
      </section>

      <section className="news-content news-container">
        <div className="news-toolbar">
          <div className="news-filters" role="group" aria-label="Filter news by category">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`news-filter ${activeCategory === category ? "is-active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="news-search">
            <Search size={17} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search news..."
              aria-label="Search news"
            />
            {search && (
              <button type="button" onClick={() => setSearch("")} aria-label="Clear search">
                <X size={15} />
              </button>
            )}
          </label>
        </div>

        {showFeatured && (
          <article className="news-featured">
            <button className="news-featured__media" type="button" onClick={() => setSelectedStory(featured)} aria-label={`Read ${featured.title}`}>
              <img src={featured.image} alt="Students learning in a classroom" />
              <span className="news-featured__media-label"><Newspaper size={14} /> FEATURED STORY</span>
            </button>
            <div className="news-featured__copy">
              <span className="news-tag">FEATURED</span>
              <p className="news-date"><CalendarDays size={14} /> {featured.date}</p>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <button type="button" className="news-primary-button" onClick={() => setSelectedStory(featured)}>
                Read Full Story <ArrowRight size={16} />
              </button>
            </div>
          </article>
        )}

        <div className="news-grid">
          {filteredItems.map((item) => (
            <article className="news-card" key={item.id}>
              <button type="button" className="news-card__image" onClick={() => setSelectedStory(item)} aria-label={`Read ${item.title}`}>
                <img src={item.image} alt="" loading="lazy" />
                <span className="news-card__category">{item.category}</span>
              </button>
              <div className="news-card__body">
                <p className="news-date"><CalendarDays size={13} /> {item.date}</p>
                <h3>{item.title}</h3>
                <p className="news-card__excerpt">{item.excerpt}</p>
                <button type="button" className="news-read-link" onClick={() => setSelectedStory(item)}>
                  Read More <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {!showFeatured && filteredItems.length === 0 && (
          <div className="news-empty">
            <Search size={25} />
            <h3>No news found</h3>
            <p>Try another search term or select a different category.</p>
            <button type="button" onClick={() => { setSearch(""); setActiveCategory("All News"); }}>
              Clear filters
            </button>
          </div>
        )}
      </section>

      {selectedStory && (
        <div className="news-modal" role="dialog" aria-modal="true" aria-labelledby="news-modal-title" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedStory(null);
        }}>
          <div className="news-modal__panel">
            <button type="button" className="news-modal__close" onClick={() => setSelectedStory(null)} aria-label="Close story">
              <X size={20} />
            </button>
            <img src={selectedStory.image} alt="" />
            <div className="news-modal__content">
              <span className="news-tag">{selectedStory.category}</span>
              <p className="news-date"><CalendarDays size={14} /> {selectedStory.date}</p>
              <h2 id="news-modal-title">{selectedStory.title}</h2>
              <p>{selectedStory.excerpt}</p>
              <p className="news-modal__note">More details and event photographs will be published here by Alfalah Scholarship Scheme.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default News;
