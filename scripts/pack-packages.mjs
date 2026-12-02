import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "artifacts");
const packages = [
  "@zealakit/overlay",
  "@zealakit/overlay-vanilla",
  "@zealakit/overlay-react",
  "@zealakit/overlay-vue",
  "@zealakit/overlay-svelte",
];

const DEP_FIELDS = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"];

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: "utf8", stdio: "pipe" });
  if (result.status !== 0) {
    throw new Error(
      `${command} ${args.join(" ")} failed (${result.status}): ${result.stderr || result.stdout}`,
    );
  }
  return result.stdout;
}

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

for (const name of packages) {
  const result = spawnSync("pnpm", ["--filter", name, "pack", "--pack-destination", output], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

for (const file of readdirSync(output)) {
  if (!file.endsWith(".tgz")) {
    continue;
  }
  const tarball = join(output, file);
  const listing = run("tar", ["-tzf", tarball], root)
    .split("\n")
    .map((entry) => entry.trim())
    .filter(Boolean);

  for (const entry of listing) {
    if (entry.includes("dist/vendor/core")) {
      throw new Error(`${file}: unexpected dist/vendor/core entry (${entry})`);
    }
  }

  const stage = mkdtempSync(join(tmpdir(), "pack-overlay-"));
  try {
    run("tar", ["-xzf", tarball, "-C", stage], root);
    const manifestPath = join(stage, "package", "package.json");
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    delete manifest.devDependencies;

    for (const field of DEP_FIELDS) {
      for (const [dep, range] of Object.entries(manifest[field] ?? {})) {
        if (typeof range === "string" && /^(workspace|link|file):/.test(range)) {
          throw new Error(`${file}: ${field}.${dep} has non-publishable range "${range}"`);
        }
      }
    }

    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    run("tar", ["-czf", tarball, "-C", stage, "package"], root);
    console.log(`verified and packed ${file}`);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}
