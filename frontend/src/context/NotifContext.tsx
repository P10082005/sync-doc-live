import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface NotifCtx { unread: number; markAllRead: () => void; addUnread: () => void }
const Ctx = createContext<NotifCtx>({ unread: 3, markAllRead: () => {}, addUnread: () => {} });

export function NotifProvider({ children }: { children: ReactNode }) {
  const [unread, setUnread] = useState(3);
  return (
    <Ctx.Provider value={{ unread, markAllRead: () => setUnread(0), addUnread: () => setUnread(p => p + 1) }}>
      {children}
    </Ctx.Provider>
  );
}

export const useNotif = () => useContext(Ctx);
