"use client";

import { useCallback, useEffect, useState } from "react";

import { resolveCurrentUser, saveCachedUserProfile, getCachedUserProfile } from "@/lib/auth/current-user";
import { updateMe } from "@/lib/api/client";

export function useProfile(enabled: boolean) {
  const [login, setLogin] = useState("");
  const [mail, setMail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    if (!enabled) {
      setLogin("");
      setMail("");
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const user = await resolveCurrentUser();
      setLogin(user?.login ?? "");
      setMail(user?.mail ?? "");
    } catch {
      setLogin("");
      setMail("");
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void load();
  }, [load]);

  async function save(nextLogin: string, nextMail: string) {
    setSaving(true);
    try {
      await updateMe({ login: nextLogin.trim(), mail: nextMail.trim() });
      const cached = getCachedUserProfile();
      saveCachedUserProfile({
        id: cached?.id ?? "",
        login: nextLogin.trim(),
        mail: nextMail.trim(),
      });
      setLogin(nextLogin.trim());
      setMail(nextMail.trim());
      return true;
    } catch {
      return false;
    } finally {
      setSaving(false);
    }
  }

  return { login, mail, loading, saving, reload: load, save };
}
