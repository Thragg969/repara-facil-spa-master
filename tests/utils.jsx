<<<<<<< HEAD
import React from 'react';
import { render } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import { AppProvider } from '../src/context/AppContext.jsx';

export function renderWithProviders(ui, options) {
  return render(
    <HashRouter>
      <AppProvider>{ui}</AppProvider>
    </HashRouter>,
    options
=======
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppProvider } from "../src/context/AppContext.jsx";

// Esta función envuelve TODOS los tests con Router + AppProvider
export function renderWithProviders(ui, { route = "/" } = {}) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[route]}>
        {ui}
      </MemoryRouter>
    </AppProvider>
>>>>>>> 4ef1731 (Cambio de test)
  );
}
