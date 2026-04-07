# Skill Blueprints

These are the first skills/planners I recommend for this project. I am keeping them as blueprints in the repo first so we can refine them before turning them into installable Codex skills.

## 1. `finance-saas-planner`

Purpose:

- Turn product ideas into milestones, feature slices, and implementation order

Should trigger when:

- We want roadmap breakdowns
- We want MVP trimming
- We want task sequencing before coding

Resources:

- `references/product-scope.md`
- `references/domain-model.md`

## 2. `finance-schema-designer`

Purpose:

- Design and evolve the database schema for months, categories, and transactions

Should trigger when:

- We are changing entities
- We need migrations
- We are discussing relations and constraints

Resources:

- `references/erd.md`
- `references/business-rules.md`

## 3. `finance-dashboard-builder`

Purpose:

- Build dashboard pages, charts, filters, and admin navigation for the app

Should trigger when:

- We are creating screens
- We are refining dashboard UX
- We are building CRUD flows in the frontend

Resources:

- `references/ui-map.md`
- `assets/dashboard-wireframes/`

## 4. `spreadsheet-importer`

Purpose:

- Read spreadsheet structures and map them into transactions, categories, and monthly summaries

Should trigger when:

- We start importing the legacy Excel model
- We need column mapping rules
- We are validating imported financial data

Resources:

- `references/excel-mapping.md`
- `scripts/normalize-import.*`

## 5. `finance-rules-checker`

Purpose:

- Validate balances, totals, month closing rules, and category consistency

Should trigger when:

- We need to verify calculations
- We are debugging totals
- We are reviewing business rules

Resources:

- `references/calculation-rules.md`
- `scripts/check-balances.*`

## Recommended Order

Start with:

1. `finance-saas-planner`
2. `finance-schema-designer`
3. `finance-dashboard-builder`

Then add:

4. `spreadsheet-importer`
5. `finance-rules-checker`

## Next Step

After you confirm the stack, I can convert the first two blueprints into real Codex skills and scaffold the app.
