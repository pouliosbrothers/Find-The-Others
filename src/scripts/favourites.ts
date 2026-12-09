// Hearts, sign-in, and the Saved list (December 9, 2026). Loaded only while accounts are switched on.
// Visitors who have never signed in make no requests: the "fto_signed_in" hint cookie says whether to ask.

// ready: false until the page has checked whether the visitor is signed in.
type State = { ready: boolean; signedIn: boolean; email: string; keys: Set<string> };
export const state: State = { ready: false, signedIn: false, email: '', keys: new Set() };

const listeners: Array<(s: State) => void> = [];
export const onChange = (fn: (s: State) => void) => {
  listeners.push(fn);
  fn(state);
};
const emit = () => {
  document.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach((b) => b.setAttribute('aria-pressed', String(state.keys.has(b.dataset.fav!))));
  listeners.forEach((fn) => fn(state));
};

const say = (msg: string) => {
  const live = document.getElementById('fav-status');
  if (live) live.textContent = msg;
};

const hasHint = () => /(?:^|;\s*)fto_signed_in=1/.test(document.cookie);

const post = (url: string, body: unknown, method = 'POST') =>
  fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

const signedOut = () => {
  state.ready = true;
  state.signedIn = false;
  state.email = '';
  state.keys = new Set();
  emit();
};

async function load() {
  if (!hasHint()) return signedOut();
  const res = await fetch('/api/favourites', { cache: 'no-store' }).catch(() => null);
  if (res?.ok) {
    const data = (await res.json()) as { email: string; keys: string[] };
    Object.assign(state, { ready: true, signedIn: true, email: data.email, keys: new Set(data.keys) });
    emit();
  } else signedOut();
}

export async function toggle(key: string) {
  const save = !state.keys.has(key);
  save ? state.keys.add(key) : state.keys.delete(key);
  emit();
  const res = await post('/api/favourites', { key }, save ? 'POST' : 'DELETE').catch(() => null);
  if (res?.ok) return say(save ? 'Saved.' : 'Removed from saved.');
  save ? state.keys.delete(key) : state.keys.add(key);
  emit();
  if (res?.status === 401) {
    signedOut();
    openSignIn(save ? key : undefined);
  } else say("Couldn't save that. Please try again.");
}

// ---- sign-in box ----
let pending: string | undefined; // the item to save once signed in
let returnFocus: HTMLElement | null = null;

export function openSignIn(saveAfter?: string) {
  const dialog = document.getElementById('signin') as HTMLDialogElement | null;
  if (!dialog) return;
  pending = saveAfter;
  returnFocus = document.activeElement as HTMLElement | null;
  dialog.showModal();
  showStep('email');
}

function showStep(step: 'email' | 'code', error = '') {
  document.querySelectorAll<HTMLFormElement>('[data-signin-step]').forEach((f) => (f.hidden = f.dataset.signinStep !== step));
  document.querySelector('[data-signin-error]')!.textContent = error;
  (document.getElementById(step === 'email' ? 'signin-email' : 'signin-code') as HTMLInputElement).focus();
}

function setBusy(form: HTMLFormElement, busy: boolean) {
  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  btn.disabled = busy;
  btn.setAttribute('aria-busy', String(busy));
}

export async function signOut() {
  await post('/api/auth/sign-out', {}).catch(() => null);
  signedOut();
  say('Signed out.');
}

export async function deleteAccount() {
  const res = await fetch('/api/account', { method: 'DELETE' }).catch(() => null);
  if (res?.ok) {
    signedOut();
    say('Your account and saved items have been deleted.');
    return true;
  }
  return false;
}

export function initFavourites() {
  const dialog = document.getElementById('signin') as HTMLDialogElement;
  const emailForm = dialog.querySelector<HTMLFormElement>('[data-signin-step=email]')!;
  const codeForm = dialog.querySelector<HTMLFormElement>('[data-signin-step=code]')!;
  let email = '';

  document.addEventListener('click', (e) => {
    const heart = (e.target as Element).closest<HTMLButtonElement>('[data-fav]');
    if (!heart) return;
    e.preventDefault();
    state.signedIn ? toggle(heart.dataset.fav!) : openSignIn(heart.dataset.fav);
  });

  dialog.querySelector('[data-signin-close]')!.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-signin-back]')!.addEventListener('click', () => showStep('email'));
  dialog.addEventListener('close', () => returnFocus?.focus());

  emailForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    email = (emailForm.elements.namedItem('email') as HTMLInputElement).value.trim();
    setBusy(emailForm, true);
    const res = await post('/api/auth/email-otp/send-verification-otp', { email, type: 'sign-in' }).catch(() => null);
    setBusy(emailForm, false);
    if (!res?.ok) return showStep('email', res?.status === 429 ? 'Too many tries. Please wait a minute.' : "We couldn't send a code. Check the address and try again.");
    dialog.querySelector('[data-signin-sent]')!.textContent = email;
    (codeForm.elements.namedItem('code') as HTMLInputElement).value = '';
    showStep('code');
  });

  codeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const otp = (codeForm.elements.namedItem('code') as HTMLInputElement).value.trim();
    setBusy(codeForm, true);
    const res = await post('/api/auth/sign-in/email-otp', { email, otp }).catch(() => null);
    setBusy(codeForm, false);
    if (!res?.ok) return showStep('code', res?.status === 429 ? 'Too many tries. Please wait a minute.' : "That code didn't work. Check it, or ask for a new one.");
    dialog.close();
    await load();
    say(`Signed in as ${state.email}.`);
    if (pending && !state.keys.has(pending)) await toggle(pending);
    pending = undefined;
  });

  load();
}
