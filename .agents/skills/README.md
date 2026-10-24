# Project Skills

Skills placed here are **auto-discovered** – no registration needed.

## Layout

```
.agents/skills/
└── <skill-name>/
    ├── SKILL.md          # required: frontmatter + instructions
    ├── scripts/          # optional helper scripts
    ├── examples/         # optional reference implementations
    ├── resources/        # optional templates/assets
    └── references/       # optional longer docs
```

## SKILL.md format

```markdown
---
name: my-skill
description: What it does and WHEN to use it (this text is used for matching).
---

# My Skill

Step-by-step instructions (keep under ~500 lines; move extras to references/).
```

## Installing a third-party skill

Copy (or `git clone`) the skill folder into `.agents/skills/`:

```bash
git clone <repo-url> .agents/skills/<skill-name>
# or
cp -r /path/to/skill .agents/skills/
```

## Using skills from outside this repo

Create `.agents/skills.json` to reference external folders:

```json
{
  "entries": [{ "path": "../shared-skills" }],
  "exclude": []
}
```

See `add-component/` for an example skill.
