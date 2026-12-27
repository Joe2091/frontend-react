# React Frontend Template

A starting point for web apps with React, Vite, TypeScript and
[shadcn/ui](https://ui.shadcn.com). It is made to work with
[TSProject](https://github.com/Joe2091/TSProject), the matching backend template, and can be
pointed at any other REST API.

**Included:** shadcn/ui components, page navigation, a typed connection to the backend, loading and error states,
forms that show the backend's validation messages, light and dark colours, tests, linting and
GitHub Actions checks.

**Left for you to add:** login and hosting.

**Contents:**
[Start a new project](#start-a-new-project) ·
[Run it](#run-it) ·
[How it is laid out](#how-it-is-laid-out) ·
[Make the example yours](#make-the-example-yours) ·
[Components and styling](#components-and-styling) ·
[When the backend changes](#when-the-backend-changes) ·
[Swap a part](#swap-a-part) ·
[Putting it online](#putting-it-online)

## Start a new project

You need [Node.js](https://nodejs.org) 24 or newer. The examples below call the new project
`my-app`.

### 1. Copy the template

**On GitHub:** press **Use this template → Create a new repository**, name it `my-app`, then
clone it. Your project starts with a clean history.

> The button only appears once this repository is marked as a template: **Settings → General
> → Template repository**. You do that once.

**With the GitHub CLI:**

```bash
gh repo create my-app --template Joe2091/frontend-react --private --clone
```

**Without GitHub:**

```bash
git clone --depth 1 https://github.com/Joe2091/frontend-react.git my-app
```

Then, inside `my-app`, replace the template's history with your own:

```bash
rm -rf .git && git init --initial-branch=main
```

### 2. Rename it

Run these inside your new project. `name` must be lowercase with no spaces. `displayName` is
what people see, so write it however you like.

```bash
npm pkg set name=my-app displayName="My App" version=0.1.0 description="What my app does"
```

```bash
npm install
```

This is everywhere the project's name appears:

| Where                        | How it changes                             |
| ---------------------------- | ------------------------------------------ |
| `package.json`               | `npm pkg set`, above                       |
| `package-lock.json`          | `npm install`, above                       |
| Page header and browser tab  | Automatic, from `displayName`              |
| `README.md`                  | By hand: change the title and introduction |
| GitHub repository and folder | You chose them in step 1                   |

The icon in the browser tab is `public/favicon.svg`.

### 3. Finish up

- [ ] Run `npm run check`. Everything should pass before you change anything.
- [ ] In this README, delete this "Start a new project" section.
- [ ] [Rename or remove the example](#make-the-example-yours) `users` feature.
- [ ] Add a `LICENSE` file if the project will be public.
- [ ] Commit.

### Renaming a project later

Repeat step 2. If you also rename the repository on GitHub, point your copy at the new
address:

```bash
git remote set-url origin https://github.com/YOUR-NAME/NEW-NAME.git
```

## Run it

First start the backend, in its own folder and terminal. See
[its README](https://github.com/Joe2091/TSProject#run-it). Then, in this folder:

```bash
npm install
```

```bash
npm run dev
```

The app is at <http://localhost:5173>, and changes appear as you save. Calls to `/api` are
passed on to the backend at `http://127.0.0.1:3000`. If yours is somewhere else, copy
`.env.example` to `.env` and change `BACKEND_URL`.

| Command                 | What it does                                              |
| ----------------------- | --------------------------------------------------------- |
| `npm run dev`           | Run the app and update it as you save                     |
| `npm run check`         | Format, lint, types and tests, as CI does                 |
| `npm test`              | Run the tests once (`npm run test:watch` to keep running) |
| `npm run test:coverage` | Run the tests and report what they don't cover            |
| `npm run format`        | Fix formatting                                            |
| `npm run api:generate`  | Update the API types from the running backend             |
| `npm run build`         | Build the files to put online, in `dist/`                 |
| `npm run preview`       | Try the built version on your machine                     |

## How it is laid out

```text
src/
  main.tsx               starts the app
  app.tsx                every page and its address
  api/
    schema.d.ts          generated from the backend; don't edit
    client.ts            the one connection to the backend
    errors.ts            turns failures into messages people can read
  features/
    home/                the home page
    users/               the example feature
      UsersPage.tsx        what you see
      UserForm.tsx         the form
      users.api.ts         loading and saving  ← only this file calls the backend
  shared/                layout, form fields, error messages
    styles.css             colours, font and corner size for the whole app
    ui/                    shadcn/ui components
tests/                   follows the same layout as src/
```

Data flows **backend → `users.api.ts` → components**. Components never call the backend
themselves, so the API and the look can change separately. `npm run lint` fails if a component
breaks that rule.

Tests use the app the way a person does: they read the screen, type and click. A fake API
answers them, so they don't need the backend running.

## Make the example yours

### Rename `users` to your own feature

This turns `users` into `products`. For another name, change `product` and `Product`
throughout. The backend needs the same feature first: follow
[the same steps in its README](https://github.com/Joe2091/TSProject#make-the-example-yours).
Run these in Bash or Zsh (on Windows, Git Bash) with your work committed, so you can undo it.

Rename the folders:

```bash
git mv src/features/users src/features/products && git mv tests/features/users tests/features/products
```

Rename the files:

```bash
for file in $(git ls-files src/features/products tests/features/products); do new="$(dirname "$file")/$(basename "$file" | sed 's/User/Product/g; s/user/product/g')"; [ "$file" = "$new" ] || git mv "$file" "$new"; done
```

Rename everything inside them, and everywhere that uses them:

```bash
git ls-files src/app.tsx src/shared/Layout.tsx src/features tests/app.test.tsx tests/features | xargs perl -pi -e 's/USER/PRODUCT/g; s/User(?!Event|-event)/Product/g; s/user(?!Event|-event)/product/g'
```

With the renamed backend running, update the API types and check the result:

```bash
npm run api:generate && npm run format && npm run check
```

The page is now at `/products`. When you change the fields in the backend, run
`npm run api:generate` again and `npm run typecheck` points you to what needs updating.

### Add another page

1. Create a folder in `src/features/` with a component that returns
   `<Page title="…">…</Page>`.
2. Give it an address in `src/app.tsx`.
3. Add a link in `src/shared/Layout.tsx`.

If it needs data, add a `*.api.ts` file like `src/features/users/users.api.ts`.

### Remove the example

1. Delete `src/features/users` and `tests/features/users`.
2. Delete the lines that mention users in `src/app.tsx`, `src/shared/Layout.tsx` and
   `src/features/home/HomePage.tsx`.
3. Run `npm run check`.

## Components and styling

The components come from [shadcn/ui](https://ui.shadcn.com/docs/components). Their code is
copied into `src/shared/ui/`, so it belongs to your project and you can change it.

The template starts with the few it uses: button, input, field, label, separator and alert. Add
another by name, for example a pop-up dialog:

```bash
npx shadcn add dialog
```

Then use it in a page:

```tsx
import { Dialog, DialogContent } from '../../shared/ui/dialog.tsx';
```

- **Change the look of everything:** edit the variables in `src/shared/styles.css`. The
  [theme page](https://ui.shadcn.com/themes) can generate a set of colours to paste in. Put the
  ones it lists under `.dark` inside the `prefers-color-scheme: dark` block.
- **Style one thing:** use [Tailwind CSS](https://tailwindcss.com/docs) classes, such as
  `className="mt-4 text-sm"`. `npm run format` keeps them in a consistent order.
- **Dark mode** follows the visitor's device. To add a switch instead, follow the
  [shadcn/ui guide](https://ui.shadcn.com/docs/dark-mode/vite).
- **See what changed upstream:** `npx shadcn add button --diff` compares your copy with the
  latest version.

`npm run lint` and `npm run format` skip `src/shared/ui/`, so those files stay easy to compare.
The type checker still covers them.

## When the backend changes

The types in `src/api/schema.d.ts` come from the backend's own description of its API. With the
backend running and `DOCS_ENABLED=true` in its `.env`, run:

```bash
npm run api:generate
```

```bash
npm run typecheck
```

If a change breaks the frontend, for example a renamed field, the second command shows the
exact lines to fix. Commit the updated file.

## Swap a part

| To change               | Edit                                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Colours, corners, font  | The variables in `src/shared/styles.css`                                                                                       |
| Buttons, fields, layout | The components in `src/shared/`. Pages use these, so another component library would replace what is inside them               |
| The backend             | `src/api/` and each feature's `*.api.ts`. For another API with an OpenAPI description, change `api:generate` in `package.json` |
| How data is loaded      | Each feature's `*.api.ts`, and `src/shared/query-client.ts`                                                                    |

## Putting it online

`npm run build` creates plain files in `dist/` that any web host can serve. Set up two things:

1. **One address for both.** Send requests starting with `/api` to the backend, and everything
   else to these files. Most hosts call this a rewrite or a proxy rule. The backend doesn't
   accept browser calls from a different address.
2. **Unknown addresses open the app.** Serve `index.html` for any address that isn't a file, or
   refreshing `/users` shows a "not found" error.

Before other people use it:

- [ ] **Add login.** In the template, anyone who can open the app can see and add users.
- [ ] Use HTTPS. Most hosts set it up for you.
- [ ] [Add a database](https://github.com/Joe2091/TSProject/blob/main/docs/adding-a-database.md)
      to the backend. Until then, all data is lost when it restarts.
- [ ] Set `TRUST_PROXY` in the backend, or all visitors share one rate limit.

Nothing in `src/` is secret: everything there is sent to the visitor's browser. Keep passwords
and API keys in the backend.

## Good to know

- `@/` in an import means `src/`. shadcn/ui writes its imports that way.
- TypeScript stays on version 6 until the linter, `typescript-eslint`, supports version 7.
- `package.json` has an `overrides` entry because `openapi-typescript` only lists TypeScript 5,
  though it works with 6. Remove the entry once it lists 6.
