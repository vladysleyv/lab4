import { configureStore } from '@reduxjs/toolkit';
import workoutsReducer from '../features/workouts/workoutsSlice';
import { loggerMiddleware } from './loggerMiddleware';

export const store = configureStore({
  reducer: {
    workouts: workoutsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});