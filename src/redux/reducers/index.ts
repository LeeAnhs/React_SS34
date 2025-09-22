import { combineReducers } from 'redux';
import studentReducer from './studentreducer';

const rootReducer = combineReducers({
    student: studentReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
