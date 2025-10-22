import {RouterProvider} from 'react-router';
import {router} from './routes/Routes';
import Providers from './context/Providers';
import {Toaster} from 'sonner';
import {PersistGate} from 'redux-persist/integration/react';
import {persistor} from './redux/store';

function App() {
  return (
    <main className="bg-primary/10">
      <Providers>
        <PersistGate loading={null} persistor={persistor}>
          {/* Navbar */}
          <RouterProvider router={router} />,
          <Toaster position="top-center" />
        </PersistGate>
      </Providers>
    </main>
  );
}

export default App;
