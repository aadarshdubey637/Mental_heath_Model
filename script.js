const API_URL = '/predict';

// ── Stress toggle buttons ──────────────────────────────────
document.querySelectorAll('.stress-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.stress-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('stress_level').value = btn.dataset.value;
  });
});

// ── Retake ─────────────────────────────────────────────────
document.getElementById('retakeBtn').addEventListener('click', () => {
  document.getElementById('scoreResult').classList.add('hidden');
  document.getElementById('scoreIdle').classList.remove('hidden');
});

// ── Collect form data ──────────────────────────────────────
function getFormData() {
  return {
    age:                     parseInt(document.getElementById('age').value),
    gender:                  document.getElementById('gender').value,
    country:                 document.getElementById('country').value,
    academic_level:          document.getElementById('academic_level').value,
    most_used_platform:      document.getElementById('most_used_platform').value,
    purpose_of_use:          document.getElementById('purpose_of_use').value,
    avg_daily_usage_hours:   parseFloat(document.getElementById('avg_daily_usage_hours').value),
    daily_unlocks:           parseInt(document.getElementById('daily_unlocks').value),
    study_hours:             parseFloat(document.getElementById('study_hours').value),
    physical_activity_hours: parseFloat(document.getElementById('physical_activity_hours').value),
    sleep_hours_per_night:   parseFloat(document.getElementById('sleep_hours_per_night').value),
    stress_level:            document.getElementById('stress_level').value,
  };
}

// ── Validate ───────────────────────────────────────────────
function validate(d) {
  const fields = {
    age: 'Age', gender: 'Gender', country: 'Country',
    academic_level: 'Academic level', most_used_platform: 'Most-used platform',
    purpose_of_use: 'Primary purpose', avg_daily_usage_hours: 'Avg. daily screen time',
    daily_unlocks: 'Daily phone unlocks', study_hours: 'Study hours',
    physical_activity_hours: 'Physical activity', sleep_hours_per_night: 'Sleep / night',
    stress_level: 'Stress level'
  };
  for (const [k, label] of Object.entries(fields)) {
    const v = d[k];
    if (v === '' || v === null || v === undefined || (typeof v === 'number' && isNaN(v))) {
      alert(`Please fill in: ${label}`);
      return false;
    }
  }
  return true;
}

// ── Interpret score ────────────────────────────────────────
function interpret(score) {
  if (score >= 8)   return { label: 'Excellent',  color: '#6fcf97', bg: 'rgba(111,207,151,0.18)' };
  if (score >= 6.5) return { label: 'Good',       color: '#56cfe1', bg: 'rgba(86,207,225,0.18)' };
  if (score >= 5)   return { label: 'Fair',        color: '#f8c471', bg: 'rgba(248,196,113,0.18)' };
  return                    { label: 'Needs care', color: '#f1948a', bg: 'rgba(241,148,138,0.18)' };
}

// ── Recommendations ────────────────────────────────────────
function recommendations(d) {
  const recs = [];
  if (d.avg_daily_usage_hours > 5)   recs.push('Cut social media to under 5 hrs/day.');
  if (d.daily_unlocks > 150)         recs.push('Limit phone unlocks — try scheduled check-ins.');
  if (d.study_hours < 3)             recs.push('Aim for 3–4 study hours daily.');
  if (d.physical_activity_hours < 1) recs.push('Add at least 1 hr of movement per day.');
  if (d.sleep_hours_per_night < 7)   recs.push('Prioritise 7–9 hrs of sleep each night.');
  if (['High','Very High'].includes(d.stress_level)) {
    recs.push('Practice mindfulness or breathing exercises.');
    recs.push('Consider speaking with a counsellor.');
  }
  if (d.purpose_of_use === 'Entertainment' && d.avg_daily_usage_hours > 4)
    recs.push('Balance entertainment use with educational content.');
  if (recs.length === 0) {
    recs.push('Maintain your current healthy habits.');
    recs.push('Keep monitoring your screen time regularly.');
  }
  return recs;
}

// ── Render result ──────────────────────────────────────────
function showResult(score, formData) {
  const { label, color, bg } = interpret(score);

  document.getElementById('bigScore').textContent = score.toFixed(2);

  const band = document.getElementById('scoreBand');
  band.textContent = label;
  band.style.color = color;
  band.style.background = bg;

  // Bar fill (delay for animation)
  setTimeout(() => {
    document.getElementById('scoreBarFill').style.width = `${(score / 10) * 100}%`;
  }, 80);

  // Insight
  const insightMap = {
    'Excellent':  'Your habits reflect a well-balanced digital lifestyle. Keep it up.',
    'Good':       'You\'re doing well overall. Minor adjustments can push your score higher.',
    'Fair':       'Some habits are affecting your well-being. The tips below can help.',
    'Needs care': 'Your current patterns may be impacting your mental health. Small changes go a long way.',
  };
  document.getElementById('insightBox').innerHTML = `<p>${insightMap[label]}</p>`;

  // Recs
  const recsList = document.getElementById('recsList');
  recsList.innerHTML = recommendations(formData)
    .map((r, i) => `<div class="rec-item" style="animation-delay:${i * 0.07}s">${r}</div>`)
    .join('');

  // Switch panels
  document.getElementById('scoreIdle').classList.add('hidden');
  document.getElementById('scoreResult').classList.remove('hidden');
}

// ── Predict ────────────────────────────────────────────────
document.getElementById('predictBtn').addEventListener('click', async () => {
  const data = getFormData();
  if (!validate(data)) return;

  const overlay = document.getElementById('loadingOverlay');
  overlay.classList.remove('hidden');

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Server error ${res.status}`);
    const json = await res.json();
    overlay.classList.add('hidden');
    showResult(json.predicted_mental_health_score, data);
  } catch (err) {
    overlay.classList.add('hidden');
    alert('Could not reach the API.\n\nIf running locally, make sure the server is running:\n  python -m uvicorn main:app --reload\n\n' + err.message);
  }
});
