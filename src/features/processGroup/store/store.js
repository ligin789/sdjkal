import { createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import processReducer from './reducer';
import rootSaga from './sagas';

const sagaMiddleware = createSagaMiddleware();

const store = createStore(
  processReducer,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(rootSaga);

export default store;
