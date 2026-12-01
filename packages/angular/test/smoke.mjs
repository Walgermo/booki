// Install the packed adapter in independent Angular consumers. Compile their
// templates AOT and run Angular's linker on the library before launching Chrome.
import assert from "node:assert/strict";
import { execFile as execute } from "node:child_process";
import { createServer } from "node:http";
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { build } from "esbuild";
import { chromium } from "playwright-core";

const execFile = promisify(execute);
const root = new URL("../../../", import.meta.url);
const manifest = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const versions = [
  { angular: manifest.devDependencies["@angular/core"], typescript: "5.9.3", babel: "7.29.16" },
  { angular: "22.3.0", typescript: "6.0.3", babel: "8.1.4" },
];

const temp = await mkdtemp(join(tmpdir(), "booki-angular-smoke-"));
let browser;
try {
  const tarballs = join(temp, "tarballs");
  await mkdir(tarballs);
  await Promise.all(
    ["core", "primitives", "angular"].map((pkg) =>
      execFile("pnpm", ["pack", "--pack-destination", tarballs], { cwd: new URL(`packages/${pkg}/`, root) }),
    ),
  );
  const packed = Object.fromEntries(
    (await readdir(tarballs)).map((file) => [
      file.replace(/^booki-aui-(.+?)-\d.*\.tgz$/, "@booki-aui/$1"),
      `file:../tarballs/${file}`,
    ]),
  );
  browser = await chromium.launch({ channel: "chrome" });
  const results = await Promise.allSettled(versions.map((version) => smoke(version, browser, packed)));
  const failures = results.flatMap((result) => (result.status === "rejected" ? [result.reason] : []));
  if (failures.length) throw new AggregateError(failures, "Angular consumer checks failed");
} finally {
  await browser?.close();
  await rm(temp, { recursive: true, force: true });
}

async function smoke({ angular, typescript, babel }, browser, packed) {
  const dir = join(temp, angular);
  await mkdir(dir);
  const run = async (command, args) => {
    try {
      await execFile(command, args, { cwd: dir });
    } catch (error) {
      throw new Error(`Angular ${angular} ${command} failed\n${error.stdout}\n${error.stderr}`, { cause: error });
    }
  };
  await writeFile(
    join(dir, "package.json"),
    JSON.stringify({
      name: "booki-angular-consumer",
      private: true,
      type: "module",
      dependencies: {
        ...packed,
        "@angular/core": angular,
        "@angular/platform-browser": angular,
        "@angular/compiler": angular,
        "@angular/compiler-cli": angular,
        "@babel/core": babel,
        "@ui-sdk/angular": manifest.peerDependencies["@ui-sdk/angular"],
        "@ui-sdk/core": manifest.peerDependencies["@ui-sdk/core"],
        typescript,
      },
    }),
  );
  await cp(new URL("./consumer.ts", import.meta.url), join(dir, "consumer.ts"));
  await writeFile(
    join(dir, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        strict: true,
        skipLibCheck: true,
        target: "ES2022",
        module: "ESNext",
        moduleResolution: "Bundler",
        outDir: "out",
      },
      angularCompilerOptions: { compilationMode: "full", strictTemplates: true },
      files: ["consumer.ts"],
    }),
  );
  await run("npm", ["install", "--no-package-lock", "--ignore-scripts", "--no-audit", "--no-fund"]);
  await run(process.execPath, ["node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js", "-p", "tsconfig.json"]);

  const { default: linker } = await import(
    join(dir, "node_modules/@angular/compiler-cli/bundles/linker/babel/index.js")
  );
  const { transformAsync } = await import(join(dir, "node_modules/@babel/core/lib/index.js"));
  const bundle = await build({
    absWorkingDir: dir,
    entryPoints: ["out/consumer.js"],
    bundle: true,
    format: "esm",
    write: false,
    define: { ngDevMode: "false" },
    plugins: [
      {
        name: "angular-linker",
        setup(build) {
          build.onLoad({ filter: /node_modules.*\.(?:mjs|js)$/ }, async ({ path }) => {
            const source = await readFile(path, "utf8");
            if (!source.includes("ɵɵngDeclare")) return;
            const result = await transformAsync(source, {
              filename: path,
              configFile: false,
              babelrc: false,
              plugins: [linker],
            });
            return { contents: result.code };
          });
        },
      },
    ],
  });

  const server = createServer((req, res) => {
    if (req.url === "/app.js") {
      res.writeHead(200, { "Content-Type": "text/javascript" }).end(bundle.outputFiles[0].contents);
    } else {
      res
        .writeHead(200, { "Content-Type": "text/html" })
        .end('<booki-test></booki-test><script type="module" src="/app.js"></script>');
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.waitForFunction(() => window.agent?.snapshot().length === 5, null, { timeout: 10_000 });
    const result = await page.evaluate(async () => {
      const { agent, approve, audit, asks, changes } = window;
      const get = (label) => agent.snapshot().find((entry) => entry.label === label);
      const act = (label, action, ...args) => agent.act({ steps: [{ ref: get(label).ref, action, args }] });
      const before = get("Invoice amount").minor;
      const query = await agent.query({ within: "Invoice amount" });
      const privateEntry = get("Private amount");
      const setAmount = await act("Invoice amount", "setMinor", 25_025);
      const denied = await act("Approval amount", "setMinor", 100);
      approve();
      const allowed = await act("Approval amount", "setMinor", 100);
      const locked = await act("Locked amount", "setMinor", 100);
      const debit = await act("Test voucher", "setDebit", "line-a", 200);
      return {
        before,
        queried: Array.isArray(query) && query[0]?.ref === get("Invoice amount").ref,
        privateEntry,
        setAmount: setAmount.ok,
        denied: denied.ok,
        allowed: allowed.ok,
        locked: locked.ok,
        debit: debit.ok,
        amount: get("Invoice amount").minor,
        debitMinor: get("Test voucher").lines[0].debitMinor,
        asks,
        audit,
        changes,
      };
    });
    assert.equal(result.before, 12_500);
    assert.equal(result.queried, true);
    assert.equal(result.amount, 25_025);
    assert.equal(result.setAmount, true);
    assert.equal(result.privateEntry.minor, "[redacted]");
    assert.equal(result.denied, false);
    assert.equal(result.allowed, true);
    assert.equal(result.locked, false);
    assert.equal(result.debit, true);
    assert.equal(result.debitMinor, 200);
    assert.deepEqual(result.asks, ["Change approval amount", "Change approval amount"]);
    assert.ok(result.audit.includes("agent.person-only"));
    assert.ok(result.changes.some(({ source, key }) => source === "agent" && key === "minor"));
    await page.waitForFunction(() => document.querySelector("output")?.textContent === "25025");
    assert.equal(await page.getByRole("textbox", { name: "Debit" }).inputValue(), "2.00");
    assert.deepEqual(errors, []);
    console.log(`Angular ${angular} passed AOT compilation, library linking and browser agent checks.`);
  } catch (error) {
    throw new Error(`Angular ${angular} browser check failed\n${errors.join("\n")}`, { cause: error });
  } finally {
    await page.close();
    await new Promise((resolve) => server.close(resolve));
  }
}
