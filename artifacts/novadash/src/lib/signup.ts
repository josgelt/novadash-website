// Main call to action of the website: straight to the registration in the app
// (decision 2026-12-06, replaces "Early Access anfragen" as the main path).
// The app opens its "Registrieren" tab for ?modus=registrieren; older app
// versions ignore the parameter and show the sign-in tab with "Registrieren"
// one click away.
export const SIGNUP_BASE_URL = "https://app.novadash.eu/auth?modus=registrieren";

// Ad measurement (2026-12-06): an ad click lands here with a click ID in the
// address (gclid/gbraid/wbraid from Google, msclkid from Microsoft, fbclid
// from Meta) and campaign tags (utm_*). The website does NOT store or read
// them for itself — no cookie, no localStorage, no sessionStorage, no
// third-party script. It only hands them on to the registration link, where
// the app asks for consent (unticked checkbox) before keeping the click ID.
// Without the box ticked, the app only counts the campaign tags.
//
// Allow-list instead of "copy everything": nothing else from the address
// (e-mail addresses from newsletters, internal parameters) travels to the app.
const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "msclkid", "fbclid"] as const;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id"] as const;

// Click IDs are opaque tokens (letters, digits, - _ . ~). Anything else is
// not a real click ID and is dropped rather than forwarded.
const CLICK_ID_PATTERN = /^[A-Za-z0-9._~-]{1,500}$/;
const UTM_MAX_LENGTH = 150;

/** Sign-up link with the ad parameters of `search` (a location.search string). */
export function buildSignupUrl(search: string): string {
  const incoming = new URLSearchParams(search);
  const url = new URL(SIGNUP_BASE_URL);
  for (const key of CLICK_ID_KEYS) {
    const value = incoming.get(key)?.trim();
    if (value && CLICK_ID_PATTERN.test(value)) url.searchParams.set(key, value);
  }
  for (const key of UTM_KEYS) {
    const value = incoming.get(key)?.trim();
    if (value && value.length <= UTM_MAX_LENGTH) url.searchParams.set(key, value);
  }
  return url.toString();
}

// Read once, when the page is first opened: the parameters stand in the
// address of the landing page only. Moving around inside the website changes
// the address without reloading this module, so the value stays in memory for
// this tab — it is never written anywhere.
//
// Note for a later pre-rendered (server-side) build: this value is computed in
// the browser. With hydrateRoot, React keeps the pre-rendered href and does not
// patch it — the sign-up links would then need to set the parameters after
// mounting instead.
export const SIGNUP_URL = buildSignupUrl(typeof window === "undefined" ? "" : window.location.search);
