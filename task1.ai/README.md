# SupportDesk ER Prototype

Working full-stack prototype built directly from the 7-table Support Ticket ER diagram:

- `CUSTOMER` (`customerID` PK, `customerName`, `customerEmail` UK, `customerAge`, `customerGender`)
- `PRODUCT` (`productID` PK, `productName`, `dateOfPurchase`)
- `SUPPORT_TICKET` (`ticketID` PK, all 6 FKs, `ticketSubject`, `ticketDescription`, `resolution`, `firstResponseTime`, `timeToResolution`, `customerSatisfactionRating`)
- `TICKET_TYPE` (`ticketTypeID` PK, `typeName` UK)
- `TICKET_CHANNEL` (`ticketChannelID` PK, `channelName` UK)
- `TICKET_STATUS` (`ticketStatusID` PK, `statusName` UK)
- `TICKET_PRIORITY` (`ticketPriorityID` PK, `priorityName` UK)

## Quick Start

Requires Python 3.10+ (uses only standard library `sqlite3` + `http.server`).

```powershell
python server.py
```

Then open http://127.0.0.1:8000 in your browser.

> You can also open `static/index.html` directly without running `server.py` — it automatically switches to a browser `localStorage` demo mode.

## Project Structure

- [schema.sql](schema.sql) — SQLite DDL with `PRIMARY KEY`, `FOREIGN KEY`, and `UNIQUE` constraints
- [seed.sql](seed.sql) — Initial sample records across all 7 tables
- [server.py](server.py) — REST API + static file server (`support_tickets.db` auto-created on startup)
- [static/index.html](static/index.html), [static/styles.css](static/styles.css), [static/app.js](static/app.js) — Interactive Support Desk UI
