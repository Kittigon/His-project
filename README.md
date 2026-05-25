# HIS Project

Hospital Information System built with NestJS microservices.

## Services

- `opd-bc` - Outpatient service on port `3000`
- `emr-bc` - Electronic medical record service on port `3001`
- `finance-bc` - Billing and invoice service on port `3002`
- `his-project` - Root app on port `3000`

## Requirements

- Node.js 22 or newer
- pnpm
- Docker and Docker Compose
- PostgreSQL
- RabbitMQ

## Environment Variables

Create these 4 environment files before running the project:

- `.env.global`
- `apps/opd-bc/.env.opd`
- `apps/emr-bc/.env.emr`
- `apps/finance-bc/.env.finance`

### `.env.global`

```bash
POSTGRES_HOST=localhost
POSTGRES_PORT=5433
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=his_db
RABBITMQ_URL=amqp://localhost:5672
```

### `apps/opd-bc/.env.opd`

```bash
port=3000
RABBITMQ_URL=amqp://localhost:5672
POSTGRES_HOST=localhost
POSTGRES_PORT=5433
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=his_db
```

### `apps/emr-bc/.env.emr`

```bash
port=3001
RABBITMQ_URL=amqp://localhost:5672
POSTGRES_HOST=localhost
POSTGRES_PORT=5433
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=his_db
```

### `apps/finance-bc/.env.finance`

```bash
port=3002
RABBITMQ_URL=amqp://localhost:5672
POSTGRES_HOST=localhost
POSTGRES_PORT=5433
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=his_db
```

Each microservice also uses its own port fallback:

- `apps/opd-bc/src/main.ts` uses `process.env.port ?? 3000`
- `apps/emr-bc/src/main.ts` uses `process.env.port ?? 3001`
- `apps/finance-bc/src/main.ts` uses `process.env.port ?? 3002`
- `apps/his-project/src/main.ts` uses `process.env.PORT ?? 3000`

## Install

```bash
pnpm install
```

## Start PostgreSQL

The provided `docker-compose.yml` starts PostgreSQL only.

```bash
docker compose up -d postgres
```

PostgreSQL is exposed on `localhost:5433`.

## Run the project

Run all microservices together:

```bash
pnpm run start:dev:all
```

Run one service at a time:

```bash
pnpm run start:dev:opd-bc
pnpm run start:dev:emr-bc
pnpm run start:dev:finance-bc
```

Build the services:

```bash
pnpm run build
pnpm run opd:build
pnpm run emr:build
pnpm run finance:build
```

## API Documentation

Swagger is available at:

- `http://localhost:3000/api/docs` for `opd-bc`
- `http://localhost:3001/api/docs` for `emr-bc`
- `http://localhost:3002/api/docs` for `finance-bc`


## Postman Collection

The Postman collection is included in this repository at:

- [docs/postman/his-project.postman_collection.json](docs/postman/his-project.postman_collection.json)

### Import into Postman

1. Open Postman.
2. Click **Import**.
3. Select the file above.
4. Set the collection variables if needed:
   - `opd_base_url`
   - `emr_base_url`
   - `finance_base_url`

### Export from Postman

If you update requests in Postman and want to re-export the file:

1. Open the collection in Postman.
2. Click the collection menu (`...`).
3. Select **Export**.
4. Choose **Collection v2.1**.
5. Save the JSON back to `docs/postman/his-project.postman_collection.json`.

## Recommended Request Flow

Use this order when testing the system end to end:

```mermaid
sequenceDiagram
   autonumber
   actor Patient as ผู้ป่วย
   participant OPD as opd-bc<br/>(Port 3000)
   participant RMQ as RabbitMQ<br/>(Message Broker)
   participant EMR as emr-bc<br/>(Port 3001)
   participant FIN as finance-bc<br/>(Port 3002)

   Patient->>OPD: 1. ลงทะเบียน / ขอเข้ารับการรักษา
   OPD->>OPD: 2. สร้าง Patient และ Visit (สถานะ: OPEN)
   OPD-)RMQ: 3. Emit Event: visit.created
   RMQ-)EMR: 4. Consume Event: visit.created

   Note over EMR: แพทย์ทำการรักษา
   EMR->>EMR: 5. บันทึก Medical Record
   EMR-)RMQ: 6. Emit Event: treatment.completed

   RMQ-)FIN: 7. Consume Event: treatment.completed
   FIN->>FIN: 8. สร้าง Invoice (สถานะ: PENDING)

   Patient->>FIN: 9. ชำระเงินค่ารักษา
   FIN->>FIN: 10. อัปเดต Invoice (สถานะ: PAID)
   FIN-)RMQ: 11. Emit Event: invoice.paid

   RMQ-)OPD: 12. Consume Event: invoice.paid
   OPD->>OPD: 13. อัปเดต Visit (สถานะ: CLOSED)
```

Short version of the order:

1. สร้าง patient และ visit ที่ `opd-bc`
2. บันทึก medical record ที่ `emr-bc`
3. สร้าง invoice ที่ `finance-bc`
4. ชำระ invoice ที่ `finance-bc`
5. ปิด visit ที่ `opd-bc`

## Main Endpoints

### OPD Service

- `POST /patients`
- `GET /patients`
- `GET /patients/:id`
- `PATCH /patients/:id`
- `DELETE /patients/:id`
- `POST /visits`
- `GET /visits`
- `GET /visits/:id`
- `PATCH /visits/:id/close`

### EMR Service

- `POST /medical-records`
- `GET /medical-records`

### Finance Service

- `POST /invoices`
- `GET /invoices`
- `GET /invoices/:id`
- `PATCH /invoices/:id/pay`
- `DELETE /invoices/:id`
