def predict_performance(data):
    study_hours = data['study_hours']
    attendance = data['attendance']
    previous_score = data['previous_score']
    sleep_hours = data['sleep_hours']
    assignments_done = data['assignments_done']
    extracurricular = data['extracurricular']

    study_score = (study_hours / 12) * 100
    attendance_score = attendance
    previous = previous_score
    sleep_score = (
        100 if 6 <= sleep_hours <= 9
        else (sleep_hours / 6) * 100 if sleep_hours < 6
        else 100 - ((sleep_hours - 9) * 20)
    )
    assignment_score = assignments_done
    extra_score = (
        100 if extracurricular <= 2 else
        80 if extracurricular == 3 else
        60 if extracurricular == 4 else 40
    )

    predicted = round(
        study_score * 0.30 +
        attendance_score * 0.25 +
        previous * 0.20 +
        sleep_score * 0.10 +
        assignment_score * 0.10 +
        extra_score * 0.05
    )

    score = min(100, max(0, predicted))
    grade = (
        "A" if score >= 90 else
        "B" if score >= 80 else
        "C" if score >= 70 else
        "D" if score >= 60 else "F"
    )
    risk_level = (
        "Low" if score >= 70 else
        "Medium" if score >= 50 else "High"
    )
    pass_probability = min(100, round(score * 1.1))

    strengths = []
    if study_hours >= 6: strengths.append("Good study habits")
    if attendance >= 80: strengths.append("Excellent attendance")
    if previous_score >= 70: strengths.append("Strong previous performance")
    if sleep_hours >= 6 and sleep_hours <= 9: strengths.append("Healthy sleep schedule")
    if assignments_done >= 80: strengths.append("Consistent assignment completion")
    if not strengths: strengths.append("Shows potential for improvement")

    weaknesses = []
    if study_hours < 4: weaknesses.append("Insufficient study time")
    if attendance < 75: weaknesses.append("Low attendance rate")
    if previous_score < 60: weaknesses.append("Weak previous performance")
    if sleep_hours < 6: weaknesses.append("Inadequate sleep")
    if assignments_done < 60: weaknesses.append("Missing assignments")
    if extracurricular > 3: weaknesses.append("Too many extracurricular activities")
    if not weaknesses: weaknesses.append("Minor improvements needed")

    recommendations = []
    if study_hours < 6: recommendations.append("Increase daily study time to at least 6 hours")
    if attendance < 80: recommendations.append("Improve attendance to above 80%")
    if sleep_hours < 7: recommendations.append("Get 7-8 hours of sleep daily")
    if assignments_done < 80: recommendations.append("Complete all assignments on time")
    if extracurricular > 3: recommendations.append("Reduce extracurricular activities")
    if len(recommendations) < 3: recommendations.append("Stay consistent and review regularly")
    if len(recommendations) < 3: recommendations.append("Practice previous exam papers")

    summary = (
        f"Student shows strong performance with predicted score of {score}. Keep maintaining current habits."
        if score >= 75 else
        f"Student has moderate performance with predicted score of {score}. Focus on weak areas."
        if score >= 50 else
        f"Student is at risk with predicted score of {score}. Immediate improvement needed."
    )

    return {
        "predicted_score": score,
        "grade": grade,
        "risk_level": risk_level,
        "pass_probability": pass_probability,
        "strengths": strengths[:3],
        "weaknesses": weaknesses[:3],
        "recommendations": recommendations[:3],
        "summary": summary
    }