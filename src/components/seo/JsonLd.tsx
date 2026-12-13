type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

/** Injects JSON-LD for rich results (serialized JSON only). */
export default function JsonLd({ data }: JsonLdProps) {
  // Escape "<" so admin-entered text (e.g. an address) can never close the
  // <script> tag early; JSON parsers read < back as "<".
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
