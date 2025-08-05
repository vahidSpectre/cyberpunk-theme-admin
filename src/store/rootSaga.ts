import { all, fork } from 'redux-saga/effects';
import { storiesSaga } from './stories/saga';
import { usersSaga } from './users/saga';
import { productsSaga } from './products/saga';
import { categoriesSaga } from './categories/saga';
import { foodMenuSaga } from './foodMenu/saga';
import { moderationSaga } from './moderation/saga';

export function* rootSaga() {
    yield all([
        fork(storiesSaga),
        fork(usersSaga),
        fork(productsSaga),
        fork(categoriesSaga),
        fork(foodMenuSaga),
        fork(moderationSaga),
    ]);
}