import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { bookSlice } from './slices/bookSlice';


// combineSlices сам возьмёт имя 'book' из bookSlice.name и соберёт корневой редьюсер
const rootReducer = combineSlices(bookSlice)

export const store = configureStore({
  reducer: rootReducer,
});
