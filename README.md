# Employee Management Application

A responsive Employee Management app built with **React**, **Redux Toolkit**, **React Router**, and **Material UI (MUI)**.

## Features

- View employees in a responsive table (Name, Email, Mobile, Country)
- Search for an employee by ID, with a clear "not found" message
- Add, edit, and delete employees
- Confirmation dialog before deleting
- Edit form pre-populated with existing employee data
- UI/state automatically refreshed after create, update, delete
- Full form (Name, Email, Mobile, Country, State, District) with validation:
  required fields, email format, min/max field lengths
- Loading, error, and empty states throughout
- Smart / Dumb component architecture
- Redux Toolkit slices with async thunks for API + loading/error state
- Unit tests for services, Redux slices, presentational components, forms,
  and a smart-page integration suite (all API calls mocked)

## Tech Stack

| Concern            | Choice                                  |
|---------------------|------------------------------------------|
| UI framework        | React 18                                 |
| State management    | Redux Toolkit (`createSlice`, `createAsyncThunk`) |
| Routing             | React Router v7                          |
| UI component library| Material UI (MUI) v5                     |
| HTTP client         | Axios                                    |
| Build tool          | Vite                                     |
| Testing             | Vitest + React Testing Library           |

## Getting Started

```bash
npm install
npm start          # runs the app on http://localhost:5173
npm test           # runs the full unit test suite once
npm run test:watch # runs the unit test suite in watch mode
```

### Configuring the API

By default the app talks to the provided mock API:

```
https://669b3f09276e45187d34eb4e.mockapi.io/api/v1
```

To point at a different mock server (e.g. a local `json-server`), create a
`.env` file in the project root:

```
VITE_API_BASE_URL=http://localhost:4000/api/v1
```

## Project Structure

```
src/
  api/                  # Thin HTTP service layer (axios), one file per resource
    apiClient.js
    employeeApi.js
    countryApi.js
  app/
    store.js            # Redux store configuration
  features/
    employees/
      employeeSlice.js  # Redux slice: state, async thunks, selectors
      employeeSlice.test.js
    countries/
      countrySlice.js
  components/
    common/              # Reusable, generic presentational components
      LoadingState.jsx
      ErrorState.jsx
      EmptyState.jsx
      ConfirmDialog.jsx
    employees/            # Employee-specific "dumb" components
      EmployeeTable.jsx
      EmployeeSearchBar.jsx
      EmployeeForm.jsx
      *.test.jsx
  pages/                  # "Smart" components: connect to Redux, own logic
    EmployeeListPage.jsx
    EmployeeFormPage.jsx
    EmployeeListPage.test.jsx
  utils/
    validation.js         # Framework-agnostic form validation rules
    validation.test.js
  App.jsx                 # Routing + layout shell
  theme.js
  index.jsx
  test-utils.jsx          # Test render helper (Provider + Router wrapper)
```

## Architecture Notes

**Smart vs. Dumb components**

- *Smart* (`src/pages/*`): connected to Redux via `useSelector`/`useDispatch`,
  own navigation, side effects (dispatching thunks), and local UI state such
  as dialog visibility. They contain no markup-heavy presentation logic —
  they compose dumb components.
- *Dumb* (`src/components/*`): pure, prop-driven, reusable, and easy to unit
  test in isolation. `EmployeeTable`, `EmployeeForm`, `EmployeeSearchBar`,
  `ConfirmDialog`, `LoadingState`, `ErrorState`, and `EmptyState` all fall
  into this category.

**State shape**

```js
employees: {
  items: [],                // full employee list
  listStatus: 'idle' | 'loading' | 'succeeded' | 'failed',
  listError: string | null,
  search: {
    status: 'idle' | 'loading' | 'succeeded' | 'failed' | 'not_found',
    error, result, queryId
  },
  mutation: {                // shared status for create/update/delete
    status: 'idle' | 'loading' | 'succeeded' | 'failed',
    error
  }
}
countries: {
  items: [], status, error
}
```

Separating `listStatus` from `mutation.status` and `search.status` means the
UI can, for example, show a delete-in-progress spinner in a dialog without
disturbing the table's own loading state.

**Validation**

`src/utils/validation.js` is a plain function with no React or Redux
dependency, so it is independently unit tested and reused by the form
component for both on-blur and on-submit validation.

**Error handling**

`apiClient.js` normalizes Axios errors (network failure, 404, 4xx/5xx) into
a plain string via `toErrorMessage`, so Redux state never stores
non-serializable error objects, and every layer (list fetch, search,
mutations) surfaces a human-readable message.

## Assumptions

- The mock API's `country` endpoint returns objects with at least an `id`
  and `name` field; the form's Country field is populated from this list.
- State and District are free-text fields (no cascading state/district API
  was provided), validated for required + length only.
- "Search by ID" calls `GET /employee/:id` directly rather than filtering
  the already-loaded list, so it also demonstrates a dedicated loading/error
  flow and exercises the real "not found" (404) API path.
