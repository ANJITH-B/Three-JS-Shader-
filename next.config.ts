import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true, // or emotion: true
  },
};

export default nextConfig;
