// @ts-check
// Vé xem hộp thư demo, backend trả về khi đăng ký

const KEY = 'tutorhub-mailbox-ticket';

/** @param {string | undefined | null} ticket */
export function saveMailboxTicket(ticket) {
  if (!ticket) return;
  try {
    localStorage.setItem(KEY, ticket);
  } catch {
    // localStorage bị chặn
  }
}

/** @returns {string | null} */
export function mailboxTicket() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
