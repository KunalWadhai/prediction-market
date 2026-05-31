# Prediction Market

A Turbo monorepo for prediction market applications, built with Bun as the package manager.

## 📦 Workspace Structure

- **apps/** - Application packages
- **packages/** - Shared library packages

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.0 or higher

### Installation

```bash
bun install
```

### Development

Start the development server for all packages:

```bash
bun run dev
```

### Building

Build all packages:

```bash
bun run build
```

### Linting

Run linters across all packages:

```bash
bun run lint
```

### Testing

Run tests across all packages:

```bash
bun run test
```

### Type Checking

Run type checking:

```bash
bun run type-check
```

## 📚 Turbo Tasks

This monorepo uses [Turbo](https://turbo.build) for task orchestration. The following tasks are defined:

- `build` - Build all packages with dependency tracking
- `dev` - Start development servers
- `lint` - Run linters
- `test` - Run tests
- `type-check` - Run type checkers
- `format` - Format code

## 📝 License

MIT
