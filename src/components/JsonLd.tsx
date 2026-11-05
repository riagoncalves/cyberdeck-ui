interface Props {
  data: object | object[];
}

/** Structured data for search engines and AI assistants. `<` is escaped so the JSON can't close the script tag. */
export function JsonLd({ data }: Props) {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
