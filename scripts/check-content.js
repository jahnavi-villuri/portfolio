// Validates the personal content files: required fields, URL shape, date format and image/resume files.
// Run with `npm run check` (also runs automatically before `npm run build`).
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { achievements } from "../src/content/achievements.js";
import { certifications } from "../src/content/certifications.js";
import { profile } from "../src/content/profile.js";
import { projects } from "../src/content/projects.js";
import { skills } from "../src/content/skills.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const isHttp = (value) => /^https?:\/\//.test(value);
const publicFile = (path) => existsSync(join(root, "public", path));

function checkEntries(name, list) {
  const seen = new Set();
  list.forEach((item, index) => {
    const at = `${name}[${index}]${item.title ? ` "${item.title}"` : ""}`;
    if (!item.title) errors.push(`${at}: missing title`);
    if (seen.has(item.title)) errors.push(`${at}: duplicate title`);
    seen.add(item.title);
    if (item.url && !isHttp(item.url)) errors.push(`${at}: url must start with http:// or https://`);
    if (item.date && !/^\d{4}(-\d{2}(-\d{2})?)?$/.test(item.date)) errors.push(`${at}: date "${item.date}" must be YYYY, YYYY-MM or YYYY-MM-DD`);
    if (item.image && !publicFile(item.image)) errors.push(`${at}: image not found in public/: ${item.image}`);
    if (item.image && !item.imageAlt) errors.push(`${at}: image needs imageAlt`);
  });
}

checkEntries("achievements", achievements);
checkEntries("certifications", certifications);

projects.forEach((project, index) => {
  const at = `projects[${index}] "${project.title}"`;
  if (!project.title || !project.summary) errors.push(`${at}: needs title and summary`);
  (project.images ?? []).forEach((image, imageIndex) => {
    if (!publicFile(image.src)) errors.push(`${at}: image ${imageIndex + 1} not found in public/: ${image.src}`);
    if (!image.alt) errors.push(`${at}: image ${imageIndex + 1} needs alt text`);
  });
  (project.links ?? []).forEach((link) => {
    if (!link.label || !link.href || !isHttp(link.href)) errors.push(`${at}: link needs label and an http(s) href`);
  });
});

skills.forEach((group) => {
  if (!group.category || !group.items?.length) errors.push(`skills: "${group.category}" needs a category and items`);
});

if (profile.avatar && !publicFile(profile.avatar)) errors.push(`profile.avatar not found in public/: ${profile.avatar}`);
profile.links.forEach((link) => {
  if (!link.href) errors.push(`profile link "${link.label}" has no href`);
  if (!/^(https?:|mailto:)/.test(link.href) && !publicFile(link.href)) errors.push(`profile link "${link.label}" points to a missing file: ${link.href}`);
});

if (errors.length) {
  console.error(`Content check failed:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Content OK: ${projects.length} projects, ${achievements.length} achievements, ${certifications.length} certifications, ${skills.length} skill groups.`);
