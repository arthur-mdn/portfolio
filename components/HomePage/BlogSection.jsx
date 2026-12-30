import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaRegCalendar } from "react-icons/fa6";
import articlesData from "../../data/articles.json";

export default function BlogSection({ limit = 3, showIntro = true }) {
  const formatDate = (dateString) => {
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  const sorted = [...articlesData].sort((a, b) =>
    b.date.localeCompare(a.date)
  );
  const articles =
    typeof limit === "number" && limit > 0 ? sorted.slice(0, limit) : sorted;

  return (
    <section className="projects blog-preview">
      <div className="container">
        {showIntro && (
          <div className="projects-header">
            <div>
              <p className="section-label">Mes articles</p>
              <h2 className="section-title">
                Je partage aussi ce que j&apos;apprends
              </h2>
            </div>
            {typeof limit === "number" && limit > 0 && (
              <Link href="/blog" className="projects-link">
                Découvrir tous les articles
                <FaArrowRight size={13} />
              </Link>
            )}
          </div>
        )}

        <div
          className={`projects-grid${
            articles.length >= 3 ? " projects-grid-3" : ""
          }`}
        >
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="project-card project-card-compact"
            >
              <div className="project-card-media project-card-media-sm">
                <Image
                  src={`/${article.cover_image}`}
                  alt={article.title}
                  fill
                  sizes="(max-width: 900px) 100vw, (max-width: 1380px) 33vw, 428px"
                />
                <span className="project-card-cat">{article.category}</span>
              </div>
              <div className="project-card-body">
                <h3>{article.title}</h3>
                <div className="project-card-footer">
                  <span
                    className="project-tag"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                    }}
                  >
                    <FaRegCalendar size={11} />
                    {formatDate(article.date)}
                  </span>
                  <span className="project-arrow" aria-hidden="true">
                    <FaArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
