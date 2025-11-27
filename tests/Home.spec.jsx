import React from 'react';
<<<<<<< HEAD
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../src/pages/Home.jsx';

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );
}

describe('Home page', () => {
  it('muestra el título de bienvenida', () => {
    renderHome();
    // Ajusta el texto exacto al que tengas en Home.jsx
    expect(screen.getByText(/Bienvenido a ReparaFácil/i)).toBeInTheDocument();
  });

  it('tiene un botón para ver servicios', () => {
    renderHome();
    expect(screen.getByRole('button', { name: /ver servicios/i })).toBeInTheDocument();
  });

  it('renderiza al menos un técnico destacado (por title)', () => {
    renderHome();
    // Ajusta el title si en tu UI usas otro texto
    const anyCard = screen.queryAllByTitle(/Técnico:/i);
    expect(anyCard.length).toBeGreaterThan(0);
=======
import { screen } from '@testing-library/react';
import Home from '../src/pages/Home.jsx';
import { renderWithProviders } from './utils.jsx';

describe('Home page', () => {
  it('muestra el título de bienvenida', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText(/ReparaFácil SPA/i)).toBeInTheDocument();
  });

  it('tiene un link para ver servicios', () => {
    renderWithProviders(<Home />);
    expect(
      screen.getByRole('link', { name: /ver servicios/i })
    ).toBeInTheDocument();
  });

  it('muestra al menos una tarjeta de servicio', () => {
    renderWithProviders(<Home />);

    // el título global de sección
    expect(screen.getByText(/Servicios que ofrecemos/i)).toBeInTheDocument();

    // Hay 3 servicios (electricidad, gasfitería, línea blanca)
    const cards = screen.getAllByText(/Ver más detalles →/i);
    expect(cards.length).toBeGreaterThan(0);
>>>>>>> 4ef1731 (Cambio de test)
  });
});
