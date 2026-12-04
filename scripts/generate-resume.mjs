import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";
import {
  profile,
  projects,
  skillGroups,
  toolGroups,
  softSkills,
  education,
} from "../src/data.js";

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
const link = (url, label) => `<a href="${escape(url)}">${escape(label)}</a>`;
const project = (item) =>
  `<article><div class="line"><h3>${escape(item.title)}</h3><span>${escape(item.type)}</span></div><p class="subtitle">${escape(item.subtitle)}</p><p>${escape(item.description)}</p><p class="tech"><b>Technologies:</b> ${escape(item.tech.join(", "))}</p><p class="project-links">${link(item.live, "Live website")}${item.github ? " · " + link(item.github, "GitHub repository") : ""}</p></article>`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escape(profile.name)} — Résumé</title><style>
@page{size:A4;margin:15mm 17mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#253020;margin:0;font-size:12px;line-height:1.48}h1,h2,h3,p{margin:0}h1{font-size:29px;letter-spacing:-1px;font-weight:700}header{border-bottom:2px solid #526a3d;padding-bottom:14px;margin-bottom:18px}.role{font-size:16px;color:#526a3d;margin:4px 0 9px}.contact{font-size:11px;color:#52604b;line-height:1.8}a{color:#3f6131;text-underline-offset:2px}h2{font-size:12px;text-transform:uppercase;letter-spacing:1.4px;color:#526a3d;border-bottom:1px solid #dce3d7;padding-bottom:5px;margin:19px 0 10px}h3{font-size:12.5px;line-height:1.4}p{margin:4px 0;color:#46533e}.line{display:flex;justify-content:space-between;align-items:baseline;gap:15px}.line>span{font-size:10px;color:#68745f;white-space:nowrap}.subtitle{font-weight:700;font-size:11px;color:#526a3d}.tech{font-size:10.5px;line-height:1.45;color:#68745f}.project-links{font-size:10px;margin-top:5px}article{break-inside:avoid;margin-bottom:13px}.skills p{font-size:11px;margin-bottom:6px}.page{break-after:page}.page:last-child{break-after:auto}.page-title{font-size:11px;letter-spacing:.4px;border-bottom:1px solid #dce3d7;padding-bottom:9px;margin-bottom:17px;color:#68745f}.two-columns{display:grid;grid-template-columns:1fr 1fr;gap:30px}.education article{margin-bottom:14px}ul{margin:7px 0;padding-left:16px}li{margin-bottom:4px;color:#46533e}.summary{font-size:12px;line-height:1.65}.section-name{font-weight:700;color:#253020}.tools p{margin-bottom:9px}.note{font-size:11px;color:#68745f}
</style></head><body>
<section class="page"><header><h1>${escape(profile.name)}</h1><p class="role">${escape(profile.role)}</p><div class="contact">${escape(profile.location)} · ${escape(profile.phone)} · ${link("mailto:" + profile.email, profile.email)}<br>${link(profile.linkedin, "LinkedIn")} · ${link(profile.github, "github.com/santhanaluxmy")}</div></header>
<h2>Professional summary</h2><p class="summary">${escape(profile.summary)}</p>
<h2>Technical skills</h2><div class="skills">${skillGroups.map((group) => `<p><b>${escape({ frontend: "Front end", backend: "Back end & data", api: "APIs & integrations", design: "Creative skills" }[group.icon])}:</b> ${escape(group.items.join(", "))}</p>`).join("")}</div>
<h2>Selected projects</h2>${projects.slice(0, 3).map(project).join("")}</section>
<section class="page"><div class="page-title">${escape(profile.name)} · ${escape(profile.role)}</div>
<h2>Selected projects · continued</h2>${projects.slice(3).map(project).join("")}
<h2>Work experience</h2><article><div class="line"><h3>Graphic Design & Video Editing Intern</h3><span>2024 · 6 months</span></div><p class="subtitle">FiXartboard Studio</p><ul><li>Designed social media posts and promotional graphics</li><li>Created and edited videos for digital platforms</li><li>Assisted with AI-generated video content creation</li><li>Created print designs and visual materials</li></ul></article>
<div class="two-columns"><div class="education"><h2>Education</h2>${education.map((item) => `<article><h3>${escape(item.course)}</h3><p>${escape(item.school)}</p><p class="note">${escape(item.date)}</p>${item.details ? `<p class="note">${escape(item.details)}</p>` : ""}</article>`).join("")}</div><div><h2>Tools</h2><div class="tools">${toolGroups.map(([name, items]) => `<p><b>${escape(name)}:</b> ${escape(items.join(", "))}</p>`).join("")}</div><h2>Soft skills</h2><p>${escape(softSkills.join(", "))}</p><h2>Certification</h2><h3>JavaScript Algorithms and Data Structures</h3><p>freeCodeCamp</p><h2>Volunteer experience</h2><h3>Media Team Volunteer</h3><p>YGC Innovation Festival 2026 · Yarl IT Hub</p></div></div></section>
</body></html>`;

const browser = await chromium.launch({
  ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: "chrome" }),
  headless: true,
});
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  await page.pdf({
    path: fileURLToPath(new URL("../public/resume.pdf", import.meta.url)),
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log("Updated public/resume.pdf from the portfolio content.");
} finally {
  await browser.close();
}
