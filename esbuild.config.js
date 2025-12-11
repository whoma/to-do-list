#!/usr/bin/env node

import esbuildServe from "esbuild-serve";

esbuildServe(
  {
    logLevel: "info",
    entryPoints: ["src/index.jsx"],
    bundle: true,
    outfile: "www/dist/out.js",
    loader: { ".jsx": "jsx" },
  },
  { root: "www" },
);
