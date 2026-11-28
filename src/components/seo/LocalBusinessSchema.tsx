import { buildLocalBusinessSchema } from "@/lib/schema";

export default function LocalBusinessSchema({ siteUrl }: { siteUrl: string }) {
  const json = JSON.stringify(buildLocalBusinessSchema(siteUrl)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
