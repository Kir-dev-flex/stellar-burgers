import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate
} from 'react-router-dom';

import { ConstructorPage } from '@pages';
import { Feed } from '@pages';
import { Login } from '@pages';
import { Register } from '@pages';
import { ForgotPassword } from '@pages';
import { ResetPassword } from '@pages';
import { Profile } from '@pages';
import { ProfileOrders } from '@pages';
import { NotFound404 } from '@pages';

import { IngredientDetails } from '@components';
import { OrderInfo } from '@components';

import { AppHeader } from '@components';
import { Modal } from '@components';
import { Preloader } from '@ui';

import { useDispatch, useSelector } from '../../services/store';
import { getUser, userActions } from '../../services/slices/userSlice';
import {
  getIsAuthChecked,
  getUser as getUserSelector
} from '../../services/selectors/userSelectors';
import { getCookie } from '../../utils/cookie';
import { fetchIngredients } from '../../services/slices/ingredientsSlice';

import '../../index.css';
import styles from './app.module.css';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const user = useSelector(getUserSelector);
  const isAuthChecked = useSelector(getIsAuthChecked);
  const location = useLocation();

  if (!isAuthChecked) {
    return <Preloader />;
  }

  return user ? (
    children
  ) : (
    <Navigate to='/login' replace state={{ from: location }} />
  );
};

const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const user = useSelector(getUserSelector);
  const isAuthChecked = useSelector(getIsAuthChecked);

  if (!isAuthChecked) {
    return null;
  }

  return user ? <Navigate to='/' replace /> : children;
};

const AppRoutes = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const backgroundLocation = (location.state as { background?: Location })
    ?.background;
  const navigate = useNavigate();
  const isAuthChecked = useSelector(getIsAuthChecked);

  useEffect(() => {
    dispatch(fetchIngredients());
  }, [dispatch]);

  useEffect(() => {
    if (!isAuthChecked) {
      const accessToken = getCookie('accessToken');
      if (accessToken) {
        dispatch(getUser());
      } else {
        dispatch(userActions.setAuthChecked());
      }
    }
  }, [dispatch, isAuthChecked]);

  const onClose = () => navigate(-1);

  return (
    <div className={styles.app}>
      <AppHeader />

      <Routes location={backgroundLocation || location}>
        <Route path='/' element={<ConstructorPage />} />
        <Route path='/feed' element={<Feed />} />

        <Route path='/ingredients/:id' element={<IngredientDetails />} />
        <Route path='/feed/:number' element={<OrderInfo />} />
        <Route
          path='/profile/orders/:number'
          element={
            <ProtectedRoute>
              <OrderInfo />
            </ProtectedRoute>
          }
        />

        <Route
          path='/login'
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path='/register'
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route
          path='/forgot-password'
          element={
            <PublicRoute>
              <ForgotPassword />
            </PublicRoute>
          }
        />
        <Route
          path='/reset-password'
          element={
            <PublicRoute>
              <ResetPassword />
            </PublicRoute>
          }
        />

        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path='/profile/orders'
          element={
            <ProtectedRoute>
              <ProfileOrders />
            </ProtectedRoute>
          }
        />

        <Route path='*' element={<NotFound404 />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route
            path='/ingredients/:id'
            element={
              <Modal title='Детали ингредиента' onClose={onClose}>
                <IngredientDetails />
              </Modal>
            }
          />
          <Route
            path='/feed/:number'
            element={
              <Modal title='' onClose={onClose}>
                <OrderInfo />
              </Modal>
            }
          />
          <Route
            path='/profile/orders/:number'
            element={
              <ProtectedRoute>
                <Modal title='' onClose={onClose}>
                  <OrderInfo />
                </Modal>
              </ProtectedRoute>
            }
          />
        </Routes>
      )}
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
