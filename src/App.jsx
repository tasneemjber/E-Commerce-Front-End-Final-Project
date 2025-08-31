import React from 'react';
import { RouterProvider } from 'react-router-dom';
import routes from './routes.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function App() {
  return (
    <RouterProvider router={routes} />
  );
}
