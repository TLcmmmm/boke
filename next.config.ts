import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  output: process.env.BOKE_STANDALONE === "1" ? "standalone" : "export",
  trailingSlash: true,
}

export default nextConfig
