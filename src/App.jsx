import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWorkouts, selectWorkoutsStatus } from './features/workouts/workoutsSlice';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WorkoutDetails from './pages/WorkoutDetails';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const dispatch = useDispatch();
  const status = useSelector(selectWorkoutsStatus);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchWorkouts());
    }
  }, [status, dispatch]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/workouts/:id" element={<WorkoutDetails />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;