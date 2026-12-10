import { getSeo } from "./site-seo";

export function applyPageSeo(path: string) {
  const { title, canonical, schema, meta } = getSeo(path);
  document.title = title;

  function setTag<T extends keyof HTMLElementTagNameMap>(tag: T, attribute: string, key: string, value: string | null, update: (el: HTMLElementTagNameMap[T], text: string) => void) {
    const existing = document.head.querySelector<HTMLElementTagNameMap[T]>(`${tag}[${attribute}="${key}"]`);
    if (value === null) {
      existing?.remove();
      return;
    }
    const el = existing ?? document.createElement(tag);
    el.setAttribute(attribute, key);
    update(el, value);
    if (!existing) document.head.append(el);
  }

  for (const [attribute, key, value] of meta) {
    setTag("meta", attribute, key, value, (el, text) => { el.content = text; });
  }
  setTag("link", "rel", "canonical", canonical, (el, url) => { el.href = url; });
  setTag("script", "id", "bakery-schema", schema, (el, text) => {
    el.type = "application/ld+json";
    el.textContent = text;
  });
}
