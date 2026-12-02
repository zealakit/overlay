import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, posix, relative, sep } from "node:path";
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

function walkFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walkFiles(full) : [full];
  });
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    stdio: "pipe",
    env: { ...process.env, COPYFILE_DISABLE: "1" },
  });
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
    const files = walkFiles(join(stage, "package"))
      .filter((entry) => statSync(entry).isFile())
      .map((entry) => relative(stage, entry).split(sep).join(posix.sep))
      .sort();
    const listFile = join(stage, ".tar-files");
    writeFileSync(listFile, `${files.join("\n")}\n`);
    rmSync(tarball, { force: true });
    run("tar", ["-czf", tarball, "-C", stage, "-T", listFile], root);
    console.log(`verified and packed ${file}`);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}
