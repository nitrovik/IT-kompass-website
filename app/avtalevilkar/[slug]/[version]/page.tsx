import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { getTerms, termsDocuments, type TermsBlock } from "@/content/terms";
import { PageHero } from "@/components/site/page-hero";

/*
  Avtalevilkår, én fast side per versjon (/avtalevilkar/nettside-og-drift/v1), med
  databehandleravtalen som egen del nederst.
  Siden er bare for kunder som får lenken i tilbudet: den står ikke i menyen eller sitemap,
  og søkemotorer bes om å ikke vise den. Ukjente adresser gir 404.
*/
export const dynamicParams = false;

export function generateStaticParams() {
  return termsDocuments.map((doc) => ({ slug: doc.slug, version: doc.version }));
}

type Params = { params: Promise<{ slug: string; version: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, version } = await params;
  const doc = getTerms(slug, version);
  if (!doc) return {};
  return {
    ...pageMetadata({ title: `${doc.title} (${doc.versionLabel.toLowerCase()})`, description: doc.intro, path: `/avtalevilkar/${doc.slug}/${doc.version}` }),
    robots: { index: false, follow: false },
  };
}

function Block({ block }: { block: TermsBlock }) {
  switch (block.kind) {
    case "clause":
      return (
        <p className="terms-clause">
          <span className="terms-num">{block.num}</span> {block.title ? <strong>{block.title}</strong> : null} {block.text}
        </p>
      );
    case "item":
      return (
        <p className="terms-item">
          <span className="terms-num">{block.label}</span> {block.text}
        </p>
      );
    case "def":
      return (
        <p className="terms-def">
          <strong>{block.term}:</strong> {block.text}
        </p>
      );
    default:
      return <p className="terms-p">{block.text}</p>;
  }
}

export default async function TermsPage({ params }: Params) {
  const { slug, version } = await params;
  const doc = getTerms(slug, version);
  if (!doc) notFound();
  const path = `/avtalevilkar/${doc.slug}/${doc.version}`;
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHero crumbs={[{ href: path, label: doc.title }]} eyebrow="Avtalevilkår" title={doc.title} body={doc.intro} />
      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-20">
          <nav aria-label="Innhold i vilkårene" className="terms-toc lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Innhold</p>
            <ol className="mt-5 grid gap-2.5 border-l border-line pl-4 text-[14px]">
              {doc.sections.map((section) => (
                <li key={section.num}>
                  <a href={`#punkt-${section.num}`} className="link-underline text-muted hover:text-ink">{section.num}. {section.title}</a>
                </li>
              ))}
              {doc.appendix ? (
                <li className="mt-2">
                  <a href="#databehandleravtale" className="link-underline text-muted hover:text-ink">{doc.appendix.title}</a>
                </li>
              ) : null}
            </ol>
          </nav>
          <div className="max-w-[44rem]">
            <dl className="terms-meta">
              {doc.meta.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 grid gap-12">
              {doc.sections.map((section) => (
                <article key={section.num} id={`punkt-${section.num}`} className="scroll-mt-28">
                  <h2 className="card-title text-[26px] text-ink">{section.num}. {section.title}</h2>
                  {section.blocks.map((block, i) => <Block key={i} block={block} />)}
                </article>
              ))}
            </div>
            {doc.appendix ? (
              <section id="databehandleravtale" aria-labelledby="dba-heading" className="terms-appendix scroll-mt-28">
                <h2 id="dba-heading" className="card-title text-[32px] text-ink">{doc.appendix.title}</h2>
                <p className="terms-p">{doc.appendix.intro}</p>
                <div className="mt-10 grid gap-10">
                  {doc.appendix.sections.map((section) => (
                    <article key={section.num} id={`dba-punkt-${section.num}`} className="scroll-mt-28">
                      <h3 className="card-title text-[22px] text-ink">{section.num}. {section.title}</h3>
                      {section.blocks.map((block, i) => <Block key={i} block={block} />)}
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
            <p className="mt-16 border-t border-line pt-6 text-sm text-muted">{doc.versionLabel}. Denne versjonen endres ikke.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
