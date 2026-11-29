import type { NextConfig } from "next";

const config: NextConfig = {
  sassOptions: { quietDeps: true, silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"] },
};

export default config;
