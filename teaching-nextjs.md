---
marp: true
theme: default
paginate: true
backgroundColor: #fff
style: |
  section {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  h1 {
    color: #000;
    font-size: 2.5em;
    margin: 0 0 20px 0;
  }
  h2 {
    color: #0070f3;
    font-size: 1.8em;
    margin: 0 0 20px 0;
  }
  p, li {
    font-size: 1.1em;
    line-height: 1.5;
    margin: 8px 0;
  }
  ul {
    margin: 10px 0;
    padding-left: 20px;
  }
  code {
    background: #f5f5f5;
    color: #0070f3;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.9em;
    font-weight: 600;
  }
  pre {
    background: #ffffff;
    color: #002b36;
    padding: 16px;
    border-radius: 8px;
    font-size: 0.85em;
    margin: 10px 0;
    overflow-x: auto;
    line-height: 1.8;
    border-left: 4px solid #268bd2;
    border: 1px solid #ddd;
    font-weight: 500;
  }
  pre code {
    background: none;
    color: #002b36;
    padding: 0;
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  table td, table th {
    padding: 8px;
    border: 1px solid #ddd;
  }
  table th {
    background: #0070f3;
    color: white;
  }
---

# 🚀 Building Full-Stack Apps with **Next.js & Bun**

---

# Why This Tech Stack?

**Why I picked Next.js + Bun:**

✅ Fast development cycle  
✅ JavaScript everywhere (one language)  
✅ Deploy in minutes to Vercel  
✅ Type-safe with TypeScript  
✅ Modern developer experience  

**Why YOU should pick it:**

✅ Learn modern web development  
✅ Join largest JS community  
✅ Get hired (high demand)  
✅ Build faster (less boilerplate)  
✅ Scale easily  

---

# Question for You

**Before we start:**

What backend are you currently using?

- 💾 Node.js / Express?
- 🔗 Python / Django?
- 🛢️ Java / Spring?
- #️⃣ C# / ASP.NET?
- 🤔 Something else?

**Next.js works with ANY backend!**

---

# Can You Use Another Backend?

**YES! 100% Compatible**

```
Your Backend (Any Language)
    ↓ API Calls (REST/GraphQL)
Next.js (Frontend + Server Actions)
    ↓
Browser (React Components)
```

**Examples:**
- ✅ Next.js + Node.js
- ✅ Next.js + Python Django
- ✅ Next.js + Java Spring
- ✅ Next.js + C# ASP.NET
- ✅ Next.js + PHP Laravel

---

# Will It Be Affected?

**Short answer: NO**

```
Your Backend (Node.js, Python, Java...)
    ↓
Doesn't care what frontend you use!
    ↓
Next.js is just a consumer
```

**Benefits:**
- ✅ Swap backend anytime
- ✅ Frontend independent
- ✅ Team can work separately
- ✅ Easy to migrate

**Example:**
- Start with Node.js backend
- Later switch to Java
- Next.js works perfectly!

---

# Full Tech Stack

```
Frontend:
  ⚛️ React 19
  🎨 Tailwind CSS
  💾 Zustand (state)

Backend:
  🔗 Next.js 16
  ⚙️ Server Actions
  🛢️ PostgreSQL
  🛢️ Drizzle ORM

Tools:
  ⚡ Bun (package manager)
  🔐 JWT (auth)
  🧪 Playwright (testing)
```

---

# What is Bun?

**Bun** = JavaScript runtime + package manager

- ⚡ Written in Zig (super fast)
- 📦 Replace npm/yarn/pnpm
- 🏃 Run .js, .ts directly
- 🧪 Test runner included
- 🔧 One tool for everything

**Speed**: 8x faster than npm! (6s vs 45s)

---

# What is Next.js?

**Next.js** = React framework for full-stack apps

- 🗂️ File-based routing
- 🔗 Built-in API routes
- ⚙️ Server & Client components
- 🚀 Optimized for performance
- 📦 Backend + Frontend in one project

---

# Getting Started with Next.js

```bash
# Create project
bun create next-app myapp
cd myapp

# Install dependencies
bun install

# Start dev server
bun run dev
# → http://localhost:3000
```

---

# Next.js Project Structure

```
myapp/
├── app/              # Routes & pages
├── components/       # Reusable components
├── lib/              # Utilities & config
├── public/           # Static files
├── package.json
└── bun.lockb         # Dependency lock
```

---

# What is React Hook?

**Hooks** = Functions to use React features in components

Common hooks:
- `useState` - Track state
- `useEffect` - Run side effects
- `useRef` - Reference elements

**Rule**: Only use in components, not in functions

---

# Quick Poll

**Which state management have you used?**

- 📍 useState (React)
- 📍 Redux
- 📍 Zustand
- 📍 Recoil
- 📍 None (new to React)

**Let's see your hands!** 🙋

---

# useState: Basic State

Track data that changes:

```typescript
"use client";
import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

✅ State updates re-render component

---

# useState: Form Input

```typescript
"use client";
import { useState } from 'react';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  return (
    <form>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input type="password" value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button>Login</button>
    </form>
  );
}
```

---

# Discussion: Local vs Global

**Question:**

When would you use:
- useState (local)?
- Zustand (global)?

**Examples:**
- Form input (while typing)?
- User login status?
- Dark mode toggle?
- Search filters?

**Talk to your neighbor (1 min)**

---

# Zustand: Global State

Share state across components:

```typescript
// lib/stores/auth-store.ts
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isLoggedIn: false,
  login: (user) => set({ user, isLoggedIn: true }),
  logout: () => set({ user: null, isLoggedIn: false }),
}));
```

Use anywhere:
```typescript
"use client";
const { user, login } = useAuthStore();
```

---

# useState vs Zustand

| Feature | useState | Zustand |
|---------|----------|---------|
| Scope | Local | Global |
| Use case | Form input | Auth, filters |
| Syntax | Simple | Store |

**Local**: useState  
**Global**: Zustand

---

# Project Structure Deep Dive

```
app/                    # Routes
├── layout.tsx          # Root layout
├── page.tsx            # Home page
├── (auth)/             # Route group
│   ├── login/
│   ├── register/
│   └── actions.ts      # Auth logic
└── (main)/
    ├── dashboard/
    └── settings/

components/             # Reusable UI
├── ui/                 # Base (button, input, etc.)
├── Navbar.tsx
└── Sidebar.tsx

lib/                    # Core logic
├── db/                 # Database
├── auth/               # Authentication
├── utils.ts            # Helpers
└── stores/             # Zustand stores
```

---

# lib/: Utilities & Config

```typescript
// lib/utils.ts
export function cn(...classes) {
  return classes.join(' ');
}

// lib/db/schema.ts
export const users = pgTable('users', {
  id: serial().primaryKey(),
  email: varchar().notNull(),
});

// lib/auth/password.ts
export async function hashPassword(pwd) {
  return await bcryptjs.hash(pwd, 10);
}
```

---

# What is a Proxy?

**Proxy** = Intercept object operations

```typescript
const proxy = new Proxy(target, {
  get: (obj, prop) => {
    console.log(`Accessing ${prop}`);
    return obj[prop];
  },
  set: (obj, prop, value) => {
    obj[prop] = value;
    return true;
  },
});
```

**Use for**: State changes, logging, validation

---

# Zustand Uses Proxy Internally

```typescript
export const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set(state => ({
    count: state.count + 1
  })),
}));

// Behind the scenes:
// Zustand uses Proxy to track state changes
// When you call increment(), it updates ALL components
```

---

# What is an Action?

**Server Action** = Function runs on server

```typescript
// app/(auth)/actions.ts
"use server";

export async function loginUser(
  email: string,
  password: string
) {
  const user = await db.users.findOne({ email });
  if (!user) throw new Error("Not found");
  
  const match = await bcryptjs.compare(
    password,
    user.passwordHash
  );
  if (!match) throw new Error("Invalid");
  
  return { success: true, user };
}
```

---

# Actions: Key Benefits

✅ **Secure** - Secrets stay on server  
✅ **Simple** - No API routes needed  
✅ **Type-safe** - TypeScript validation  
✅ **Direct** - Call function directly  

```typescript
// Before: Need API endpoint
fetch('/api/login', { method: 'POST', body: ... })

// After: Just call function
await loginUser(email, password)
```

---

# API Routes vs Server Actions

| Feature | API Routes | Actions |
|---------|-----------|---------|
| Endpoint | `/api/...` | None |
| HTTP | ✅ Yes | ❌ No |
| Call | `fetch()` | Direct |
| Use case | Public API | Internal |

**API**: External APIs  
**Actions**: Form handling

---

# useActionState: Form with Actions

```typescript
"use client";
import { useActionState } from 'react';
import { loginUser } from '@/app/(auth)/actions';

export function LoginForm() {
  const [state, formAction, pending] = 
    useActionState(loginUser, {});
  
  return (
    <form action={formAction}>
      <input type="email" name="email" />
      <input type="password" name="password" />
      <button disabled={pending}>
        {pending ? 'Loading...' : 'Login'}
      </button>
      {state.error && <p>{state.error}</p>}
    </form>
  );
}
```

---

# Pattern: Reusable Components

**Base component:**
```typescript
export function Button({ children, onClick, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
```

**With logic:**
```typescript
"use client";
export function LoginButton({ email, password }) {
  const [pending, setPending] = useState(false);
  
  const handleLogin = async () => {
    setPending(true);
    await loginUser(email, password);
  };
  
  return <Button onClick={handleLogin}>{pending ? 'Loading...' : 'Login'}</Button>;
}
```

---

# Exercise: Design Components

**Your app needs:**

1. Login page
2. User profile
3. Employee list
4. Settings

**Question:** Which components would YOU create?

**5 min:** Sketch on paper with neighbor

---

# Component Composition Pattern

Build from small pieces:

```typescript
<Card>
  <CardHeader><CardTitle>Login</CardTitle></CardHeader>
  <CardContent><LoginForm /></CardContent>
  <CardFooter><Button>Submit</Button></CardFooter>
</Card>
```

✅ Reusable  
✅ Testable  
✅ Maintainable

---

# Naming Convention

```typescript
// Base components: lowercase with underscore
components/ui/button.tsx
components/ui/input.tsx
components/ui/card.tsx

// Feature components: PascalCase
components/LoginForm.tsx
components/EmployeeCard.tsx
components/AvatarUpload.tsx

// Pages: index pattern
app/dashboard/page.tsx
app/(auth)/login/page.tsx
```

---

# Component Props Pattern

```typescript
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export function Button({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
}: ButtonProps) {
  // Component logic
}
```

---

# Next.js vs ASP.NET Core

Both **full-stack frameworks**

| Feature | Next.js | ASP.NET Core |
|---------|---------|--------------|
| Language | JavaScript | C# |
| Setup | Quick | Medium |
| Dev Server | Built-in | Built-in |
| Database | Any | Any |
| Learning | Easy | Steep |
| Community | Huge | Large |
| Performance | Fast | Very fast |

---

# Developer Experience

**Next.js:**
```bash
bun create next-app
bun run dev
# Start coding immediately
```

**ASP.NET Core:**
```bash
dotnet new webapi
dotnet run
# More setup needed
```

**Winner**: Next.js (faster start)

---

# Performance Comparison

**Page Load Speed:**

```
Next.js:     ████████░░ 2.5s
ASP.NET:     ██████░░░░ 1.8s
```

**Result**: ASP.NET faster but Next.js sufficient

---

# Deployment

**Next.js:**
- Vercel (built for Next.js)
- AWS, Azure, Docker
- Easy deployment

**ASP.NET Core:**
- Azure (Microsoft)
- AWS, Docker
- More complex setup

**Winner**: Next.js (simpler)

---

# When to Use Each

**Use Next.js:**
- ✅ Startup/MVP
- ✅ Full-stack JS team
- ✅ Fast iteration
- ✅ JAM stack

**Use ASP.NET:**
- ✅ Enterprise
- ✅ .NET team
- ✅ High performance
- ✅ Windows integration

---

# Our Choice: Next.js

**GETCHOMAN uses Next.js because:**

✅ JavaScript team  
✅ Fast development  
✅ Easy deployment  
✅ Great DX  
✅ Smaller team

---

# Testing: Why Test?

**Hands up if you've:**

🙋 Written tests  
🙋 Had tests fail  
🙋 Never written tests  
🙋 Not sure what tests are  

**That's normal!** Let's learn together.

---

# What Should We Test?

**Pick 3 things to test:**

```
Login flow?
Button clicks?
Database queries?
User interactions?
Error messages?
```

**Why?** (Discuss in pairs)

---

# Introduction to Testing

**Testing pyramid:**

```
      Unit Tests
         ↑↑↑
    Integration Tests
         ↑↑
    E2E Tests (Playwright)
         ↑
```

**Playwright** = Click buttons, fill forms, verify pages load

---

# End-to-End Testing: Playwright

Install:
```bash
bun add -D @playwright/test
```

Config:
```typescript
// playwright.config.ts
export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://localhost:3000' },
  webServer: { command: 'bun run dev' },
});
```

---

# Writing Basic Test

```typescript
import { test, expect } from '@playwright/test';

test('should display login page', async ({ page }) => {
  await page.goto('/login');
  
  const form = page.locator('form');
  await expect(form).toBeVisible();
  
  const inputs = page.locator('input');
  expect(await inputs.count()).toBe(2);
});
```

Steps: **Navigate → Find → Assert**

---

# Selecting Elements

```typescript
// By selector
page.locator('input[type="email"]')

// By text
page.locator('button:has-text("Login")')

// By attribute
page.locator('input[name="email"]')

// Multiple
page.locator('input').first()
```

---

# Interacting with Forms

```typescript
// Fill input
await page.fill('input[name="email"]', 'test@test.com');

// Select dropdown
await page.selectOption('select[name="role"]', 'admin');

// Check box
await page.check('input[type="checkbox"]');

// Click submit
await page.click('button[type="submit"]');
```

---

# Assertions

```typescript
// URL check
await expect(page).toHaveURL('/dashboard');

// Visibility
await expect(page.locator('form')).toBeVisible();

// Text content
await expect(page.locator('h1')).toContainText('Login');

// Input value
await expect(page.locator('input')).toHaveValue('test@test.com');

// Count elements
await expect(page.locator('tr')).toHaveCount(5);
```

---

# Auto-Generate Tests: Codegen

Record user interactions:

```bash
bun exec playwright codegen http://localhost:3000
```

**What happens:**
1. Browser opens
2. Inspector panel shows code
3. You click/type in app
4. Code generates automatically
5. Copy to test file

---

# Codegen Example

Click login → Type email → Submit:

```typescript
// Auto-generated
await page.goto('http://localhost:3000/login');
await page.fill('input[type="email"]', 'user@example.com');
await page.fill('input[type="password"]', 'password123');
await page.click('button[type="submit"]');

// You add assertion
await expect(page).toHaveURL('/dashboard');
```

---

# Running Tests

```bash
bun run test           # Run all
bun run test:ui        # Interactive mode
bun run test:debug     # Debug
```

View report:
```bash
# After tests run
# Open: playwright-report/index.html
```

---

# Test Best Practices

✅ **Do:**
- Test user flows (not implementation)
- Use meaningful selectors
- Keep tests independent
- Add descriptive names

❌ **Don't:**
- Test internal state
- Use brittle selectors
- Share state between tests
- Make tests too complex

---

# Complete Project Flow

```
1. User visits /login
2. Fills form (useState)
3. Clicks submit (useActionState)
4. Server action runs
5. Password validated
6. JWT created
7. Redirect to /dashboard
8. Fetch employees
9. Filter in Zustand
10. Components re-render
```

---

# Key Technologies

```
⚡ Bun         - Package manager
🔗 Next.js     - Full-stack framework
⚛️ React       - UI
💾 PostgreSQL  - Database
🛢️ Drizzle     - ORM
🔐 JWT         - Authentication
🎨 Tailwind    - Styling
💾 Zustand     - State
🧪 Playwright  - Testing
```

---

# Next Steps

1. 🚀 Install Bun
2. 📚 Create Next.js app
3. 🏗️ Build components
4. 📝 Write tests
5. 🚀 Deploy

---

# Open Discussion: YOUR Questions

**What do you want to know?**

- ❓ How do I start?
- ❓ Which part was confusing?
- ❓ How does X work?
- ❓ Can I use Y instead?
- ❓ Anything else!

**No dumb questions!**  
Raise your hand 🙋

---

# Next: Build Together

**Let's code!**

Pick a topic:
1. Create your first component
2. Build a form
3. Write a test
4. Deploy to Vercel

**I'll help you**

---

# Resources & Contact

**Documentation:**
- Next.js: https://nextjs.org
- React: https://react.dev
- Bun: https://bun.sh

**Questions?**
Email: franx.essential@gmail.com

**Let's connect and build!** 🚀
