"use client";

import { useEffect } from "react";

const beaconSource = "https://static.cloudflareinsights.com/beacon.min.js";

export function CloudflareAnalytics({ origin, token }: { origin: string; token: string }) {
  useEffect(() => {
    if (window.location.origin !== origin || document.querySelector(`script[src^="${beaconSource}"]`)) return;

    const beacon = document.createElement("script");
    beacon.type = "module";
    beacon.src = beaconSource;
    beacon.setAttribute("data-cf-beacon", JSON.stringify({ token }));
    document.body.append(beacon);
  }, [origin, token]);

  return null;
}
