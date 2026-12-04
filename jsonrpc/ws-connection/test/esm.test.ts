import "mocha";
import * as chai from "chai";
import { execFileSync } from "child_process";
import { mkdirSync, rmSync } from "fs";
import path from "path";
import { pathToFileURL } from "url";
import esbuild from "esbuild";

import { resolveWebSocketImplementation } from "../src/utils";

const outdir = path.join(__dirname, ".tmp-esm");

describe("resolveWebSocketImplementation", () => {
  after(() => {
    rmSync(outdir, { recursive: true, force: true });
  });

  it("returns a WebSocket constructor under the package test runner", async () => {
    const WS = await resolveWebSocketImplementation();
    chai.expect(WS).to.be.a("function");
    chai.expect(WS.name).to.equal("WebSocket");
  });

  it("imports the resolver as ESM and returns a WebSocket constructor", async () => {
    mkdirSync(outdir, { recursive: true });
    const outfile = path.join(outdir, "load.mjs");
    await esbuild.build({
      stdin: {
        contents: `
          import { resolveWebSocketImplementation } from ${JSON.stringify(
            path.join(__dirname, "../src/utils.ts"),
          )};
          const WS = await resolveWebSocketImplementation();
          if (typeof WS !== "function" || WS.name !== "WebSocket") {
            throw new Error("expected a WebSocket constructor, got " + typeof WS);
          }
        `,
        resolveDir: path.join(__dirname, ".."),
        sourcefile: "load.ts",
        loader: "ts",
      },
      bundle: true,
      format: "esm",
      platform: "node",
      outfile,
      external: ["ws"],
    });

    execFileSync(
      process.execPath,
      ["--input-type=module", "-e", `import ${JSON.stringify(pathToFileURL(outfile).href)};`],
      { encoding: "utf8", stdio: "pipe" },
    );
  });
});
