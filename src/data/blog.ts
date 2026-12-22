import { getCollection } from 'astro:content';

// Published posts, newest first. Drafts (draft: true) are included only in local builds with SHOW_DRAFTS=1.
export const showDrafts = !!process.env.SHOW_DRAFTS;
export async function getPosts() {
  const all = await getCollection('blog', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dubai' });
export const readMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 220));
