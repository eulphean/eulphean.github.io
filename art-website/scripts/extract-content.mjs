import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const website = join(root, "Website/src");
const assets = join(root, "art-website/src/assets/works");
const dataDir = join(root, "art-website/src/data");

const grid = readFileSync(join(website, "components/Grid.js"), "utf8");
const imports = new Map();
for (const match of grid.matchAll(/import\s+(\w+)\s+from\s+"\.\.\/tiles\/([^"]+)"/g)) {
  imports.set(match[1], match[2]);
}

function objectsIn(name) {
  const start = grid.indexOf(`this.${name} = [`);
  if (start < 0) return [];
  const slice = grid.slice(start);
  const end = slice.indexOf("];");
  const body = slice.slice(0, end);
  const withoutComments = body.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const blocks = [];
  let depth = 0;
  let blockStart = -1;
  for (let i = 0; i < withoutComments.length; i++) {
    if (withoutComments[i] === "{") {
      if (depth === 0) blockStart = i;
      depth += 1;
    } else if (withoutComments[i] === "}") {
      depth -= 1;
      if (depth === 0 && blockStart >= 0) blocks.push(withoutComments.slice(blockStart, i + 1));
    }
  }
  return blocks.map((block) => {
    const img = block.match(/img:\s*(\w+)/)?.[1];
    const title = block.match(/title:\s*"([^"]+)"/)?.[1];
    const link = block.match(/link:\s*"([^"]+)"/)?.[1];
    const url = block.match(/url:\s*"([^"]+)"/)?.[1];
    const keywords = [...block.matchAll(/"([^"]+)"/g)].map((item) => item[1]).filter((item) => item !== title && item !== link && item !== url);
    return { img, title, link, url, keywords, tile: img ? imports.get(img) : undefined };
  }).filter((item) => item.title && item.tile);
}

const groups = {
  works: objectsIn("workProjects"),
  commissions: objectsIn("commissionProjects"),
  archive: objectsIn("archiveProjects"),
};

const projectFiles = readdirSync(join(website, "projects")).filter((file) => file.endsWith(".js"));

function norm(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function projectFileFor(link) {
  const target = norm(link);
  const exact = projectFiles.find((file) => norm(file.replace(/\.js$/, "")) === target);
  if (exact) return exact;
  return projectFiles.find((file) => {
    const name = norm(file.replace(/\.js$/, ""));
    return name.includes(target) || target.includes(name);
  });
}

function textFrom(source) {
  const strings = [];
  for (const match of source.matchAll(/const\s+body\w*\s*=\s*"([\s\S]*?)"/g)) {
    strings.push(match[1].replace(/\s+/g, " ").trim());
  }
  for (const match of source.matchAll(/const\s+body\w*\s*=\s*<span>([\s\S]*?)<\/span>/g)) {
    const text = match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (text.length > 20) strings.push(text);
  }
  if (strings.length === 0) {
    for (const match of source.matchAll(/>([^<>{}]{20,})</g)) {
      const text = match[1].replace(/\s+/g, " ").trim();
      if (!text || /import |function |const |=>/.test(text)) continue;
      strings.push(text);
    }
  }
  return [...new Set(strings)];
}

function videosFrom(source) {
  return [...source.matchAll(/src="(https?:\/\/(?:player\.vimeo\.com|www\.youtube\.com)[^"]+)"/g)].map((match) => match[1]);
}

function imagesFrom(source) {
  return [...source.matchAll(/from\s+['"]\.\.\/images\/([^'"]+)['"]/g)].map((match) => match[1]);
}

function slugFor(work) {
  return norm(work.link || work.title);
}

mkdirSync(dataDir, { recursive: true });

const works = [];
for (const [group, list] of Object.entries(groups)) {
  for (const work of list) {
    const slug = slugFor(work);
    const dir = join(assets, slug);
    mkdirSync(dir, { recursive: true });
    const tileFrom = join(website, "tiles", work.tile);
    const coverName = `cover${extname(work.tile)}`;
    copyFileSync(tileFrom, join(dir, coverName));

    let paragraphs = [];
    let gallery = [];
    let videos = [];
    if (work.link) {
      const file = projectFileFor(work.link);
      if (file) {
        const source = readFileSync(join(website, "projects", file), "utf8");
        paragraphs = textFrom(source);
        videos = videosFrom(source);
        const seen = new Set();
        for (const image of imagesFrom(source)) {
          if (seen.has(image) || image.endsWith(".mp4")) continue;
          seen.add(image);
          const from = join(website, "images", image);
          const name = `gallery-${String(seen.size).padStart(2, "0")}${extname(image)}`;
          try {
            copyFileSync(from, join(dir, name));
            gallery.push(name);
          } catch {
            // The import points at a file that is no longer in the folder.
          }
        }
      }
    }

    const year = work.keywords.find((keyword) => /^\d{4}$/.test(keyword)) ?? "";
    const medium = work.keywords.filter((keyword) => keyword !== year);
    works.push({
      slug,
      title: work.title,
      year,
      medium,
      group,
      href: work.link ? `/works/${slug}` : work.url,
      external: !work.link && Boolean(work.url),
      url: work.url,
      paragraphs,
      cover: coverName,
      gallery,
      videos,
    });
  }
}

const exhibitionsSource = readFileSync(join(website, "components/Exhibitions.js"), "utf8");
const exhibitionGroups = ["solo", "curatorial", "group"];
const exhibitions = [];
for (const name of exhibitionGroups) {
  const start = exhibitionsSource.indexOf(`const ${name} = [`);
  const slice = exhibitionsSource.slice(start);
  const end = slice.search(/\n\];/);
  const body = slice.slice(0, end);
  const blocks = body.split(/\},\s*\{/);
  for (const block of blocks) {
    const titles = [...block.matchAll(/>([^<>{}]+)</g)].map((match) => match[1].trim()).filter(Boolean);
    const description = block.match(/description:\s*(['"])([\s\S]*?)\1/)?.[2]?.replace(/\s+/g, " ").trim() ?? "";
    const title = titles[titles.length - 1];
    if (!title || !description) continue;
    exhibitions.push({ group: name, title, description: description.replace(/^,\s*/, "").replace(/,\s*$/, "") });
  }
}

writeFileSync(join(dataDir, "works.json"), `${JSON.stringify(works, null, 2)}\n`);
writeFileSync(join(dataDir, "exhibitions.json"), `${JSON.stringify(exhibitions, null, 2)}\n`);
console.log(`works ${works.length}, exhibitions ${exhibitions.length}`);
