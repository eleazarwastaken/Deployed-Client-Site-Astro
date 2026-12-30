import { getCollection } from 'astro:content';

export const getServices = async () =>
  (await getCollection('services')).sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));

export const getPosts = async () =>
  (await getCollection('insights')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** SVG paths for the service icons. The keys match the "Icon" menu in .pages.yml. */
export const icons: Record<string, string> = {
  management: 'M4 5h16v11H9l-5 4z',
  camera: 'M4 7h4l2-2h4l2 2h4v12H4zM12 10a3 3 0 100 6 3 3 0 000-6',
  megaphone: 'M4 14V9l13-5v15L4 14zm3 1v5h3v-4',
  compass: 'M12 3a9 9 0 100 18 9 9 0 000-18m3 6l-2 4-4 2 2-4z',
  video: 'M5 3h14v18H5zm5 5v8l6-4z',
  chart: 'M4 20V4m0 16h16M7 15l4-5 3 3 5-7',
};
