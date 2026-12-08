import { getWorkoutSets, getWorkoutVolume } from '../utils/workoutHelpers';

function StatsPanel({ allWorkouts, filteredWorkouts, weeklyGoal, onGoalChange }) {
  const stats = filteredWorkouts.reduce(
    (acc, entry) => {
      acc.totalWorkouts += 1;
      acc.totalDuration += Number(entry.duration);
      acc.totalSets += getWorkoutSets(entry);
      acc.totalVolume += getWorkoutVolume(entry);
      return acc;
    },
    { totalWorkouts: 0, totalDuration: 0, totalSets: 0, totalVolume: 0 }
  );

  // Підрахунок тренувань за останні 7 днів
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);
  const minDateStr = sevenDaysAgo.toISOString().split('T')[0];
  const maxDateStr = today.toISOString().split('T')[0];

  const last7DaysCount = allWorkouts.filter(
    (e) => e.date >= minDateStr && e.date <= maxDateStr
  ).length;

  const percent = Math.min(100, Math.round((last7DaysCount / weeklyGoal) * 100));

  const handleGoalInput = (e) => {
    const parsed = parseInt(e.target.value, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 14) {
      onGoalChange(parsed);
    }
  };

  return (
    <aside className="card stats-section">
      <div className="goal-box">
        <div className="goal-header">
          <div>
            <h3>🎯 Тижнева ціль тренувань</h3>
            <p className="goal-subtext">
              Виконано {last7DaysCount} з {weeklyGoal} тренувань за останні 7 днів ({percent}%)
            </p>
          </div>
          <div className="goal-input-wrap">
            <label htmlFor="weekly-goal-input">Ціль/тиждень:</label>
            <input
              type="number"
              id="weekly-goal-input"
              min="1"
              max="14"
              value={weeklyGoal}
              onChange={handleGoalInput}
            />
          </div>
        </div>
        <div className="progress-bar-track">
          <div
            className={`progress-bar-fill ${percent >= 100 ? 'completed' : ''}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <h3>📊 Статистика за обраною вибіркою</h3>
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Тренувань</span>
          <strong className="stat-value">{stats.totalWorkouts}</strong>
        </div>
        <div className="stat-item">
          <span className="stat-label">Загальний час</span>
          <strong className="stat-value">{stats.totalDuration} хв</strong>
        </div>
        <div className="stat-item">
          <span className="stat-label">Усього підходів</span>
          <strong className="stat-value">{stats.totalSets}</strong>
        </div>
        <div className="stat-item">
          <span className="stat-label">Загальний тоннаж</span>
          <strong className="stat-value">{Math.round(stats.totalVolume)} кг</strong>
        </div>
      </div>
    </aside>
  );
}

export default StatsPanel;