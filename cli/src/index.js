#!/usr/bin/env node

import { Command } from "commander";
import { create } from "./commands/create.js";
import { validate } from "./commands/validate.js";
import { extractTokens } from "./commands/extract-tokens.js";
import { generatePreview } from "./commands/preview.js";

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

program.parse();
