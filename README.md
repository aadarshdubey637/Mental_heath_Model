# 🧠 MindScore — Student Mental Health Predictor

> *Modeled from your daily rhythm, not a diagnosis.*

**Live Demo → [https://mental-heath-model.onrender.com](https://mental-heath-model.onrender.com)**

---

## What is this?

MindScore is an AI-powered web application that predicts a student's **mental health score (0–10)** based on their social media usage, academic habits, and lifestyle patterns.

It uses a **Machine Learning model** trained on 5,000 student records. You fill in a short form — the model returns a score with an interpretation and personalized recommendations.

---

## Screenshot

| Form | Result |
|------|--------|
| ![Form Panel](https://mental-heath-model.onrender.com) | Two-column layout: white form left, dark green score panel right |

---

## Features

- **Instant prediction** — ML model runs on the backend, result appears in the right panel
- **Personalized recommendations** — based on your specific inputs (sleep, screen time, stress, etc.)
- **Score interpretation** — Excellent / Good / Fair / Needs Care
- **Clean production UI** — two-column layout, fully responsive down to mobile
- **REST API** — `/predict` endpoint usable independently via any HTTP client

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| ML Model | Scikit-learn (Random Forest / Gradient Boosting) |
| Backend | FastAPI + Uvicorn |
| Data processing | Pandas, NumPy |
| Frontend | Vanilla HTML, CSS, JavaScript |
| Fonts | Inter + Playfair Display (Google Fonts) |
| Deployment | Render (Web Service) |

---

## Project Structure

```
Mental_heath_Model/
│
├── main.py                    # FastAPI app — API routes + static file serving
├── Mental_Health_Model.pkl    # Trained ML model (joblib)
├── requirements.txt           # Python dependencies
│
├── index.html                 # UI entry point
├── static/
│   ├── style.css              # All styling
│   └── script.js              # Form logic, API call, result rendering
│
└── README.md
```

---

## Input Features

The model uses **12 features** collected from the form:

| Feature | Type | Description |
|---------|------|-------------|
| Age | int | 10 – 100 |
| Gender | categorical | Male / Female |
| Country | categorical | 10 regions + Other |
| Academic Level | categorical | High School / Undergraduate / Graduate |
| Most Used Platform | categorical | Instagram, YouTube, TikTok, etc. |
| Purpose of Use | categorical | Entertainment / Education / Networking / News |
| Avg Daily Usage Hours | float | Hours per day on social media |
| Daily Phone Unlocks | int | Number of times phone is unlocked per day |
| Study Hours / day | float | Daily study time |
| Physical Activity / day | float | Daily exercise time |
| Sleep / night | float | Hours of sleep per night |
| Stress Level | categorical | Low / Medium / High / Very High |

**Output:** `predicted_mental_health_score` — a float between 0 and 10.

---

## API

The `/predict` endpoint is publicly accessible.

### `POST /predict`

**Request body (JSON):**
```json
{
  "age": 21,
  "gender": "Male",
  "country": "India",
  "academic_level": "Undergraduate",
  "most_used_platform": "Instagram",
  "purpose_of_use": "Entertainment",
  "avg_daily_usage_hours": 5.0,
  "daily_unlocks": 120,
  "study_hours": 3.5,
  "physical_activity_hours": 1.0,
  "sleep_hours_per_night": 7.0,
  "stress_level": "Medium"
}
```

**Response:**
```json
{
  "predicted_mental_health_score": 6.84
}
```

**Interactive docs:** [https://mental-heath-model.onrender.com/docs](https://mental-heath-model.onrender.com/docs)

---

## Run Locally

**1. Clone the repo**
```bash
git clone https://github.com/aadarshdubey637/Mental_heath_Model.git
cd Mental_heath_Model
```

**2. Install dependencies**
```bash
pip install -r requirements.txt
```

**3. Start the server**
```bash
python -m uvicorn main:app --reload
```

**4. Open in browser**
```
http://localhost:8000
```

---

## Score Interpretation

| Score | Label | Meaning |
|-------|-------|---------|
| 8.0 – 10.0 | ✅ Excellent | Well-balanced digital lifestyle |
| 6.5 – 7.9 | 🟦 Good | Minor adjustments can help |
| 5.0 – 6.4 | 🟡 Fair | Some habits need attention |
| 0.0 – 4.9 | 🔴 Needs Care | Significant lifestyle changes recommended |

---

## Dataset

Trained on **5,000 student records** with the following distribution:
- Ages 18–24
- 10 countries (India, USA, Canada, Australia, UK, Germany, Mexico, Turkey, France, Other)
- Mental health scores ranging from 3.6 to 9.4

---

## Deployment

Hosted on **Render** as a Python Web Service.

| Setting | Value |
|---------|-------|
| Runtime | Python 3 |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn main:app --host 0.0.0.0 --port $PORT` |

---

## Author

**Aadarsh Dubey**
- GitHub: [@aadarshdubey637](https://github.com/aadarshdubey637)
- Live App: [https://mental-heath-model.onrender.com](https://mental-heath-model.onrender.com)

---

> ⚠️ **Disclaimer:** This tool is for educational and research purposes only. It is not a clinical diagnosis tool. If you have mental health concerns, please consult a qualified professional.
