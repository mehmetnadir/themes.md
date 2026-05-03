#!/usr/bin/env node

import { Command } from "commander";
import { create } from "./commands/create.js";
import { validate } from "./commands/validate.js";
import { extractTokens } from "./commands/extract-tokens.js";
import { generatePreview } from "./commands/preview.js";
import { motionSave } from "./commands/motion-save.js";
import { patternSave } from "./commands/pattern-save.js";
import { odWatch } from "./commands/od-watch.js";

const program = new Command();

program
  .name("themes-md")
  .description("CLI for creating, validating, and publishing AI-ready themes")
  .version("0.1.0");

program
  .command("create <name>")
  .description("Scaffold a new theme with all required files")
  .option("-c, --category <category>", "Theme category", "landing")
  .option("-s, --stack <stack>", "Tech stack", "html")
  .option("-i, --industry <industry>", "Industry", "saas")
  .action(create);

program
  .command("validate [path]")
  .description("Validate a theme package against the format standard")
  .option("--fix", "Auto-fix common issues")
  .action(validate);

program
  .command("extract-tokens [path]")
  .description("Extract design tokens from HTML/CSS files")
  .option("-o, --output <file>", "Output file", "tokens/design-tokens.json")
  .action(extractTokens);

program
  .command("preview [path]")
  .description("Generate video preview and screenshots")
  .option("--no-video", "Skip video generation")
  .option("--no-screenshot", "Skip screenshot generation")
  .action(generatePreview);

program
  .command("motion-save <input-html>")
  .description("Capture a production HTML output to motion/captures/ for re-use")
  .requiredOption("-p, --project <slug>", "Project slug")
  .requiredOption("-s, --scene <name>", "Scene name")
  .option("-e, --effect <type>", "Effect type tag")
  .option("-t, --tags <list>", "Comma-separated tags")
  .option("-n, --notes <text>", "Free-form notes")
  .option("--force", "Overwrite existing capture")
  .action(motionSave);

program
  .command("pattern-save <project-slug>")
  .description("Save a design remix pattern to the Brain (Atelier Layer Pool 4)")
  .requiredOption("-d, --domain <list>", "Comma-separated domain tags")
  .option("-p, --pools <list>", "Comma-separated pool refs (external/X, awwwards/Y, motion/Z)")
  .option("-l, --locale <code>", "Locale code", "en")
  .option("-T, --tokens <json>", "Tokens JSON object string")
  .option("-o, --outcome <state>", "shipped|iterated|abandoned", "shipped")
  .option("-s, --score <int>", "Subjective score 1-10")
  .option("-n, --notes <text>", "Free-form notes")
  .option("--force", "Overwrite existing pattern")
  .action(patternSave);

program
  .command("od-watch <action>")
  .description("Watch Open Design artifacts and auto-capture to motion/captures/ (action: start|stop|status)")
  .action(odWatch);

program.parse();
