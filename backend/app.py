from flask import Flask, request, jsonify
from flask_cors import CORS
from model import predict_performance
from database import init_db, save_prediction, get_all_predictions

app = Flask(__name__)
CORS(app)
init_db()

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    result = predict_performance(data)
    save_prediction({**data, **result})
    return jsonify(result)

@app.route('/history', methods=['GET'])
def history():
    rows = get_all_predictions()
    predictions = []
    for row in rows:
        predictions.append({
            "id": row[0],
            "name": row[1],
            "study_hours": row[2],
            "attendance": row[3],
            "previous_score": row[4],
            "sleep_hours": row[5],
            "assignments_done": row[6],
            "extracurricular": row[7],
            "predicted_score": row[8],
            "grade": row[9],
            "risk_level": row[10],
            "timestamp": row[11]
        })
    return jsonify(predictions)

@app.route('/')
def home():
    return jsonify({"message": "Student Performance API Running!"})

if __name__ == '__main__':
    app.run(debug=True, port=5000)