import { name, dependencies } from "./package.json";
import createConfig from "../../rollup.config";

// import("ws") must stay inside this file. A split chunk cannot be emitted as UMD.
const inlineDynamicImports = { inlineDynamicImports: true };

export default createConfig(
  name,
  Object.keys(dependencies || {}),
  inlineDynamicImports,
  inlineDynamicImports,
  inlineDynamicImports,
);
