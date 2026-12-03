"""Zero-dependency SQLite + HTTP prototype server for the Support Ticket ER model."""

from __future__ import annotations

import json
import mimetypes
import os
import sqlite3
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "support_tickets.db"
SCHEMA_PATH = BASE_DIR / "schema.sql"
SEED_PATH = BASE_DIR / "seed.sql"
STATIC_DIR = BASE_DIR / "static"

LOOKUP_TABLES: dict[str, tuple[str, str, str]] = {
    "ticket_types": ("TICKET_TYPE", "ticketTypeID", "typeName"),
    "ticket_channels": ("TICKET_CHANNEL", "ticketChannelID", "channelName"),
    "ticket_statuses": ("TICKET_STATUS", "ticketStatusID", "statusName"),
    "ticket_priorities": ("TICKET_PRIORITY", "ticketPriorityID", "priorityName"),
}

TICKET_SELECT_SQL = """
SELECT
  t.ticketID,
  t.customerID,
  c.customerName,
  c.customerEmail,
  c.customerAge,
  c.customerGender,
  t.productID,
  p.productName,
  p.dateOfPurchase,
  t.ticketTypeID,
  tt.typeName,
  t.ticketChannelID,
  tc.channelName,
  t.ticketStatusID,
  ts.statusName,
  t.ticketPriorityID,
  tp.priorityName,
  t.ticketSubject,
  t.ticketDescription,
  t.resolution,
  t.firstResponseTime,
  t.timeToResolution,
  t.customerSatisfactionRating
FROM SUPPORT_TICKET t
JOIN CUSTOMER c ON c.customerID = t.customerID
JOIN PRODUCT p ON p.productID = t.productID
JOIN TICKET_TYPE tt ON tt.ticketTypeID = t.ticketTypeID
JOIN TICKET_CHANNEL tc ON tc.ticketChannelID = t.ticketChannelID
JOIN TICKET_STATUS ts ON ts.ticketStatusID = t.ticketStatusID
JOIN TICKET_PRIORITY tp ON tp.ticketPriorityID = t.ticketPriorityID
"""


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db(force_reset: bool = False) -> None:
    if DB_PATH.exists() and not force_reset:
        return
    with get_connection() as conn:
        conn.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))
        conn.executescript(SEED_PATH.read_text(encoding="utf-8"))
        conn.commit()


def rows_to_dicts(rows: list[sqlite3.Row]) -> list[dict[str, Any]]:
    return [dict(row) for row in rows]


def build_bootstrap_payload() -> dict[str, Any]:
    with get_connection() as conn:
        lookups: dict[str, list[dict[str, Any]]] = {}
        for key, (table, id_col, _) in LOOKUP_TABLES.items():
            lookups[key] = rows_to_dicts(
                conn.execute(f"SELECT * FROM {table} ORDER BY {id_col} ASC").fetchall()
            )

        customers = rows_to_dicts(
            conn.execute(
                """
                SELECT c.*, COUNT(t.ticketID) AS ticketCount
                FROM CUSTOMER c
                LEFT JOIN SUPPORT_TICKET t ON t.customerID = c.customerID
                GROUP BY c.customerID
                ORDER BY c.customerID DESC
                """
            ).fetchall()
        )
        products = rows_to_dicts(
            conn.execute(
                """
                SELECT p.*, COUNT(t.ticketID) AS ticketCount
                FROM PRODUCT p
                LEFT JOIN SUPPORT_TICKET t ON t.productID = p.productID
                GROUP BY p.productID
                ORDER BY p.productID DESC
                """
            ).fetchall()
        )
        tickets = rows_to_dicts(
            conn.execute(f"{TICKET_SELECT_SQL} ORDER BY t.ticketID DESC").fetchall()
        )

    return {
        **lookups,
        "customers": customers,
        "products": products,
        "tickets": tickets,
    }


class SupportPrototypeHandler(BaseHTTPRequestHandler):
    server_version = "SupportPrototypeHTTP/1.0"

    def log_message(self, format: str, *args: Any) -> None:
        # Keep console output clean and readable
        print(f"[{self.address_string()}] {format % args}")

    def _send_json(self, status: int, payload: Any) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> dict[str, Any]:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        data = json.loads(raw)
        if not isinstance(data, dict):
            raise ValueError("JSON body must be an object.")
        return data

    def _serve_static(self, rel_path: str) -> None:
        clean = "index.html" if rel_path in ("", "/") else rel_path.lstrip("/")
        target = (STATIC_DIR / clean).resolve()
        if not str(target).startswith(str(STATIC_DIR.resolve())) or not target.is_file():
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "File not found."})
            return

        content_type, _ = mimetypes.guess_type(str(target))
        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", f"{content_type or 'application/octet-stream'}; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        path = urlparse(self.path).path
        if path == "/api/bootstrap":
            self._send_json(HTTPStatus.OK, build_bootstrap_payload())
            return

        if path == "/api/tickets":
            with get_connection() as conn:
                tickets = rows_to_dicts(
                    conn.execute(f"{TICKET_SELECT_SQL} ORDER BY t.ticketID DESC").fetchall()
                )
            self._send_json(HTTPStatus.OK, {"tickets": tickets})
            return

        if path == "/api/customers":
            with get_connection() as conn:
                customers = rows_to_dicts(
                    conn.execute("SELECT * FROM CUSTOMER ORDER BY customerID DESC").fetchall()
                )
            self._send_json(HTTPStatus.OK, {"customers": customers})
            return

        if path == "/api/products":
            with get_connection() as conn:
                products = rows_to_dicts(
                    conn.execute("SELECT * FROM PRODUCT ORDER BY productID DESC").fetchall()
                )
            self._send_json(HTTPStatus.OK, {"products": products})
            return

        if path.startswith("/api/"):
            self._send_json(HTTPStatus.NOT_FOUND, {"error": f"Unknown API endpoint: {path}"})
            return

        self._serve_static(path)

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        try:
            body = self._read_json_body()
        except (ValueError, json.JSONDecodeError) as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            return

        if path == "/api/reset":
            init_db(force_reset=True)
            self._send_json(HTTPStatus.OK, build_bootstrap_payload())
            return

        if path == "/api/customers":
            self._create_customer(body)
            return

        if path == "/api/products":
            self._create_product(body)
            return

        if path == "/api/tickets":
            self._create_ticket(body)
            return

        if path.startswith("/api/lookups/"):
            lookup_key = path.removeprefix("/api/lookups/")
            self._create_lookup(lookup_key, body)
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"error": f"Unknown API endpoint: {path}"})

    def do_PATCH(self) -> None:
        path = urlparse(self.path).path
        if not path.startswith("/api/tickets/"):
            self._send_json(HTTPStatus.NOT_FOUND, {"error": f"Unknown API endpoint: {path}"})
            return

        ticket_id_str = path.removeprefix("/api/tickets/")
        if not ticket_id_str.isdigit():
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid ticketID."})
            return

        try:
            body = self._read_json_body()
        except (ValueError, json.JSONDecodeError) as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            return

        self._update_ticket(int(ticket_id_str), body)

    def do_DELETE(self) -> None:
        path = urlparse(self.path).path
        if not path.startswith("/api/tickets/"):
            self._send_json(HTTPStatus.NOT_FOUND, {"error": f"Unknown API endpoint: {path}"})
            return

        ticket_id_str = path.removeprefix("/api/tickets/")
        if not ticket_id_str.isdigit():
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid ticketID."})
            return

        with get_connection() as conn:
            cur = conn.execute("DELETE FROM SUPPORT_TICKET WHERE ticketID = ?", (int(ticket_id_str),))
            conn.commit()
            if cur.rowcount == 0:
                self._send_json(HTTPStatus.NOT_FOUND, {"error": "Ticket not found."})
                return

        self._send_json(HTTPStatus.OK, {"deleted": int(ticket_id_str)})

    def _create_customer(self, body: dict[str, Any]) -> None:
        name = str(body.get("customerName", "")).strip()
        email = str(body.get("customerEmail", "")).strip().lower()
        gender = str(body.get("customerGender", "")).strip()
        age = body.get("customerAge")

        if not name or not email or not gender or age is None:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "All CUSTOMER fields are required."})
            return
        try:
            age_int = int(age)
            if age_int < 0:
                raise ValueError
        except (TypeError, ValueError):
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "customerAge must be a non-negative integer."})
            return

        try:
            with get_connection() as conn:
                cur = conn.execute(
                    """
                    INSERT INTO CUSTOMER (customerName, customerEmail, customerAge, customerGender)
                    VALUES (?, ?, ?, ?)
                    """,
                    (name, email, age_int, gender),
                )
                conn.commit()
                row = conn.execute(
                    "SELECT *, 0 AS ticketCount FROM CUSTOMER WHERE customerID = ?", (cur.lastrowid,)
                ).fetchone()
            self._send_json(HTTPStatus.CREATED, dict(row))
        except sqlite3.IntegrityError as exc:
            self._send_json(
                HTTPStatus.CONFLICT,
                {"error": f"Constraint error (customerEmail must be unique): {exc}"},
            )

    def _create_product(self, body: dict[str, Any]) -> None:
        name = str(body.get("productName", "")).strip()
        purchase_date = str(body.get("dateOfPurchase", "")).strip()
        if not name or not purchase_date:
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "productName and dateOfPurchase are required."},
            )
            return

        with get_connection() as conn:
            cur = conn.execute(
                "INSERT INTO PRODUCT (productName, dateOfPurchase) VALUES (?, ?)",
                (name, purchase_date),
            )
            conn.commit()
            row = conn.execute(
                "SELECT *, 0 AS ticketCount FROM PRODUCT WHERE productID = ?", (cur.lastrowid,)
            ).fetchone()
        self._send_json(HTTPStatus.CREATED, dict(row))

    def _create_lookup(self, lookup_key: str, body: dict[str, Any]) -> None:
        if lookup_key not in LOOKUP_TABLES:
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Unknown lookup table."})
            return
        table, id_col, name_col = LOOKUP_TABLES[lookup_key]
        value = str(body.get(name_col, "")).strip()
        if not value:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": f"{name_col} is required."})
            return

        try:
            with get_connection() as conn:
                cur = conn.execute(f"INSERT INTO {table} ({name_col}) VALUES (?)", (value,))
                conn.commit()
                row = conn.execute(
                    f"SELECT * FROM {table} WHERE {id_col} = ?", (cur.lastrowid,)
                ).fetchone()
            self._send_json(HTTPStatus.CREATED, dict(row))
        except sqlite3.IntegrityError as exc:
            self._send_json(HTTPStatus.CONFLICT, {"error": f"{name_col} must be unique: {exc}"})

    def _create_ticket(self, body: dict[str, Any]) -> None:
        required_fk_fields = [
            "customerID",
            "productID",
            "ticketTypeID",
            "ticketChannelID",
            "ticketStatusID",
            "ticketPriorityID",
        ]
        for field in required_fk_fields:
            if body.get(field) in (None, ""):
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": f"{field} is required."})
                return

        subject = str(body.get("ticketSubject", "")).strip()
        description = str(body.get("ticketDescription", "")).strip()
        if not subject or not description:
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "ticketSubject and ticketDescription are required."},
            )
            return

        resolution = str(body.get("resolution", "")).strip()
        frt = int(body.get("firstResponseTime") or 0)
        ttr = int(body.get("timeToResolution") or 0)
        csat_raw = body.get("customerSatisfactionRating")
        csat = None if csat_raw in (None, "") else int(csat_raw)

        try:
            with get_connection() as conn:
                cur = conn.execute(
                    """
                    INSERT INTO SUPPORT_TICKET (
                      customerID, productID, ticketTypeID, ticketChannelID,
                      ticketStatusID, ticketPriorityID, ticketSubject,
                      ticketDescription, resolution, firstResponseTime,
                      timeToResolution, customerSatisfactionRating
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        int(body["customerID"]),
                        int(body["productID"]),
                        int(body["ticketTypeID"]),
                        int(body["ticketChannelID"]),
                        int(body["ticketStatusID"]),
                        int(body["ticketPriorityID"]),
                        subject,
                        description,
                        resolution,
                        frt,
                        ttr,
                        csat,
                    ),
                )
                conn.commit()
                row = conn.execute(
                    f"{TICKET_SELECT_SQL} WHERE t.ticketID = ?", (cur.lastrowid,)
                ).fetchone()
            self._send_json(HTTPStatus.CREATED, dict(row))
        except sqlite3.IntegrityError as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": f"Database constraint error: {exc}"})

    def _update_ticket(self, ticket_id: int, body: dict[str, Any]) -> None:
        allowed_fields = {
            "customerID": int,
            "productID": int,
            "ticketTypeID": int,
            "ticketChannelID": int,
            "ticketStatusID": int,
            "ticketPriorityID": int,
            "ticketSubject": str,
            "ticketDescription": str,
            "resolution": str,
            "firstResponseTime": int,
            "timeToResolution": int,
            "customerSatisfactionRating": lambda v: None if v in (None, "") else int(v),
        }
        updates: list[str] = []
        values: list[Any] = []
        for field, caster in allowed_fields.items():
            if field in body:
                try:
                    val = caster(body[field])
                    if isinstance(val, str):
                        val = val.strip()
                    updates.append(f"{field} = ?")
                    values.append(val)
                except (TypeError, ValueError):
                    self._send_json(HTTPStatus.BAD_REQUEST, {"error": f"Invalid value for {field}."})
                    return

        if not updates:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "No valid fields to update."})
            return

        values.append(ticket_id)
        try:
            with get_connection() as conn:
                cur = conn.execute(
                    f"UPDATE SUPPORT_TICKET SET {', '.join(updates)} WHERE ticketID = ?",
                    values,
                )
                conn.commit()
                if cur.rowcount == 0:
                    self._send_json(HTTPStatus.NOT_FOUND, {"error": "Ticket not found."})
                    return
                row = conn.execute(
                    f"{TICKET_SELECT_SQL} WHERE t.ticketID = ?", (ticket_id,)
                ).fetchone()
            self._send_json(HTTPStatus.OK, dict(row))
        except sqlite3.IntegrityError as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": f"Database constraint error: {exc}"})


def main() -> None:
    init_db()
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), SupportPrototypeHandler)
    print(f"Support Ticket Prototype running at http://127.0.0.1:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
        server.server_close()


if __name__ == "__main__":
    main()
