import './App.css';
import { MantineProvider, createTheme } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/carousel/styles.css';
import '@mantine/tiptap/styles.css';

import { Provider } from 'react-redux';
import Store from './Store';

import AppRoutes from './Pages/AppRoutes';


function App() {
  const theme = createTheme({
    fontFamily: 'Poppins, sans-serif',
    primaryColor :'bright-sun',
    primaryShade :4,
    colors: {
      'bright-sun':['#fffbeb','#fff3c6','#ffe588','#ffd149','#ffbd20','#f99b07','#dd7302','#b74f06','#943d0c','#7a320d','#461802',],
      'mine-shaft': ['#f6f6f6','#e7e7e7','#d1d1d1','#b0b0b0','#888888','#6d6d6d','#5d5d5d','#4f4f4f','#454545','#3d3d3d','#2d2d2d',]
    },
  });
  return (
  <Provider store={Store}>
      <MantineProvider defaultColorScheme="dark" theme={theme}>
         <Notifications position="top-center" zIndex={1000} />
         <AppRoutes/>
      </MantineProvider>
      </Provider>
    );
}

export default App


