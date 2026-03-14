# Copilot Workspace Instructions for uigen

## Overview
This workspace is a Next.js 15 + React 19 project for AI-powered React component generation. It uses a virtual file system, live preview, and integrates with Anthropic Claude AI. The agent should follow these instructions to maximize productivity and avoid common pitfalls.

## Build & Test Commands
- **Setup:** `npm run setup` (installs dependencies, generates Prisma client, runs DB migrations)
- **Development:** `npm run dev` (starts app at http://localhost:3000)
- **Build:** `npm run build`
- **Start:** `npm run start`
- **Lint:** `npm run lint`
- **Test:** `npm run test` (uses Vitest)
- **DB Reset:** `npm run db:reset`

## Key Conventions
- All React projects must have a root `/App.jsx` file as the entrypoint.
- Use Tailwind CSS for styling, not hardcoded styles.
- Use import aliases from `components.json` (e.g., `@/components`, `@/lib/utils`).
- Do not create HTML files; the virtual file system is used for all code.
- For new projects, always begin by creating `/App.jsx`.
- All imports for non-library files should use `@/` alias.

## Architecture & Component Boundaries
- The workspace is organized with a virtual file system (see `src/lib/file-system.ts`).
- Main UI is in `src/app/main-content.tsx`.
- File system context: `src/lib/contexts/file-system-context.tsx`.
- File tree: `src/components/editor/FileTree.tsx`.
- Chat interface: `src/components/chat/ChatInterface.tsx`.
- Code editor: `src/components/editor/CodeEditor.tsx`.
- Preview: `src/components/preview/PreviewFrame.tsx`.

## Potential Pitfalls
- Do not write files to disk; use the virtual file system.
- Ensure all imports use the correct alias (see `components.json`).
- Prisma client is generated in `src/generated/prisma`.
- The app expects a valid `.env` file for Anthropic API key, but can run without it.

## Example Prompts
- "Create a calculator component using React and Tailwind."
- "Generate a contact form and show it in the preview."
- "Export the generated code for a card component."

## Agent Customization Suggestions
- Create agent instructions for frontend, backend, and test files using `applyTo` patterns.
- Add hooks for file system operations and code generation tools.
- Propose skills for handling virtual file system, code transformation, and prompt generation.

---

For more details, see the README.md and components.json for project structure and conventions.
