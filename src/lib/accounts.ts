// Accounts and favourites (December 9, 2026).
// Switched off unless PUBLIC_ACCOUNTS_ENABLED is "true" at build time: no hearts, no Saved link,
// and the /api routes answer 404. It stays off on the live site until the family agrees the age rule.
export const accountsEnabled = import.meta.env.PUBLIC_ACCOUNTS_ENABLED === 'true';

// The ID a saved item is stored under: "<collection>/<file name>", e.g. "innovators/eqt".
// Renaming a content file changes its ID, so anyone who saved it loses that save.
export const favKey = (collection: string, id: string) => `${collection}/${id}`;

export const isFavKey = (key: unknown): key is string =>
  typeof key === 'string' && key.length <= 200 && /^[a-z-]+\/[a-z0-9][a-z0-9-]*$/.test(key);
