import type { PageServerLoad } from "./$types";

/** Fix the year when the page is prerendered, so the browser draws the same axis. */
export const load: PageServerLoad = () => ({
  presentYear: new Date().getFullYear(),
});
