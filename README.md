# Fast Quote API

A small example **Node.js/Express API** for generating parking quotes.  
This repo demonstrates clean structure, basic validation and tests in a simple service.

## Tech Stack

- Node.js
- Express
- Zod (request validation)
- Jest + Supertest (testing)

## Endpoints

### `POST /api/quotes`

Calculate a quote based on arrival/return dates and a car park identifier.

**Request body:**

```json
{
  "arrivalDate": "2025-01-01",
  "returnDate": "2025-01-05",
  "carParkId": "carpark-1"
}
```
