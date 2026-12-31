# ELITE Event Management — Full-Stack 3D Website (Python Flask + SQLite)

Your original frontend layout, colors, typography, and sections are **100% preserved**, enhanced with:
- Interactive **3D perspective tilt** on hero image, service cards, featured image, and gallery items
- Subtle floating 3D animations & scroll-reveal transitions
- Mobile navigation menu toggle
- Real **Python Flask backend** (`app.py`) with **SQLite database** (`enquiries.db`)
- **Customer Enquiry API** (`POST /api/enquiries`, `GET /api/enquiries`, `DELETE /api/enquiries/<id>`)
- **Admin Dashboard** (`/admin`) to view and manage customer enquiries

## Project Structure
```
elite_events_fullstack/
├── app.py                  # Python Flask backend + SQLite DB
├── requirements.txt        # Python dependencies
├── README.md               # Setup instructions
├── static/
│   ├── style.css           # Original styling + 3D & toast enhancements
│   └── script.js           # 3D tilt, scroll reveal, mobile menu, API calls
└── templates/
    ├── index.html          # Your original frontend (unchanged design)
    └── admin.html          # Admin dashboard for customer enquiries
```

## How to Run
1. Extract this ZIP file.
2. Open a terminal inside the `elite_events_fullstack` folder.
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the Python server:
   ```bash
   python app.py
   ```
5. Open your browser at:
   - Website: `http://127.0.0.1:5000`
   - Admin Dashboard: `http://127.0.0.1:5000/admin`
