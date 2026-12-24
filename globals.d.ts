// Plain (non-module) CSS side-effect imports. Next.js only ships declarations for
// `*.module.css`, so `import "./globals.css"` is otherwise unresolvable to the
// type checker. Required by oxlint's type-aware mode (`typeCheck: true`).
declare module "*.css";
