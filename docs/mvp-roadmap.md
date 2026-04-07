# MVP Roadmap

## Product Goal

Transform the spreadsheet workflow into a finance SaaS with a clear dashboard and structured monthly control.

## Core Modules

### 1. Dashboard

- Current balance
- Total income by month
- Total expenses by month
- Expense breakdown by category
- Recent transactions
- Quick actions for new launch and new category

### 2. Transactions

- Create transaction
- Edit transaction
- Delete transaction
- Filter by month, category, type, and date range
- Mark as income or expense
- Add notes and recurrence later

### 3. Months

- Monthly overview
- Open and close month
- Carry forward balance
- Compare month vs previous month

### 4. Categories

- Add category
- Edit category
- Remove category
- Define color and icon later
- Group by income and expense

### 5. Reports

- Monthly totals
- Category ranking
- Income vs expense trend
- Export CSV in a later phase

## Suggested MVP Scope

Ship first:

- Authentication
- Dashboard
- Transactions CRUD
- Categories CRUD
- Monthly summary

Leave for phase 2:

- Spreadsheet import
- Recurring transactions
- Goals and budgets
- Receipt uploads
- Multi-user collaboration
- Notifications

## Suggested App Navigation

- Dashboard
- Lancamentos
- Meses
- Categorias
- Relatorios
- Configuracoes

## Initial Data Model

### User

- id
- name
- email

### Category

- id
- userId
- name
- type: income | expense
- color
- active

### Month

- id
- userId
- month
- year
- openingBalance
- closingBalance
- status

### Transaction

- id
- userId
- categoryId
- monthId
- title
- amount
- type: income | expense
- date
- notes
- createdAt

## Build Order

1. Define schema and domain rules
2. Scaffold app and auth
3. Create dashboard shell and navigation
4. Implement categories CRUD
5. Implement transactions CRUD
6. Build monthly aggregation
7. Polish charts and filters
