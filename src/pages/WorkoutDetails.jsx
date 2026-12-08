import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectAllWorkouts,
  updateWorkout,
  deleteWorkout,
} from '../features/workouts/workoutsSlice';
import WorkoutForm from '../components/WorkoutForm';

function WorkoutDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const workouts = useSelector(selectAllWorkouts);
  const [isEditing, setIsEditing] = useState(false);

  const workout = workouts.find((item) => String(item.id) === String(id));

  if (!workout) {
    return (
      <main className="container">
        <div className="card">
          <h2>Тренування не знайдено</h2>
          <button className="btn-primary" onClick={() => navigate('/')}>
            На головну
          </button>
        </div>
      </main>
    );
  }

  const handleUpdate = async (updatedData) => {
    await dispatch(updateWorkout({ id: workout.id, updatedData }));
    setIsEditing(false);
  };

  const handleDelete = async () => {
    await dispatch(deleteWorkout(workout.id));
    navigate('/');
  };

  if (isEditing) {
    return (
      <main className="container">
        <button className="btn-secondary" onClick={() => setIsEditing(false)}>
          ← Назад до перегляду
        </button>
        <WorkoutForm
          initialData={workout}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      </main>
    );
  }

  return (
    <main className="container">
      <Link to="/" className="btn-secondary">
        ← Назад до історії тренувань
      </Link>
      <section className="card" style={{ marginTop: '1rem' }}>
        <h2>{workout.title}</h2>
        <p>
          <strong>Дата:</strong> {workout.date} | <strong>Тривалість:</strong> {workout.duration} хв
        </p>

        {workout.exercises && workout.exercises.length > 0 && (
          <table className="exercises-table">
            <thead>
              <tr>
                <th>Вправа</th>
                <th>Підходи</th>
                <th>Повторення</th>
                <th>Вага (кг)</th>
              </tr>
            </thead>
            <tbody>
              {workout.exercises.map((ex, idx) => (
                <tr key={idx}>
                  <td>{ex.name}</td>
                  <td>{ex.sets}</td>
                  <td>{ex.reps}</td>
                  <td>{ex.weight > 0 ? `${ex.weight} кг` : 'Власна вага'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {workout.notes && (
          <p style={{ marginTop: '1rem' }}>
            <strong>Нотатки:</strong> {workout.notes}
          </p>
        )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '1.5rem' }}>
          <button className="btn-primary" onClick={() => setIsEditing(true)}>
            Редагувати
          </button>
          <button className="btn-danger" onClick={handleDelete}>
            Видалити
          </button>
        </div>
      </section>
    </main>
  );
}

export default WorkoutDetails;