import os
import sqlite3
from datetime import datetime
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "enquiries.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with get_db() as conn:
        conn.execute(
            '''
            CREATE TABLE IF NOT EXISTS enquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                event_type TEXT NOT NULL,
                message TEXT,
                created_at TEXT NOT NULL
            )
            '''
        )
        conn.commit()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/admin")
def admin():
    with get_db() as conn:
        rows = conn.execute(
            "SELECT * FROM enquiries ORDER BY id DESC"
        ).fetchall()
    return render_template("admin.html", enquiries=rows)


@app.route("/api/enquiries", methods=["GET"])
def list_enquiries():
    with get_db() as conn:
        rows = conn.execute("SELECT * FROM enquiries ORDER BY id DESC").fetchall()
    return jsonify([dict(r) for r in rows])


@app.route("/api/enquiries", methods=["POST"])
def create_enquiry():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    event_type = (data.get("event_type") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or not email or not event_type:
        return jsonify({"error": "Name, email, and event type are required."}), 400

    created_at = datetime.now().strftime("%Y-%m-%d %H:%M")

    with get_db() as conn:
        cur = conn.execute(
            "INSERT INTO enquiries (name, email, event_type, message, created_at) VALUES (?, ?, ?, ?, ?)",
            (name, email, event_type, message, created_at),
        )
        conn.commit()
        new_id = cur.lastrowid

    return jsonify(
        {
            "id": new_id,
            "message": f"Thank you, {name}! Your {event_type} enquiry has been saved.",
        }
    ), 201


@app.route("/api/enquiries/<int:enquiry_id>", methods=["DELETE"])
def delete_enquiry(enquiry_id):
    with get_db() as conn:
        conn.execute("DELETE FROM enquiries WHERE id = ?", (enquiry_id,))
        conn.commit()
    return jsonify({"deleted": True, "id": enquiry_id})


if __name__ == "__main__":
    init_db()
    app.run(host="127.0.0.1", port=5000, debug=True)
