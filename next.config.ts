import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 blocks cross-origin requests to dev-only assets (/_next/*) by
  // default. Without this, opening the app from a LAN IP (phone, other device)
  // serves the HTML but never loads the client JS, so nothing hydrates —
  // keyboard capture and the dark-mode toggle silently stop working.
  allowedDevOrigins: ["192.168.10.85"],
};

export default nextConfig;
