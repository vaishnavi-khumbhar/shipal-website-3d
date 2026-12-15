// Tracking integration layer.
// Shipal must contract a carrier / container-visibility API (e.g. a shipping line API,
// an ocean visibility platform, or an air cargo AWB tracking provider). Implement the
// adapter below and set TRACKING_PROVIDER + credentials in server/.env.
// Until then the endpoint returns 501 and the UI shows an honest "not connected" state.
// NEVER return sample / fabricated tracking data.

const adapters = {
  // Example skeleton for a generic REST provider. Map the provider response to the
  // normalised shape the frontend expects.
  async generic(id) {
    const res = await fetch(`${process.env.TRACKING_API_URL}/${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${process.env.TRACKING_API_KEY}` },
    });
    if (res.status === 404) return { found: false };
    if (!res.ok) throw new Error(`Tracking provider error ${res.status}`);
    const p = await res.json();
    return {
      found: true,
      id,
      status: p.status,                // e.g. "In transit"
      origin: p.origin,                // e.g. "Nhava Sheva, IN"
      destination: p.destination,
      eta: p.eta || null,              // only if the carrier supplies it
      events: (p.events || []).map((e) => ({ time: e.time, location: e.location, description: e.description })),
      source: p.carrier || 'Carrier',
      updatedAt: p.updatedAt || new Date().toISOString(),
    };
  },
};

export function trackingConfigured() {
  const p = process.env.TRACKING_PROVIDER;
  return !!(p && adapters[p] && process.env.TRACKING_API_KEY);
}

export async function trackShipment(id) {
  return adapters[process.env.TRACKING_PROVIDER](id);
}
