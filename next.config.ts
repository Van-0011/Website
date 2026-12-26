import type { NextConfig } from "next";
import { base } from "./lib/site.ts";

// Plain files, one folder for every page: any web host can serve them.
const config: NextConfig = { output: "export", trailingSlash: true, basePath: base };

export default config;
