import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    // auth: authReducer,
    // vehicles: vehiclesReducer,
    // reservations: reservationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 