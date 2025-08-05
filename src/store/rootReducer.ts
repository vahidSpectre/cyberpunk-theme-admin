import { combineReducers } from 'redux';
import { storiesReducer } from './stories/reducer';
import { usersReducer } from './users/reducer';
import { productsReducer } from './products/reducer';
import { categoriesReducer } from './categories/reducer';
import { foodMenuReducer } from './foodMenu/reducer';
import { moderationReducer } from './moderation/reducer';

export const rootReducer = combineReducers({
    stories: storiesReducer,
    users: usersReducer,
    products: productsReducer,
    categories: categoriesReducer,
    foodMenu: foodMenuReducer,
    moderation: moderationReducer,
});

export type RootState = ReturnType<typeof rootReducer>;