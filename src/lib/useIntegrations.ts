"use client";

import { useEffect, useState } from "react";
import { defaultIntegrations, IntegrationStatus } from "@/lib/mockData";

const storageKey = "jio-pulse-integrations";

export function useIntegrations() {
  const [integrations, setIntegrations] = useState<IntegrationStatus[]>(defaultIntegrations);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      setIntegrations(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(integrations));
  }, [integrations]);

  const connect = (key: IntegrationStatus["key"]) => {
    setIntegrations((prev) =>
      prev.map((item) =>
        item.key === key
          ? {
              ...item,
              connected: true,
              lastSync: "2026-02-03 08:45",
              coverageScore: Math.min(100, item.coverageScore + 70)
            }
          : item
      )
    );
  };

  return { integrations, connect };
}
