# Agent: Logs

**Module:** System Logs & Audit Trail  
**Spec file:** `logs.spec.ts`  
**Page Object:** `tests/pages/logs.page.ts`

---

## Sub-sections

- Document Logs
- Email Logs
- Event Logs (Journaux d'événements)
- Bots Logs
- XML Logs (Déclarations XML)

---

## Features to Test

### 1. Document Logs
- View all documents created/sent per client
- Filter by client
- Tag documents or clients
- Send documents to client
- Download all as ZIP

### 2. Email Logs
- View all sent emails with status
- Filter by email status (sent / failed / bounced)
- View failure reason

### 3. Event Logs
- Audit trail of all system events
- Filter by client and event type
- View event description and timestamps

### 4. Bots Logs
- View all automation bot execution history
- Filter by session type and bot type
- Check bot status (running / completed / killed)

### 5. XML Logs
- View all XML submissions
- Filter by XML type
- Download XML file

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | All 5 sub-menu links visible, navigate to Document Logs |
| `@regression` | Filters, export, download ZIP, all log types |

---

## Run Commands
```bash
npx playwright test --project=agent-logs --headed
npx playwright test --project=agent-logs --grep @smoke --headed
```
