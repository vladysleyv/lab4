import { Link } from 'react-router-dom';
import { getWorkoutVolume } from '../utils/workoutHelpers';

function WorkoutCard({ workout, onDelete }) {
  const totalVolume = Math.round(getWorkoutVolume(workout));

  return (
    <article className="workout-card">
      <div className="workout-card-header">
        <div>
          <h3>
            <Link to={`/workouts/${workout.id}`} className="card-title-link">
              {workout.title}
            </Link>
          </h3>
          <div className="workout-meta">
            <span>📅 {workout.date}</span>
            <span className="badge">⏱ {workout.duration} хв</span>
            <span className="badge">🏋️ Тоннаж: {totalVolume} кг</span>
          </div>
        </div>

        <div className="card-actions">
          <Link to={`/workouts/${workout.id}`} className="btn btn-edit">
            Деталі / Редагувати
          </Link>
          <button
            type="button"
            onClick={() => onDelete(workout.id)}
            className="btn btn-delete"
          >
            Видалити
          </button>
        </div>
      </div>

      <table className="workout-exercises-table">
        <thead>
          <tr>
            <th>Вправа</th>
            <th>Підходи</th>
            <th>Повторення</th>
            <th>Вага (кг)</th>
            <th>Обсяг</th>
          </tr>
        </thead>
        <tbody>
          {workout.exercises.map((ex, idx) => (
            <tr key={`${workout.id}-ex-${idx}`}>
              <td>{ex.name}</td>
              <td>{ex.sets}</td>
              <td>{ex.reps}</td>
              <td>{Number(ex.weight) === 0 ? 'Власна вага' : `${ex.weight} кг`}</td>
              <td>{Math.round(Number(ex.sets) * Number(ex.reps) * Number(ex.weight))} кг</td>
            </tr>
          ))}
        </tbody>
      </table>

      {workout.notes && <p className="workout-notes-text">💬 {workout.notes}</p>}
    </article>
  );
}

export default WorkoutCard;