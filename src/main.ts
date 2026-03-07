// src/main.js
import { hydrate, prerender as ssr } from 'preact-iso';
import { App } from './app'

// ... your app logic ...

if (typeof window !== 'undefined') {
  hydrate(<App />, document.getElementById('app'));
}

export async function prerender(data) {
  const { html, links } = await ssr(<App {...data} />);
  return { html, links };
}
