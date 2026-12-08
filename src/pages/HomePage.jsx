import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectAllWorkouts,
  selectSearchedWorkouts,
  selectWorkoutsStatus,
  selectWorkoutsError,
  selectWeeklyGoal,
  setSearchQuery,
  setWeeklyGoal,
  fetchWorkouts,
} from '../features/workouts/workoutsSlice';
import { useDebounce } from '../hooks/useDebounce';
import WorkoutForm from '../components/WorkoutForm';
import StatsPanel from '../components/StatsPanel';
import FilterBar from '../components/FilterBar';
import WorkoutList from '../components/WorkoutList';

function HomePage() {
  const dispatch = useDispatch();
  const allWorkouts = useSelector(selectAllWorkouts);
  const searchedWorkouts = useSelector(selectSearchedWorkouts);
  const status = useSelector(selectWorkoutsStatus);
  const error = useSelector(selectWorkoutsError);
  const weeklyGoal = useSelector(selectWeeklyGoal);

  const [localSearch, setLocalSearch] = useState('');
  const [exerciseFilter, setExerciseFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  // Синхронізація дебаунсованого пошуку в Redux (Додаткове завдання, Варіант 7)
  const debouncedSearch = useDebounce(localSearch, 350);
  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  const uniqueExercises = useMemo(() => {
    const names = new Set();
    allWorkouts.forEach((w) => {
      (w.exercises || []).forEach((ex) => {
        if (ex.name) names.add(ex.name);
      });
    });
    return Array.from(names).sort();
  }, [allWorkouts]);

  const handleResetFilters = () => {
    setLocalSearch('');
    setExerciseFilter('all');
    setDateFrom('');
    setDateTo('');
    setSortBy('date-desc');
  };

  const filteredWorkouts = useMemo(() => {
    return searchedWorkouts
      .filter((w) => {
        if (exerciseFilter !== 'all') {
          const hasExercise = (w.exercises || []).some((ex) => ex.name === exerciseFilter);
          if (!hasExercise) return false;
        }
        if (dateFrom && w.date < dateFrom) return false;
        if (dateTo && w.date > dateTo) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'date-asc') return a.date.localeCompare(b.date);
        if (sortBy === 'duration-desc') return Number(b.duration) - Number(a.duration);
        return b.date.localeCompare(a.date);
      });
  }, [searchedWorkouts, exerciseFilter, dateFrom, dateTo, sortBy]);

  return (
    <main className="container main-layout">
      <WorkoutForm />
      <div className="right-column">
        <StatsPanel
          allWorkouts={allWorkouts}
          filteredWorkouts={filteredWorkouts}
          weeklyGoal={weeklyGoal}
          onGoalChange={(val) => dispatch(setWeeklyGoal(val))}
        />
        <section className="card history-section">
          <h2>Історія тренувань</h2>
          <FilterBar
            searchQuery={localSearch}
            onSearchChange={setLocalSearch}
            exerciseFilter={exerciseFilter}
            onExerciseFilterChange={setExerciseFilter}
            dateFrom={dateFrom}
            onDateFromChange={setDateFrom}
            dateTo={dateTo}
            onDateToChange={setDateTo}
            sortBy={sortBy}
            onSortChange={setSortBy}
            uniqueExercises={uniqueExercises}
            onResetFilters={handleResetFilters}
          />

          {status === 'loading' && (
            <p className="status-message">Завантаження тренувань...</p>
          )}
          {status === 'failed' && (
            <div className="error-banner">
              <p>Помилка завантаження: {error}</p>
              <button onClick={() => dispatch(fetchWorkouts())}>Спробувати ще раз</button>
            </div>
          )}
          {status === 'succeeded' && <WorkoutList workouts={filteredWorkouts} />}
        </section>
      </div>
    </main>
  );
}

export default HomePage;