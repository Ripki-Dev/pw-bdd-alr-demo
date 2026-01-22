# Playwright BDD QA Automation Framework

This framework is an **end-to-end UI automation** solution based on **Playwright + BDD (Gherkin)**, designed for team-scale and CI/CD usage with a clean, reusable, and multi-environment architecture (DEV / STG / PRD). It is suitable for **QA Engineers / SDETs** who want a maintainable, readable, and production-ready test framework.

---

## 🚀 Technologies Used

* **Playwright Test** – Test runner & browser automation engine
* **playwright-bdd** – BDD layer (Gherkin → Playwright mapping)
* **TypeScript** – Strong typing & maintainability
* **Cucumber HTML Report** – Gherkin-based test report
* **Allure Report** – Advanced reporting & test analytics
* **dotenv** – Environment variable management

---

## 🧱 Framework Architecture

This framework follows a **Layered Architecture** to ensure scalability, readability, and maintainability:

```
Gherkin (Feature Files)
        ↓
Step Definitions (Glue Code)
        ↓
Fixtures (Dependency Injection)
        ↓
Page Objects (UI Abstraction)
        ↓
Playwright Engine (Browser Automation)
```

---

## 1️⃣ Feature Layer (Specification)

**Folder:** `features/*.feature`

This layer contains business-readable test scenarios written in **Gherkin**:

```gherkin
Scenario: Complete checkout
  Given I am logged in as "standard_user" with password "secret_sauce"
  When I add product "Sauce Labs Backpack" to cart
  Then I should see checkout complete page
```

**Purpose:**

* Acts as living documentation for business behavior
* Readable by non-technical stakeholders
* Serves as a single source of truth for application behavior

---

## 2️⃣ Step Definitions (Glue Layer)

**Folder:** `features/steps/*.ts`

This layer maps Gherkin steps to technical implementations. Step files are intentionally **thin** and should only call fixtures or Page Objects.

Example:

```ts
When('I add product {string} to cart', async ({ inventoryPage }, productName) => {
  await inventoryPage.addProductToCart(productName);
});
```

**Principles:**

* No UI selectors inside step definitions
* No duplicate step texts across files
* Reusable steps must live in `common.steps.ts`

---

## 3️⃣ Fixture Layer (Dependency Injection)

**Folder:** `features/support/fixture.ts`

Fixtures act as a **dependency injection container** for all steps. They provide:

* Page Objects
* Helper functions (e.g. `loginAs()`)
* Future extensions: API clients, database seeding, auth state, test data builders

Example of injected context:

```ts
{
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  loginAs
}
```

**Benefits:**

* Keeps step definitions clean
* Makes shared logic reusable
* Scales well for large teams and CI pipelines

---

## 4️⃣ Page Object Model (UI Abstraction)

**Folder:** `pages/*.ts`

Each application page is encapsulated in a class that exposes **actions and assertions** instead of raw selectors.

| Page            | Responsibility                                |
| --------------- | --------------------------------------------- |
| `LoginPage`     | Authentication, error handling                |
| `InventoryPage` | Product list, add to cart, cart badge, logout |
| `CartPage`      | Cart validation, checkout navigation          |
| `CheckoutPage`  | Form completion, order confirmation           |

Example usage:

```ts
await inventoryPage.addProductToCart('Sauce Labs Backpack');
```

**Benefits:**

* Centralized selectors
* UI changes require updates in only one place
* Improved readability and maintainability

---

## 🌍 Multi-Environment Support

The framework supports multiple environments:

* **DEV**
* **STG**
* **PRD**

### Environment Configuration (`.env`)

```env
BASE_URL_DEV=https://www.d-saucedemo.com/
BASE_URL_STG=https://www.stg-saucedemo.com/
BASE_URL_PROD=https://www.saucedemo.com/
```

### Playwright Projects

```ts
projects: [
  { name: 'DEV', use: { baseURL: process.env.BASE_URL_DEV } },
  { name: 'STG', use: { baseURL: process.env.BASE_URL_STG } },
  { name: 'PRD', use: { baseURL: process.env.BASE_URL_PROD } },
]
```

---

## ⚙️ BDD Execution Flow

```
.feature files
     ↓
bddgen (generate Playwright tests)
     ↓
Playwright Test Runner
     ↓
Browser Execution
     ↓
Reports (Cucumber / HTML / Allure)
```

`bddgen` converts Gherkin scenarios into executable Playwright tests inside a generated folder (`feature-gen` / `.playwright-bdd`).

---

## ▶️ Installation

```bash
npm install
npx playwright install
```

---

## ▶️ Running Tests

### Run All Environments

```bash
npm test
```

### Run a Specific Environment

```bash
npm run test:dev
npm run test:stg
npm run test:prd
```

### Debug Mode (UI Runner)

```bash
npm run watch
```

---

## 📊 Reporting

### 1️⃣ Cucumber HTML Report

```bash
npm run report
```

Open in browser:

```
http://localhost:8080
```

---

### 2️⃣ Allure Report

```bash
npm run allure:generate
npm run allure:open
```

Output folder:

```
allure-report/
```

---

## 📁 Project Structure

```
.
├── features
│   ├── *.feature
│   ├── steps
│   │   └── *.steps.ts
│   └── support
│       └── fixture.ts
│
├── pages
│   ├── *.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── .env
```

---
## 🔥 CI/CD Ready

This framework is designed for:

* GitHub Actions
* GitLab CI
* Jenkins

With built-in support for:

* Parallel execution
* Multi-environment testing
* Artifact & report generation

---

> "Readable tests. Maintainable framework. Scalable automation."
