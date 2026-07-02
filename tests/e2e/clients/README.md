# Agent: Clients

**Module:** Client & Company Management  
**Spec file:** `companies.spec.ts`  
**Page Object:** `tests/pages/clients.page.ts`

---

## Sub-sections

- Tous les clients (All clients list)
- Mes clients (My clients)
- Non attribués (Unassigned)
- Citoyens (Citizens)

---

## Features to Test

### 1. Client List (Entreprises)
- View all clients in a table
- Search / filter clients
- Switch between active and archived tabs
- Navigate to a client detail page
- Export client list

### 2. Citizens (Citoyens)
- List citizen clients separately
- View citizen details
- Filter citizens

### 3. Client Detail
- View company information
- View linked contacts
- Navigate sub-tabs on detail page

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | Navigate to all sub-sections, list loads |
| `@regression` | Filters, tabs, export, client detail |
| `@clients` | All client management flows |

---

## Run Commands
```bash
npx playwright test --project=agent-clients --headed
npx playwright test --project=agent-clients --grep @smoke --headed
```
