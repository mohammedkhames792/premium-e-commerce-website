import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonStyles } from "@/components/ui/Button";
import { INFO_PAGES } from "@/constants";
import NotFoundPage from "./NotFoundPage";

export default function InfoPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const page = INFO_PAGES[slug];
  if (!page) return <NotFoundPage />;

  return (
    <div className="container-x max-w-3xl py-10 lg:py-16">
      <Breadcrumbs items={[{ label: page.title }]} />
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{page.title}</h1>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
        {page.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <Link to="/shop" className={buttonStyles({ size: "lg", className: "mt-10" })}>Continue shopping</Link>
    </div>
  );
}
