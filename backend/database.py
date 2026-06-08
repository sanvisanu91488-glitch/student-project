import sqlite3

def init_db():
    conn = sqlite3.connect("students.db")
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            study_hours REAL,
            attendance REAL,
            previous_score REAL,
            sleep_hours REAL,
            assignments_done REAL,
            extracurricular REAL,
            predicted_score REAL,
            grade TEXT,
            risk_level TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def save_prediction(data):
    conn = sqlite3.connect("students.db")
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO predictions 
        (name, study_hours, attendance, previous_score, 
         sleep_hours, assignments_done, extracurricular,
         predicted_score, grade, risk_level)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        data['name'], data['study_hours'], data['attendance'],
        data['previous_score'], data['sleep_hours'],
        data['assignments_done'], data['extracurricular'],
        data['predicted_score'], data['grade'], data['risk_level']
    ))
    conn.commit()
    conn.close()

def get_all_predictions():
    conn = sqlite3.connect("students.db")
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM predictions ORDER BY timestamp DESC"
    )
    rows = cursor.fetchall()
    conn.close()
    return rows