# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Farm Management System (FMS)** - A comprehensive farm management application for tracking livestock operations, inventory, financials, and batch lifecycle management. Currently in **pre-implementation phase** with complete requirements documentation but no source code yet.

**Key Project Links:**
- SRS Document: [Document/02_Requirements/FMS_Software Requirement Specification.docx](Document/02_Requirements/FMS_Software Requirement Specification.docx)
- Context Diagram: [Document/02_Requirements/Use Cases/FMS_Context_Diagram.drawio](Document/02_Requirements/Use Cases/FMS_Context_Diagram.drawio)
- Development Workflow: [docs/dev/development-workflow.md](docs/dev/development-workflow.md)
- Code Conventions: [docs/conventions/code-conventions.md](docs/conventions/code-conventions.md)

## Architecture Overview

### System Context (4 External Entities)

The FMS interacts with 4 primary actor types:

1. **Farm Owner/Admin** - Receives statistical reports, growth charts, profit reports, operation history; Configures system settings, user permissions, farming quotas, batch configurations
2. **Livestock Worker** - Submits daily livestock logs (mortality, egg count), feed consumption, health/disease status; Receives daily work schedules, vaccination checklists, low supply alerts
3. **Accountant** - Submits receipt/expense vouchers, supplier import info, attendance data, sales invoices; Receives actual inventory reports, payroll sheets, customer/agency debt lists
4. **Farm Management System (FMS)** - Central system processing all operations

### Workflow Categories

**Core workflows defined in [Document/02_Requirements/Workflows/](Document/02_Requirements/Workflows/):**
- Batch lifecycle management (FMS_Batch_Lifecycle_Workflow.drawio)
- Finance and attendance tracking (FMS_Finance_Attendance_Workflow.drawio)
- Inventory and supply chain (FMS_Inventory_Supply_Workflow.drawio)

### Use Cases by Role

All use cases stored as DrawIO diagrams in [Document/02_Requirements/Use Cases/](Document/02_Requirements/Use Cases/):
- `UC_Farm_Owner.drawio` - Farm owner/administrative functions
- `UC_Livestock_Worker.drawio` - Daily livestock tracking operations
- `UC_Accountant.drawio` - Financial and payroll functions

## Documentation Structure

```
Document/
├── 00_Workflows/          # General project workflows
├── 01_Business/           # Business goals, personas
│   └── Personas/          # User persona definitions
├── 02_Requirements/       # Functional requirements
│   ├── Use Cases/         # DrawIO use case diagrams
│   └── Workflows/         # System workflow diagrams
├── 03_Design/             # Technical design
│   ├── 01_Architecture/   # System architecture diagrams
│   ├── 02_Database_Design/ # Database schemas, ERD
│   └── 03_UIUX/           # Wireframes, UI/UX mockups
└── 04_Project_Management/ # Project plans, meeting notes
    ├── Meeting Notes/
    └── Plans/
```

### Development Directories

```
Developments/              # Source code (currently empty - pre-implementation)
Testing/                   # Test files
├── 01_UT/                # Unit tests
└── 02_IT/                # Integration tests
docs/                      # Technical documentation
├── adr/                   # Architecture Decision Records
├── conventions/           # Code conventions, style guides
└── dev/                   # Development setup guides
```

## Project Conventions

### Naming Conventions (from docs/conventions/code-conventions.md)

**Files & Folders:**
- Folders: kebab-case (`use-cases`, `project-management`)
- Components: PascalCase (`LivestockTracker.tsx`, `BatchManager.tsx`)
- Functions: camelCase (`formatDateTime()`, `calculateBatchYield()`)
- Database: SCREAMING_SNAKE_CASE for tables (`LIVESTOCK_BATCH`, `INVENTORY`)

**File Naming for Tests:**
```
[component|unit|integration]/[should behavior] when [condition].test.[ts|tsx|py]
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):
```
type(scope): subject

body

BREAKING CHANGE: (if applicable)
```

**Types:** `feat`, `fix`, `docs`, `test`, `refactor`, `chore`
**Scopes:** `batch`, `inventory`, `finance`, `livestock`, `database`

## Tech Stack Considerations

Per [docs/dev/development-workflow.md](docs/dev/development-workflow.md), pending final decision:

**Recommended Stack:**
- **Frontend:** Next.js 14+ (App Router) + React 18+ + TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Next.js API routes (for MVP simplicity)
- **Database:** PostgreSQL (production) / SQLite (development)
- **ORM:** Prisma or Drizzle
- **Testing:** Jest/Vitest (unit) + Playwright (E2E)

## Project Status & Next Steps

Per `.claude/project-memory.md`, current priorities:

1. **Architecture detailed design** in `Document/03_Design/01_Architecture/`
   - System context diagram
   - Component architecture
   - API design

2. **Database schema** in `Document/03_Design/02_Database_Design/`
   - ERD for all entities
   - Migration strategy
   - Sample data

3. **UI/UX mockups** in `Document/03_Design/03_UIUX/`
   - Livestock worker dashboard
   - Farm owner admin portal
   - Accountant reporting interface

4. **Tech stack finalization** - Decision pending architecture review

5. **Implementation planning** in `Document/04_Project_Management/Plans/`
   - Sprint planning (2-week sprints recommended)
   - Milestone timeline

## Important Constraints

- **Scale:** Designed for small to medium farm operations
- **Performance targets:** <2 second page loads, <1 second data fetches
- **User efficiency:** Critical workflows in 3-clicks or fewer
- **Audit trail:** Log all data modifications for compliance

## Documentation Tools

- **Diagrams:** DrawIO (`.drawio` files)
- **Requirements:** Word (.docx) for SRS, Markdown for technical docs
- **Templates:** See [Templates/](Templates/) folder including:
  - `project_structure_template.md` - Standard project layout
  - `ADR_Template.md` - Architecture Decision Record template

## Key Files to Reference

- **SRS:** `Document/02_Requirements/FMS_Software Requirement Specification.docx`
- **Use Cases:** `Document/02_Requirements/Use Cases/*.drawio`
- **Workflows:** `Document/02_Requirements/Workflows/*.drawio`
- **Context Diagram:** `Document/02_Requirements/Use Cases/FMS_Context_Diagram.drawio`
- **Business Goals:** `Document/01_Business/` (pending content)
- **Project Memory:** `.claude/project-memory.md`
- **Role Definitions:** `Document/02_Requirements/Role.pdf`