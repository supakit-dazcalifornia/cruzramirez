# GETCHOMAN - Employee Management System

A modern, type-safe employee management system built with Next.js 16, React 19, and TypeScript. Designed for developers who value clean architecture, performance, and maintainability.

---

## 🎯 Project Overview

GETCHOMAN is a full-stack web application that provides:

- **User Authentication** - Secure login and registration with password hashing
- **Role-Based Access Control** - Admin and Staff roles with permission management
- **Employee Management** - Create, read, update, and delete employee records
- **Filtering & Search** - Advanced filtering by department and other criteria
- **User Profile** - Avatar management and user settings
- **Real-time State** - Client-side state management with Zustand

### Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16.2.10 (App Router) |
| **UI Library** | React 19.2.4 |
| **Language** | TypeScript 5 |
| **Database** | PostgreSQL with Drizzle ORM |
| **Styling** | Tailwind CSS 4 with PostCSS |
| **Components** | shadcn/ui Base UI |
| **State Management** | Zustand 5 |
| **Authentication** | jose (JWT), bcryptjs |
| **Testing** | Playwright |
| **Icons** | Lucide React |

---

## 📁 Project Structure

```
cruzramirez/
├── app/                           # Next.js App Router
│   ├── (auth)/                    # Authentication route group
│   │   ├── login/
│   │   │   ├── page.tsx           # Login page
│   │   │   └── login-form.tsx     # Login form component
│   │   ├── register/
│   │   │   ├── page.tsx           # Registration page
│   │   │   └── register-form.tsx  # Registration form component
│   │   ├── actions.ts             # Auth server actions
│   │   └── layout.tsx             # Auth layout (public pages)
│   ├── (main)/                    # Protected route group
│   │   ├── dashboard/
│   │   │   ├── emlpoyee/          # Employee management
│   │   │   │   ├── page.tsx       # Employee list view
│   │   │   │   ├── new/page.tsx   # Create employee
│   │   │   │   ├── [id]/edit/     # Edit employee
│   │   │   │   ├── employee-form.tsx      # Reusable form
│   │   │   │   ├── employee-table.tsx     # Data table
│   │   │   │   ├── employee-filters.tsx   # Filter component
│   │   │   │   └── actions.ts     # Employee server actions
│   │   ├── settings/
│   │   │   ├── page.tsx           # Settings page
│   │   │   └── avatar-form.tsx    # Avatar upload form
│   │   └── layout.tsx             # Main layout (protected pages)
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Landing page
│   ├── not-found.tsx              # 404 page
│   └── favicon.ico
├── components/                    # Reusable React components
│   ├── ui/                        # UI primitives (shadcn/ui)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── card.tsx
│   │   ├── table.tsx
│   │   ├── select.tsx
│   │   └── avatar.tsx
│   ├── Navbar.tsx                 # Top navigation bar
│   └── Sidebar.tsx                # Side navigation
├── lib/                           # Utility functions & core logic
│   ├── db/
│   │   ├── index.ts               # Database client
│   │   └── schema.ts              # Drizzle schema definitions
│   ├── auth/
│   │   ├── session.ts             # Session management
│   │   ├── dal.ts                 # Data access layer
│   │   └── password.ts            # Password utilities
│   ├── stores/
│   │   └── employee-filter-store.ts # Zustand store
│   └── utils.ts                   # Helper utilities
├── tests/                         # Playwright test files
├── playwright.config.ts           # Playwright configuration
├── next.config.ts                 # Next.js configuration
├── tsconfig.json                  # TypeScript configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── package.json                   # Dependencies
├── CLAUDE.md                      # Claude Code instructions
├── AGENTS.md                      # Agent configurations
└── PROJECT.md                     # This file

```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- PostgreSQL 14+
- npm, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd cruzramirez

# Install dependencies
npm install
# or
pnpm install
# or
bun install

# Setup environment variables
cp .env.example .env.local

# Database setup
npm run db:generate
npm run db:push

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

### Environment Variables

Create a `.env.local` file:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/getchoman
JWT_SECRET=your-secret-key-min-32-characters
NODE_ENV=development
```

---

## 🏗️ Architecture & Patterns

### 1. Authentication Flow

```
User Input (Login Form)
    ↓
Server Action (lib/auth/actions.ts)
    ↓
Verify Credentials (bcrypt check)
    ↓
Create JWT Session (jose)
    ↓
Set HTTP-Only Cookie
    ↓
Redirect to Dashboard
```

**Key Files:**
- `app/(auth)/actions.ts` - Authentication logic
- `lib/auth/session.ts` - Session token creation/verification
- `lib/auth/password.ts` - Password hashing and verification
- `lib/auth/dal.ts` - Data access for user queries

### 2. Server Actions Pattern

This project uses Next.js Server Actions for safe server-side operations:

```typescript
// app/(main)/dashboard/emlpoyee/actions.ts
"use server"

export async function createEmployee(formData: NewEmployee) {
  const session = await verifySession()
  if (session.role !== "admin") {
    throw new Error("Unauthorized")
  }
  return db.insert(employees).values(formData)
}
```

**Benefits:**
- Type-safe RPC calls from client to server
- Automatic form serialization
- Built-in security context (session verification)
- No need for separate API routes

### 3. Route Groups & Layouts

Protected and public routes use Next.js route groups:

```
(auth)     → Public routes (login, register)
(main)     → Protected routes (dashboard, settings)
```

Each route group has its own layout for consistent styling and navigation.

### 4. Component Hierarchy

```
RootLayout (globals.css, fonts)
  ├── (auth)Layout
  │   ├── LoginPage
  │   └── RegisterPage
  └── (main)Layout
      ├── Navbar
      ├── Sidebar
      └── Page Content
          ├── EmployeePage
          │   ├── EmployeeFilters
          │   └── EmployeeTable
          │       └── EmployeeRow
          ├── SettingsPage
          │   └── AvatarForm
          └── ...
```

### 5. Database Schema Design

```
users table
├── id (primary key)
├── name
├── email (unique)
├── passwordHash
├── role (enum: admin, staff)
├── avatarUrl
└── createdAt

employees table
├── id (primary key)
├── firstName
├── lastName
├── email (unique)
├── position
├── department
└── createdAt
```

---

## 💻 Development Workflow

### Running the Application

```bash
# Development mode (with hot reload)
npm run dev

# Production build
npm run build
npm start

# Run tests
npm test

# Run tests in UI mode
npm run test:ui

# Debug tests
npm run test:debug
```

### Database Operations

```bash
# Generate migrations
npm run db:generate

# Run migrations
npm run db:migrate

# Push schema changes
npm run db:push

# Open Drizzle Studio (GUI)
npm run db:studio
```

### Linting

```bash
# Run ESLint
npm run lint

# Fix linting errors
npm run lint --fix
```

---

## 🎨 Code Style Guide

### Naming Conventions

| Pattern | Example | Usage |
|---------|---------|-------|
| **PascalCase** | `UserProfile`, `EmployeeForm` | Components, Types, Interfaces |
| **camelCase** | `getUserById`, `isAdmin` | Functions, Variables, Methods |
| **kebab-case** | `employee-filter`, `auth-dal` | File names (non-components) |
| **CONSTANT_CASE** | `MAX_FILE_SIZE`, `DEFAULT_TIMEOUT` | Constants |

### Component Structure

Follow this structure for all React components:

```typescript
// components/ui/button.tsx
"use client"  // if interactive

import React from "react"
import { cn } from "@/lib/utils"

// Types
interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary"
  size?: "sm" | "md" | "lg"
}

// Component
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "font-medium rounded-lg transition-colors",
        // Variant styles
        variant === "primary" && "bg-blue-600 text-white hover:bg-blue-700",
        variant === "secondary" && "bg-gray-200 text-gray-900 hover:bg-gray-300",
        // Size styles
        size === "sm" && "px-3 py-1 text-sm",
        size === "md" && "px-4 py-2 text-base",
        size === "lg" && "px-6 py-3 text-lg",
        className
      )}
      {...props}
    />
  )
)

Button.displayName = "Button"

export { Button }
```

**Key Points:**
- Use `React.forwardRef` for UI primitives to support ref forwarding
- Extend HTML attributes for native element support
- Use `cn()` utility for conditional class merging
- Always set `displayName` for debugging
- Keep component logic simple and focused

### Server Actions

```typescript
// app/(main)/dashboard/emlpoyee/actions.ts
"use server"

import { db } from "@/lib/db"
import { employees } from "@/lib/db/schema"
import { verifySession } from "@/lib/auth/dal"

// Type-safe action
export async function createEmployee(formData: NewEmployee) {
  // 1. Verify session & permissions
  const session = await verifySession()
  if (session.role !== "admin") {
    throw new Error("Unauthorized")
  }

  // 2. Validate input
  if (!formData.email.includes("@")) {
    throw new Error("Invalid email")
  }

  // 3. Execute database operation
  try {
    const result = await db.insert(employees).values(formData)
    return { success: true, id: result.insertId }
  } catch (error) {
    throw new Error("Failed to create employee")
  }
}
```

**Best Practices:**
- Always verify session and permissions first
- Use try-catch for database operations
- Return predictable, type-safe responses
- Log errors for debugging (in production)
- Never expose sensitive information in errors

### Form Components

```typescript
// components/employee-form.tsx
"use client"

import { FormEvent } from "react"
import { createEmployee } from "./actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function EmployeeForm() {
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string>()

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(undefined)

    const formData = new FormData(e.currentTarget)
    
    try {
      await createEmployee({
        firstName: formData.get("firstName") as string,
        lastName: formData.get("lastName") as string,
        email: formData.get("email") as string,
        position: formData.get("position") as string,
        department: formData.get("department") as string,
      })
      // Redirect or show success
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="firstName"
        placeholder="First name"
        required
        disabled={isLoading}
      />
      {error && <div className="text-red-600">{error}</div>}
      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Creating..." : "Create Employee"}
      </Button>
    </form>
  )
}
```

### State Management with Zustand

```typescript
// lib/stores/employee-filter-store.ts
import { create } from "zustand"

interface FilterState {
  department: string
  searchQuery: string
  // Actions
  setDepartment: (dept: string) => void
  setSearchQuery: (query: string) => void
  reset: () => void
}

export const useEmployeeFilters = create<FilterState>((set) => ({
  department: "",
  searchQuery: "",
  setDepartment: (dept) => set({ department: dept }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  reset: () => set({ department: "", searchQuery: "" }),
}))
```

**Usage in Components:**
```typescript
import { useEmployeeFilters } from "@/lib/stores/employee-filter-store"

export function EmployeeFilters() {
  const { department, setDepartment } = useEmployeeFilters()
  
  return (
    <select value={department} onChange={(e) => setDepartment(e.target.value)}>
      <option value="">All Departments</option>
      {/* ... */}
    </select>
  )
}
```

---

## 🔒 Security Patterns

### Authentication

```typescript
// lib/auth/session.ts
import { jwtVerify, SignJWT } from "jose"

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || ""
)

export async function createSession(userId: number, role: string) {
  const token = await new SignJWT({ userId, role })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("24h")
    .sign(JWT_SECRET)

  // Set HTTP-only cookie (prevents XSS)
  const response = new Response()
  response.cookies.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 86400, // 24 hours
  })
  return response
}

export async function verifySession() {
  const cookie = cookies().get("session")?.value
  
  if (!cookie) {
    throw new Error("No session")
  }

  const verified = await jwtVerify(cookie, JWT_SECRET)
  return verified.payload as SessionPayload
}
```

### Password Security

```typescript
// lib/auth/password.ts
import bcryptjs from "bcryptjs"

export async function hashPassword(password: string) {
  return bcryptjs.hash(password, 10)
}

export async function verifyPassword(
  password: string,
  hash: string
) {
  return bcryptjs.compare(password, hash)
}
```

### Role-Based Access Control

```typescript
// Pattern used throughout the app
export async function deleteEmployee(id: number) {
  const session = await verifySession()
  
  // Only admins can delete
  if (session.role !== "admin") {
    throw new Error("Unauthorized - Admin only")
  }

  return db.delete(employees).where(eq(employees.id, id))
}
```

---

## 🧪 Testing

### Playwright Configuration

```typescript
// playwright.config.ts
import { defineConfig, devices } from "@playwright/test"

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
})
```

### Test Example

```typescript
// tests/employee.spec.ts
import { test, expect } from "@playwright/test"

test("admin can create employee", async ({ page }) => {
  // Login as admin
  await page.goto("/login")
  await page.fill("input[name=email]", "admin@test.com")
  await page.fill("input[name=password]", "password")
  await page.click("button[type=submit]")

  // Navigate to create employee
  await page.goto("/dashboard/emlpoyee/new")
  
  // Fill form
  await page.fill("input[name=firstName]", "John")
  await page.fill("input[name=lastName]", "Doe")
  await page.fill("input[name=email]", "john@test.com")
  await page.fill("input[name=position]", "Developer")
  await page.click("button[type=submit]")

  // Verify success
  await expect(page).toHaveURL("/dashboard/emlpoyee")
  await expect(page.locator("text=John Doe")).toBeVisible()
})
```

---

## 📚 Styling Guidelines

### Tailwind CSS Best Practices

```typescript
// ✅ Good - Use semantic class combinations
className="flex items-center justify-between gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"

// ❌ Avoid - Too many inline classes
className="flex flex-row items-center justify-space-between gap-4 p-4 bg-white rounded-lg shadow-sm"

// ✅ Good - Use cn() utility for conditionals
const buttonClass = cn(
  "px-4 py-2 rounded-lg font-medium transition-colors",
  variant === "primary" && "bg-blue-600 text-white hover:bg-blue-700",
  variant === "secondary" && "bg-gray-200 text-gray-900 hover:bg-gray-300",
  isDisabled && "opacity-50 cursor-not-allowed"
)
```

### CSS Variables

Define custom properties in `globals.css`:

```css
:root {
  --color-primary: #3b82f6;
  --color-secondary: #6b7280;
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-primary: #60a5fa;
  }
}
```

---

## 🚀 Performance Tips

### Next.js Optimization

```typescript
// 1. Use dynamic imports for large components
import dynamic from "next/dynamic"

const HeavyChart = dynamic(() => import("@/components/Chart"), {
  loading: () => <p>Loading chart...</p>,
})

// 2. Enable incremental static regeneration
export const revalidate = 60 // Revalidate every 60 seconds

// 3. Optimize images
import Image from "next/image"

<Image
  src="/avatar.jpg"
  alt="User avatar"
  width={200}
  height={200}
  priority
/>

// 4. Use React.memo for expensive components
const EmployeeRow = React.memo(({ employee }) => {
  return <tr>{/* ... */}</tr>
})
```

### Database Query Optimization

```typescript
// ❌ Slow - N+1 queries
const employees = await db.select().from(employees)
for (const emp of employees) {
  const user = await db.select().from(users).where(eq(users.id, emp.userId))
}

// ✅ Fast - Single query with joins
const result = await db
  .select()
  .from(employees)
  .innerJoin(users, eq(employees.userId, users.id))
```

---

## 🐛 Debugging

### Development Tools

```bash
# Check for type errors
npx tsc --noEmit

# Analyze bundle size
npm run build -- --analyze

# Profile performance
npm run dev -- --experimental-debug
```

### Logging Pattern

```typescript
// lib/utils.ts
export function logger(context: string) {
  return {
    info: (message: string, data?: any) => {
      console.log(`[${context}] ${message}`, data || "")
    },
    error: (message: string, error?: any) => {
      console.error(`[${context}] ${message}`, error || "")
    },
    debug: (message: string, data?: any) => {
      if (process.env.NODE_ENV === "development") {
        console.debug(`[${context}] ${message}`, data || "")
      }
    },
  }
}

// Usage
const log = logger("EmployeeService")
log.info("Creating new employee", { email })
log.error("Failed to save employee", error)
```

---

## 📦 Dependencies Overview

| Package | Version | Purpose |
|---------|---------|---------|
| **next** | 16.2.10 | React framework for production |
| **react** | 19.2.4 | UI library |
| **typescript** | 5 | Type safety |
| **drizzle-orm** | 0.45.2 | Type-safe SQL query builder |
| **postgres** | 3.4.9 | PostgreSQL client |
| **tailwindcss** | 4 | Utility-first CSS |
| **zod** | 4.4.3 | TypeScript-first schema validation |
| **zustand** | 5.0.14 | Lightweight state management |
| **jose** | 6.2.3 | JWT handling |
| **bcryptjs** | 3.0.3 | Password hashing |
| **lucide-react** | 1.24.0 | Icon library |
| **class-variance-authority** | 0.7.1 | Type-safe component variants |

---

## 🔄 Workflow Best Practices

### Creating a New Feature

```
1. Create new route in app/
2. Add database schema (if needed) in lib/db/schema.ts
3. Create server actions in app/route/actions.ts
4. Build UI components in components/
5. Write tests in tests/
6. Test locally with npm run dev
7. Run full test suite: npm test
8. Commit with clear message
```

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/employee-export

# Make changes and commit
git add .
git commit -m "feat: add CSV export for employees"

# Push and create PR
git push origin feature/employee-export

# After review, merge to main
git merge feature/employee-export
```

### Code Review Checklist

- [ ] TypeScript types are correct
- [ ] No console.logs in production code
- [ ] Error handling is in place
- [ ] Tests are passing
- [ ] No security vulnerabilities
- [ ] Performance considerations addressed
- [ ] Documentation updated

---

## 🌐 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Setup

```env
# .env.production
DATABASE_URL=postgresql://...
JWT_SECRET=your-production-secret
NODE_ENV=production
```

### Vercel Deployment

```bash
# Connect to Vercel
npm install -g vercel
vercel login
vercel link

# Deploy
vercel deploy --prod
```

---

## 📖 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [Drizzle ORM Guide](https://orm.drizzle.team)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Playwright Testing Guide](https://playwright.dev)

---

## ❓ FAQ

**Q: How do I add a new role type?**
A: Update `roleEnum` in `lib/db/schema.ts`, generate migration, and update permission checks.

**Q: Can I use different authentication method?**
A: Yes, replace JWT logic in `lib/auth/session.ts` with your preferred method.

**Q: How do I handle form validation?**
A: Use Zod schemas and validate in server actions before database operations.

**Q: What's the testing strategy?**
A: Use Playwright for end-to-end tests covering critical user flows.

---

**Last Updated:** 2026-07-18  
**Maintained by:** Development Team  
**Version:** 1.0.0
