# Agent: Configuration

**Module:** System & Application Settings  
**Spec file:** `configuration.spec.ts` *(to be created)*  
**Page Object:** `tests/pages/configuration.page.ts` *(to be created)*

---

## Features Covered

### 1. Informations société (Company Information)
**Purpose:** Manage the accounting firm's own details  
**Features to test:**
- View / edit company name, address, VAT number
- Upload company logo
- Set default language / locale
- Save changes and verify persistence

### 2. Utilisateurs (Users)
**Purpose:** Manage users who have access to TwinnTax  
**Features to test:**
- List of users with name, email, role
- Invite new user (send email invitation)
- Edit user role / permissions
- Deactivate / reactivate user
- Delete user (with confirmation)
- Filter users by role / status

### 3. Privilèges (Privileges / Roles)
**Purpose:** Define role-based access control  
**Features to test:**
- List of roles (admin, accountant, viewer, etc.)
- View permissions per role
- Create custom role
- Edit permissions
- Assign role to users

### 4. Intégrations (Integrations)
**Purpose:** Connect third-party services  
**Features to test:**
- Belcotax integration status and credentials
- Intervat integration
- AdminPulse sync
- UCM synchronisation
- Penneo document signing
- ITSME signature
- Microsoft Azure SSO
- Test connection / refresh token

### 5. Paramètres (General Settings)
**Purpose:** Global application preferences  
**Features to test:**
- Default tax year
- Default language
- Notification preferences
- Date/number format settings
- Save settings

### 6. Templates d'e-mail système (System Email Templates)
**Purpose:** Predefined email templates used by automations  
**Features to test:**
- List of system templates (by event type)
- Preview template
- Edit subject and body
- Insert dynamic variables (client name, date, etc.)
- Reset to default

### 7. Templates d'e-mail personnalisé (Custom Email Templates)
**Purpose:** User-created email templates for campaigns  
**Features to test:**
- List of custom templates
- Create new template
- Edit template (rich text editor)
- Use dynamic variables
- Preview before sending
- Delete template

### 8. Expéditeur Belcotax / Intervat / 273
**Purpose:** Configure sender credentials for official submissions  
**Features to test:**
- View / edit sender reference number
- Configure submission credentials
- Test connection to authority
- Save and verify

### 9. Tags
**Purpose:** Label clients for filtering and segmentation  
**Features to test:**
- List of tags (name, colour, count of clients)
- Create new tag
- Edit tag name / colour
- Delete tag
- Assign tags to clients (from client list)

### 10. Segments
**Purpose:** Save complex filter criteria as reusable segments  
**Features to test:**
- List of saved segments
- Create segment from filter
- Edit segment criteria
- Delete segment
- Apply segment to client list

### 11. Campagnes NBB (NBB Campaigns)
**Purpose:** Manage NBB (National Bank of Belgium) data campaigns  
**Features to test:**
- List of NBB campaigns
- Create new campaign
- Assign clients
- Track submission status

### 12. Blocs de texte (Text Blocks for PV)
**Purpose:** Reusable text blocks for PV (minutes) documents  
**Features to test:**
- List of text blocks
- Create / edit text block
- Insert variable placeholders
- Delete block

### 13. Modèles PV (PV Templates)
**Purpose:** Templates for general assembly minutes  
**Features to test:**
- List of PV templates
- Create template with text blocks
- Edit template structure
- Preview generated PV
- Export to Word/PDF

### 14. Attestation d'identité (Moniteur)
**Purpose:** Identity attestation for Moniteur Belge publications  
**Features to test:**
- View attestation settings
- Configure Moniteur connection
- Test connection

### 15. Automatisations (Automations)
**Purpose:** Define trigger-based automated actions  
**Features to test:**
- List of automations (trigger, action, status active/inactive)
- Create new automation (trigger: event → action: email/task/generation)
- Edit automation conditions
- Enable / disable automation
- View automation run history (links to Bots Logs)

### 16. Questionnaire IPP
**Purpose:** Configure the personal tax (IPP) questionnaire  
**Features to test:**
- View / edit questionnaire sections and questions
- Add new question
- Set question type (text / choice / date / number)
- Set required / optional
- Preview questionnaire as client sees it
- Save and publish version

### 17. Plan comptable – Indépendants (Chart of Accounts)
**Purpose:** Manage the chart of accounts for self-employed clients  
**Features to test:**
- List of account codes with name and type
- Add new account
- Edit account details
- Deactivate account
- Export plan comptable

### 18. Facturation (Billing)
**Purpose:** Manage TwinnTax subscription billing  
**Features to test:**
- View current subscription plan
- View billing history / invoices
- Download invoice PDF
- Update billing information
- Change plan (if applicable)

---

## Test Tags
| Tag | Description |
|-----|-------------|
| `@smoke` | Company info visible, users list loads |
| `@regression` | CRUD for all 18 sections |
| `@integrations` | Third-party connection tests |
| `@users` | User management and roles |

---

## Run Commands
```bash
npx playwright test --project=agent-configuration
npx playwright test --project=agent-configuration --grep @smoke --headed
```
