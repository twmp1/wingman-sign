/**
 * Wingman Sign: this fork shows its own product name in the interface, emails and
 * certificates. Upstream wording lives in the translation catalogues, so the name is
 * swapped here, in one place, when a catalogue is loaded. Links and company names
 * (documenso.com, "Documenso, Inc.") are left alone.
 */
export const APP_BRAND_NAME = 'Wingman Sign';
export const APP_SOURCE_CODE_URL = 'https://github.com/twmp1/wingman-sign';
export const APP_BRAND_URL = 'https://wingman.am';

const UPSTREAM_NAME = /Documenso(?!\.com|\.app|, Inc)/g;

const rebrandValue = (value: unknown): unknown => {
  if (typeof value === 'string') {
    return value.replace(UPSTREAM_NAME, APP_BRAND_NAME);
  }

  if (Array.isArray(value)) {
    return value.map(rebrandValue);
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, rebrandValue(inner)]));
  }

  return value;
};

const cache = new WeakMap<object, unknown>();

export const rebrandMessages = <T>(messages: T): T => {
  if (!messages || typeof messages !== 'object') {
    return messages;
  }

  const cached = cache.get(messages);

  if (cached) {
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    return cached as T;
  }

  const result = rebrandValue(messages);

  cache.set(messages, result);

  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
  return result as T;
};
