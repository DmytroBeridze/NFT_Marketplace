import { configureStore, type Middleware } from '@reduxjs/toolkit';
import burgerReducer from '../../features/BurgerMenu/model/burgerSlice';
import overlayReducer from '../../shared/ui/molecules/Overlay/model/OverlaySlice';
import userReducer from '../../entities/user/model/userSlice';
import { authApi } from '../../features/AuthorizationModal/model';
import { userApi } from '../../entities/user/model';
import { statisticsApi } from '../../features/MarketplaceHero/model/statisticApi';
import { nftApi } from '../../entities/nft/model/api';
import { trendingCollectionApi } from '../../features/TrendingCollection/model';
import { topCreatorsGalleryApi } from '../../features/TopCreatorsGallery/model/index';
import { categoriesApi } from '../../features/BrowseCategories/model/index';
import { collectionApi } from '../../entities/collection/model/index';
// import { getNftsByCreateDateApi } from '../../entities/nft/model/api';
import { discountedWorkApi } from '../../entities/DiscountedWork/model/index';
import { subscribeApi } from '../../features/SubscribeByEmail/model/index';
import { subscribeFollowersApi } from '../../entities/subscribe/model';
import { currencyApi } from '../../shared/model/index';
import { salesConfigApi } from '../../entities/sales-config/model/index';
import { editProfilenApi } from '../../pages/EditProfile/model/EditProfileApi';

// ------Testing middleware
const testMiddleware: Middleware = () => (next) => (action: any) => {
  console.log('[Test action]:', action.type);
  return next(action);
};
// ------

export const store = configureStore({
  reducer: {
    burger: burgerReducer,
    overlay: overlayReducer,
    user: userReducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [statisticsApi.reducerPath]: statisticsApi.reducer,
    [nftApi.reducerPath]: nftApi.reducer,
    [trendingCollectionApi.reducerPath]: trendingCollectionApi.reducer,
    [topCreatorsGalleryApi.reducerPath]: topCreatorsGalleryApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    // [getNftsByCreateDateApi.reducerPath]: getNftsByCreateDateApi.reducer,
    [discountedWorkApi.reducerPath]: discountedWorkApi.reducer,
    [subscribeApi.reducerPath]: subscribeApi.reducer,
    [subscribeFollowersApi.reducerPath]: subscribeFollowersApi.reducer,
    [currencyApi.reducerPath]: currencyApi.reducer,
    [collectionApi.reducerPath]: collectionApi.reducer,
    [salesConfigApi.reducerPath]: salesConfigApi.reducer,
    [editProfilenApi.reducerPath]: editProfilenApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(userApi.middleware)
      .concat(statisticsApi.middleware)
      .concat(nftApi.middleware)
      .concat(trendingCollectionApi.middleware)
      .concat(topCreatorsGalleryApi.middleware)
      .concat(categoriesApi.middleware)
      // .concat(getNftsByCreateDateApi.middleware)
      .concat(discountedWorkApi.middleware)
      .concat(subscribeApi.middleware)
      .concat(subscribeFollowersApi.middleware)
      .concat(currencyApi.middleware)
      .concat(collectionApi.middleware)
      .concat(salesConfigApi.middleware)
      .concat(editProfilenApi.middleware),

  // .prepend(testMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
