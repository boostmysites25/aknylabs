import React from "react";
const WebsiteHeader = React.lazy(() => import("../components/website/WebsiteHeader"));
const PageBanner = React.lazy(() => import("../components/website/PageBanner"));
const WebsiteFooter = React.lazy(() => import("../components/website/WebsiteFooter"));

const posts = [
  {
    id: 1,
    title: "Designing for performance: budgets and patterns",
    excerpt: "A practical guide to keeping web experiences fast as your product grows.",
    date: "2025-10-01",
  },
  {
    id: 2,
    title: "Shipping AI features responsibly",
    excerpt: "From data governance to evals—principles we use on every AI project.",
    date: "2025-09-18",
  },
  {
    id: 3,
    title: "Choosing the right mobile stack for your roadmap",
    excerpt: "Native, cross‑platform, or hybrid? Trade‑offs that actually matter.",
    date: "2025-08-30",
  },
];

const Blog = () => {
  return (
    <>
      <WebsiteHeader />
      <PageBanner title="Blog" desc="Notes on software, AI, and shipping with integrity." />
      <section className="wrapper py-[3rem] text-secondary dark:text-white bg-[#f1f1f1] dark:bg-secondary">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article key={p.id} className="rounded-xl p-5 bg-[#f1f1f1] dark:bg-tertiary border border-black/10">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="desc mt-2">{p.excerpt}</p>
              <p className="text-xs mt-3 opacity-70">{new Date(p.date).toDateString()}</p>
            </article>
          ))}
        </div>
      </section>
      <WebsiteFooter />
    </>
  );
};

export default Blog;


