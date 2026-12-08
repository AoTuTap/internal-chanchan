import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [
      { source: "/tai-chinh", destination: "/finance", permanent: true },
      { source: "/ban-hang", destination: "/sales", permanent: true },
      { source: "/bao-cao", destination: "/reports", permanent: true },
      { source: "/thiet-ke", destination: "/design", permanent: true },
    ];
  },
};

export default config;
