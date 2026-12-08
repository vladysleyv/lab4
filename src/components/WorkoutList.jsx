import { useDispatch } from 'react-redux';
import { deleteWorkout } from '../features/workouts/workoutsSlice';
import WorkoutCard from './WorkoutCard';

function WorkoutList({ workouts }) {
  const dispatch = useDispatch();

  if (workouts.length === 0) {
    return <p className="empty-state">Тренувань за обраними фільтрами не знайдено.</p>;
  }

  return (
    <div className="workout-list">
      {workouts.map((workout) => (
        <WorkoutCard
          key={workout.id}
          workout={workout}
          onDelete={(id) => dispatch(deleteWorkout(id))}
        />
      ))}
    </div>
  );
}

export default WorkoutList;