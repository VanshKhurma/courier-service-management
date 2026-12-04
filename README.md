# SwiftShip — Courier Service Management System

A MERN application for courier bookings, shipment tracking, customers, payments and monthly customer statements.

## Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## 1. Configure MongoDB and backend
```bash
cd backend
cp .env.example .env
```
Edit `.env` and set `MONGO_URI` and a long random `JWT_SECRET`.

Install and run:
```bash
npm install
npm run dev
```
The API runs at `http://localhost:5000`.

## 2. Create the first admin
Registration is exposed at `POST http://localhost:5000/api/auth/register`. Create the first account using this request (run once). The first registered account is automatically assigned the admin role; every later public registration is assigned staff:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"System Admin","email":"admin@courier.com","password":"Admin@123","role":"admin"}'
```
Change the sample password immediately. The registration endpoint is intentionally open for initial setup; for a public deployment, disable public registration after creating the first admin and add an admin-only staff creation route.

## 3. Run frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL (normally `http://localhost:5173`). Sign in with the admin credentials you created.

## 4. Main workflow
1. Add customers in Customers.
2. Create bookings in Couriers. A tracking number is generated automatically.
3. Update status as parcels move through delivery.
4. Record customer payments in Payments & Bills. Payments are customer-level credits.
5. Open Customers → Monthly bill to see that month's charges, payments, opening balance and closing outstanding balance. Closing balance carries forward automatically because the statement includes all earlier charges and payments.
6. Print a receipt from the courier list's Receipt action.

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET/POST /api/customers`, `PUT/DELETE /api/customers/:id`
- `GET /api/customers/:id/statement?month=YYYY-MM`
- `GET/POST /api/couriers`, `PUT/DELETE /api/couriers/:id`
- `GET /api/couriers/track/:trackingNumber`
- `GET/POST /api/payments`
- `GET /api/dashboard`

All API routes except login/register and public tracking require `Authorization: Bearer <token>`. Deleting records is restricted to admin.

## Notes / production hardening
- The app stores MongoDB data in the database named by `MONGO_URI`; with the example URI it is the `courier_management` database. MongoDB manages the underlying files.
- Tracking lookup is public in this starter; all dashboard and management endpoints require authentication.
- Monthly statements exclude Returned and Cancelled bookings from charges. Payments are applied to the customer's overall balance, oldest balance first conceptually; the report shows period totals and cumulative closing balance. This starter does not allocate payments to individual courier invoices.
- For production, add rate limiting, validation, audit logs, backups, HTTPS, restricted CORS, and disable open registration after initial setup.
