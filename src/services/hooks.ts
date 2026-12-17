import type { store } from './store';
import {
     useDispatch as dispatchHook,
     useSelector as selectorHook
} from 'react-redux';


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = dispatchHook.withTypes<AppDispatch>();
export const useAppSelector = selectorHook.withTypes<RootState>();