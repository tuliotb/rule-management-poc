# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Rule Management System** - a React-based web application built as a Proof of Concept (POC) for business demonstrations. It provides a web interface for managing SQL database tables with complex rule configurations.

The application manages 5 interconnected data entities:
1. **Providers** (read-only) - Provider records
2. **Triggers** (read-only) - Trigger types for rule execution
3. **RuleDefs** (editable) - Global rule definitions with DSL and default configs
4. **TriggerRules** (editable) - Mappings of rules to triggers
5. **ProviderTriggerRuleOverride** (fully manageable) - Provider-specific overrides

## Commands

### Development
```bash
npm run dev      # Start Vite dev server (typically runs on http://localhost:5173)
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Project Structure
```
rule-management-system/
├── src/
│   ├── assets/
│   ├── App.jsx       # Main application component with all rule management logic
│   ├── App.css
│   ├── index.css     # Tailwind CSS imports
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── vite.config.js    # Vite config with Tailwind v4 plugin
├── tailwind.config.js
├── eslint.config.js
├── CLAUDE.md
└── README.md
```

## Architecture

### Technology Stack

- **React 19** with functional components and hooks
- **Vite 7** as build tool and dev server
- **Tailwind CSS v4** (uses new `@import "tailwindcss"` syntax in `src/index.css`)
- **lucide-react** for icons (Plus, Trash2, Save, Search, Code, ChevronUp, ChevronDown)

### Tailwind CSS v4 Configuration

This project uses Tailwind CSS v4 with the **new setup method**:
- **Vite plugin**: `@tailwindcss/vite` is configured in `vite.config.js`
- **CSS import**: Uses `@import "tailwindcss"` instead of the v3 `@tailwind` directives
- **No PostCSS config needed**: The Tailwind Vite plugin handles everything (do not create `postcss.config.js`)
- `tailwind.config.js` is present but minimal (can be empty or contain basic theme extensions)
- All styling is done via utility classes directly in JSX

### State Management Pattern

The application uses **in-memory React state only** - no localStorage or sessionStorage. All data is managed through `useState` at the App component level:

```javascript
const [providers] = useState([...])      // Read-only
const [triggers] = useState([...])       // Read-only
const [ruleDefs, setRuleDefs] = useState([...])      // Editable
const [triggerRules, setTriggerRules] = useState([...])  // Editable
const [overrides, setOverrides] = useState([...])    // Fully manageable
```

### Data Model Relationships

- **TriggerRules** link `RuleDefs` and `Triggers` via `ruleId` and `triggerId`
- **Overrides** reference `TriggerRules` via `triggerRuleId` and `Providers` via `providerId`
- Helper lookup functions resolve IDs to names:
  - `getRuleName(ruleId)`
  - `getTriggerName(triggerId)`
  - `getProviderName(providerId)`

### Performance Optimization

All table filtering uses `useMemo` to prevent unnecessary re-renders:
```javascript
const filteredProviders = useMemo(() =>
  providers.filter(...), [providers, providerFilter]
);
```

### Key UX Features

1. **Search Filters**: Every table has a real-time search input
2. **Expandable DSL Editor**: Rule Definitions table has collapsible 30-line JSON editors
3. **Inline Editing**: Direct input fields for configs, orders, and enabled states
4. **CRUD Operations**: Add/delete overrides with automatic ID generation
5. **Save All**: Bottom-right button that logs all data to console and shows alert
6. **Excel-like Sorting & Filtering** (Trigger Rules table only):
   - Click column headers to sort ascending/descending with visual indicators (chevron icons)
   - Dropdown filters below each column header showing only existing values in that column
   - Master checkbox in header to enable/disable all rules at once
   - Filters are populated dynamically from actual table data

### Rule Definition DSL Structure

Each rule has two separate editable fields:
- `defaultConfig`: Simple text configuration (e.g., `{age:18}`)
- `dsl`: JSON DSL with structure:
  ```json
  {
    "conditions": [{"field": "...", "operator": "...", "value": ...}],
    "actions": [{"type": "...", "priority": "..."}]
  }
  ```

### Expandable UI Pattern

The DSL editor uses a `Set` to track expanded state:
```javascript
const [expandedRules, setExpandedRules] = useState(new Set());
```
Clicking the Code icon toggles expansion and changes icon color to blue when expanded.

### ID Generation Pattern

When adding new overrides:
```javascript
const newId = Math.max(...overrides.map(o => o.id), 0) + 1;
```

## Important Notes

- All data resets on page reload (in-memory state only)
- This is a POC focused on UI/UX demonstration, not production backend integration
- The "Save All Changes" button only logs data - no actual persistence
- Tables use alternating row colors (`index % 2 === 0` pattern)
- Focus states use blue rings (`focus:ring-2 focus:ring-blue-500`)
- **Do not create `postcss.config.js`** - Tailwind v4 via Vite plugin doesn't need it
