import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import { jsonLd } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
export function FAQ({
  items = faqs,
  title = "A few things you might be wondering.",
}: {
  items?: typeof faqs;
  title?: string;
}) {
  return (
    <section id="faq" className="site-faq site-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }),
        }}
      />
      <div data-reveal data-reveal-from="left">
        <h2>{title}</h2>
        <p>
          Looking for something else?
          <br />
          <a href={whatsappUrl()}>Our team is a message away. ↗</a>
        </p>
      </div>
      <div className="site-faq-list">
        {items.map((item, i) => (
          <details
            key={item.question}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${Math.min(i, 6) * 55}ms` }}
          >
            <summary>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong>{item.question}</strong>
              <Plus size={17} />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
