# 🤖 Supervea

**An AI-powered Virtual Executive Assistant that Understands You**

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

## ✨ What is Supervea?

Meet **Supervea** - Your trusted AI-powered virtual executive assistant that smartly manages your daily fragmented tasks. An intuitive co-pilot that provides reminders, strategic insights, and helps with travel plans, meal coordination and all your email and calendar scheduling requirements.

### 🎯 Key Benefits

- **🕐 Reduce your Admin by up to 50%**
- **⏰ Reclaim 5 Hours of your Time every Week**
- **🎯 Achieve up to 80% of your Weekly Goals**

### 🚀 Features

- **Smart Task Management**: Intelligently prioritizes and organizes your daily tasks
- **Strategic Insights**: Provides data-driven recommendations for better productivity
- **Travel Planning**: Seamlessly coordinates travel arrangements and itineraries
- **Meal Coordination**: Manages meal planning and dietary preferences
- **Email Management**: Streamlines email workflows and responses
- **Calendar Scheduling**: Optimizes meeting schedules and time blocks
- **Reminder System**: Proactive notifications for important deadlines
- **Goal Tracking**: Monitors progress towards weekly and monthly objectives

## 🛠️ Tech Stack

- **Framework**: [Next.js 15.5.2](https://nextjs.org/) with App Router & Turbopack
- **Language**: [TypeScript 5](https://www.typescriptlang.org/) with strict type checking
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) for modern, responsive design
- **Code Quality**: [Biome](https://biomejs.dev/) + [Ultracite](https://github.com/biomejs/ultracite) for lightning-fast linting & formatting
- **Package Manager**: [PNPM](https://pnpm.io/) (strictly enforced)
- **Git Hooks**: [Husky](https://typicode.github.io/husky/) for automated code quality checks
- **Commit Standards**: [Conventional Commits](https://www.conventionalcommits.org/) with automated validation

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18 or higher
- **PNPM**: Version 9.0.0 or higher (strictly required)

### Installing PNPM

If you don't have PNPM installed:

```bash
# Install via npm
npm install -g pnpm@latest

# Or via Homebrew (macOS)
brew install pnpm

# Or via Winget (Windows)
winget install pnpm

# Verify installation
pnpm --version
```

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/Supervea/supervea
cd supervea
```

### 2. Install Dependencies

```bash
# Install all dependencies (only PNPM is allowed)
pnpm install
```

> **⚠️ Important**: This project strictly enforces PNPM usage. If you try to use `npm` or `yarn`, the installation will fail with an error.

### 3. Start Development Server

```bash
# Start the development server with Turbopack
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📝 Available Scripts

| Command       | Description                                        |
| ------------- | -------------------------------------------------- |
| `pnpm dev`    | Start development server with Turbopack            |
| `pnpm build`  | Build the application for production               |
| `pnpm start`  | Start the production server                        |
| `pnpm lint`   | Run Ultracite + Biome linter to check code quality |
| `pnpm format` | Format code using Ultracite + Biome formatter      |

## ⚙️ Configuration Details

### Package Manager Enforcement

This project uses **strict package manager enforcement**:

- **`.npmrc`**: Contains `engine-strict=true` to enforce PNPM usage
- **`package.json`**: Includes `preinstall` script that blocks npm/yarn
- **Git hooks**: Pre-commit hook checks for lock files from other package managers

### Code Quality & Standards

- **Biome + Ultracite**: Lightning-fast linting and formatting
- **Husky Git Hooks**: Automated pre-commit formatting and commit message validation
- **Conventional Commits**: Standardized commit message format
- **TypeScript Strict Mode**: Maximum type safety with strict null checks

### Development Features

- **Turbopack**: Next.js's new bundler for faster development builds
- **Hot Reload**: Instant page updates during development
- **Path Aliases**: Clean imports using `@/*` for `src/*`
- **Modern CSS**: Tailwind CSS 4 with PostCSS integration

## 🚨 Troubleshooting

### Common Issues

1. **"only-allow" error when using npm/yarn**

   ```bash
   Error: This project requires PNPM to manage dependencies
   ```

   **Solution**: Use `pnpm install` instead of `npm install` or `yarn install`

2. **Node.js version compatibility**

   ```bash
   Error: Required Node.js version >=18
   ```

   **Solution**: Update Node.js to version 18 or higher

3. **PNPM version compatibility**
   ```bash
   Error: Required PNPM version >=9.0.0
   ```
   **Solution**: Update PNPM using `npm install -g pnpm@latest`

### Development Issues

- **Port 3000 already in use**: Use `pnpm dev -- -p 3001` to run on a different port
- **Build errors**: Run `pnpm lint` to check for code quality issues
- **Type errors**: Ensure all TypeScript dependencies are properly installed

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** (code will be automatically formatted on commit)
4. **Follow conventional commit format**: `feat: add amazing feature`
5. **Push to the branch**: `git push origin feature/amazing-feature`
6. **Open a Pull Request**

### Commit Message Format

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope?): description

Examples:
feat: add user authentication
fix: resolve calendar sync issue
docs: update setup instructions
style: improve responsive design
```

**Allowed types**: `ci`, `chore`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `assets`, `major`

## 📜 License

This project is licensed under the [MIT License](./LICENSE) - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/) - The React Framework for Production
- Styled with [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- Code quality by [Biome](https://biomejs.dev/) - One toolchain for your web project
- Enhanced with [Ultracite](https://github.com/biomejs/ultracite) - AI-friendly code generation rules

---

**Made with ❤️ by the Supervea Team**

_Empowering productivity through intelligent automation_
