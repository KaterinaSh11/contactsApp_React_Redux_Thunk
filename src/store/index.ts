import {
  legacy_createStore as createStore,
  applyMiddleware,
  combineReducers,
  compose
} from 'redux';
import { thunk } from 'redux-thunk';

import { contactReducer } from './reducers/contactReducer';
import { favoriteReducer } from './reducers/favoriteReducer';
import { groupReducer } from './reducers/groupReducer';

const rootReducer = combineReducers({
  contacts: contactReducer,
  favorites: favoriteReducer,
  groups: groupReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

const composeEnhancers =
  (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  rootReducer,
  composeEnhancers(
    applyMiddleware(thunk)
  )
);
