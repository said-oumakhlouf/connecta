import { MemberApiError, type MemberProfile } from './member-api';

/** Longest wait before the cart stops blocking the payment on the session check. */
export const ACCOUNT_CHECK_TIMEOUT_MS = 5000;

export type AccountCheck =
  | { state: 'member'; profile: MemberProfile }
  | { state: 'guest' }
  | { state: 'unavailable' };

/**
 * Tells the cart who is buying. Never rejects: guests do not need the member service,
 * so an outage or a slow answer must not prevent them from paying.
 */
export async function checkAccount(
  loadProfile: () => Promise<MemberProfile>,
  timeoutMs: number = ACCOUNT_CHECK_TIMEOUT_MS,
): Promise<AccountCheck> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<AccountCheck>((resolve) => {
    timer = setTimeout(() => resolve({ state: 'unavailable' }), timeoutMs);
  });
  const check = loadProfile().then(
    (profile): AccountCheck => ({ state: 'member', profile }),
    (error: unknown): AccountCheck =>
      error instanceof MemberApiError && error.status === 401
        ? { state: 'guest' }
        : { state: 'unavailable' },
  );
  try {
    return await Promise.race([check, timeout]);
  } finally {
    clearTimeout(timer);
  }
}
