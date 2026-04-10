# TVD Agency - Claude Code Instructions

## Design Skills (taste-skill)

When building or redesigning websites/web apps, apply the design skills located in `.claude/skills/`. These skills enforce premium, non-generic UI standards.

### Available Skills

| Skill | When to use |
|-------|-------------|
| **taste-skill** | Default for all new frontend builds. Covers layout, typography, colors, spacing, motion. |
| **soft-skill** | Premium agency-level UI ($150k+ aesthetic). Awwwards-tier with haptic depth and cinematic motion. |
| **redesign-skill** | Upgrading/auditing existing projects. Diagnoses generic patterns and applies targeted fixes. |
| **output-skill** | Enforces complete code output — no truncation, no placeholders, no `// ...` shortcuts. |
| **minimalist-skill** | Editorial/document-style interfaces. Warm monochrome, Notion/Linear inspired. |
| **brutalist-skill** | Swiss typographic + terminal aesthetics. Data-dense, industrial interfaces. |
| **stitch-skill** | Generates DESIGN.md files for Google Stitch compatibility. |

### How to apply

- **New website/app**: Read and follow `.claude/skills/taste-skill/SKILL.md` + `.claude/skills/output-skill/SKILL.md`
- **Premium/agency build**: Additionally read `.claude/skills/soft-skill/SKILL.md`
- **Redesigning existing project**: Read `.claude/skills/redesign-skill/SKILL.md`
- **Minimalist/editorial style requested**: Read `.claude/skills/minimalist-skill/SKILL.md`
- **Brutalist/industrial style requested**: Read `.claude/skills/brutalist-skill/SKILL.md`
- **Google Stitch project**: Read `.claude/skills/stitch-skill/SKILL.md`

Always read the relevant SKILL.md file(s) before writing frontend code.
