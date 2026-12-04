import { useState, useEffect } from 'react';
import './App.css';

const initialActivities = [
  { id: 1, type: 'Running', duration: 35, steps: 4500, calories: 320, date: 'Today' },
  { id: 2, type: 'Strength Training', duration: 40, steps: 1200, calories: 280, date: 'Today' }
];

const weeklyCalories = [
  { day: 'Mon', cal: 420 },
  { day: 'Tue', cal: 580 },
  { day: 'Wed', cal: 350 },
  { day: 'Thu', cal: 640 },
  { day: 'Fri', cal: 510 },
  { day: 'Sat', cal: 700 }
];

function App() {
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('fitness_logs');
    return saved ? JSON.parse(saved) : initialActivities;
  });

  const [type, setType] = useState('Running');
  const [duration, setDuration] = useState('');
  const [steps, setSteps] = useState('');
  const [calories, setCalories] = useState('');

  useEffect(() => {
    localStorage.setItem('fitness_logs', JSON.stringify(activities));
  }, [activities]);

  const totalSteps = activities.reduce((sum, item) => sum + Number(item.steps || 0), 0);
  const totalMinutes = activities.reduce((sum, item) => sum + Number(item.duration || 0), 0);
  const totalCalories = activities.reduce((sum, item) => sum + Number(item.calories || 0), 0);

  const stepGoal = 10000;
  const minuteGoal = 90;
  const calorieGoal = 800;

  const handleAddActivity = (e) => {
    e.preventDefault();
    if (!duration && !steps && !calories) return;

    const newLog = {
      id: Date.now(),
      type,
      duration: Number(duration) || 0,
      steps: Number(steps) || 0,
      calories: Number(calories) || 0,
      date: 'Today'
    };

    setActivities([newLog, ...activities]);
    setDuration('');
    setSteps('');
    setCalories('');
  };

  const handleDelete = (id) => {
    setActivities(activities.filter((item) => item.id !== id));
  };

  const fullWeekData = [...weeklyCalories, { day: 'Today', cal: totalCalories }];
  const maxCal = Math.max(...fullWeekData.map((d) => d.cal), 800);

  return (
    <div className="tracker-container">
      <div className="header-bar">
        <h1>Fitness Tracker Dashboard</h1>
        <span>Daily Goal Active</span>
      </div>

      {/* Summary Progress Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-title">Steps Taken</div>
          <div className="stat-value">{totalSteps.toLocaleString()}</div>
          <div className="stat-goal">Goal: {stepGoal.toLocaleString()} steps</div>
          <div className="progress-bg">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min((totalSteps / stepGoal) * 100, 100)}%`,
                background: '#3b82f6'
              }}
            />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Workout Time</div>
          <div className="stat-value">{totalMinutes} min</div>
          <div className="stat-goal">Goal: {minuteGoal} mins</div>
          <div className="progress-bg">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min((totalMinutes / minuteGoal) * 100, 100)}%`,
                background: '#10b981'
              }}
            />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Calories Burned</div>
          <div className="stat-value">{totalCalories} kcal</div>
          <div className="stat-goal">Goal: {calorieGoal} kcal</div>
          <div className="progress-bg">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min((totalCalories / calorieGoal) * 100, 100)}%`,
                background: '#f59e0b'
              }}
            />
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="card-box">
        <h2>Weekly Calories Burned</h2>
        <div className="weekly-chart">
          {fullWeekData.map((item, idx) => (
            <div className="bar-col" key={idx}>
              <div
                className="bar-fill"
                style={{ height: `${Math.min((item.cal / maxCal) * 100, 100)}%` }}
                title={`${item.cal} kcal`}
              />
              <span className="bar-label">{item.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Log New Workout Form */}
      <div className="card-box">
        <h2>Log Fitness Activity</h2>
        <form className="log-form" onSubmit={handleAddActivity}>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Running">Running</option>
            <option value="Walking">Walking</option>
            <option value="Cycling">Cycling</option>
            <option value="Strength Training">Strength Training</option>
            <option value="Yoga">Yoga</option>
          </select>
          <input
            type="number"
            min="0"
            placeholder="Duration (mins)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Steps"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Calories (kcal)"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            required
          />
          <button type="submit" className="btn-log">+ Add Log</button>
        </form>
      </div>

      {/* Recent Activities */}
      <div className="card-box">
        <h2>Today's Activity Log</h2>
        {activities.length > 0 ? (
          <div className="activity-list">
            {activities.map((act) => (
              <div className="activity-item" key={act.id}>
                <div className="activity-info">
                  <h4>{act.type}</h4>
                  <p>
                    {act.duration} mins • {act.steps} steps • {act.calories} kcal
                  </p>
                </div>
                <button className="btn-del" onClick={() => handleDelete(act.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#64748b' }}>No activities logged yet. Add one above!</p>
        )}
      </div>
    </div>
  );
}

export default App;