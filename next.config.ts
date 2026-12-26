import type { NextConfig } from "next";

// Plain files, one folder for every page: any web host can serve them.
const config: NextConfig = { output: "export", trailingSlash: true };

export default config;
