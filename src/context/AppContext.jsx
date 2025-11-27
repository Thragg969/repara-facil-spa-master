import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
<<<<<<< HEAD
  // ====== tus estados actuales ======
  const [servicios, setServicios] = useState([]);
  const [tecnicos, setTecnicos] = useState([]);
  const [agenda, setAgenda] = useState([]);

  // ====== tus funciones originales ======
  const addCita = (nuevaCita) => setAgenda((prev) => [...prev, nuevaCita]);
  const removeCita = (id) =>
    setAgenda((prev) => prev.filter((c) => c.id !== id));

  // ====== contador global ======
=======
  // ====== ESTADOS ======
  const [servicios, setServicios] = useState([]);
  const [tecnicos, setTecnicos] = useState([]);

  // 🔥 ESTA ES LA CLAVE: agenda + setAgenda expuestos para Agenda.jsx
  const [agenda, setAgenda] = useState([]);

  // ====== FUNCIONES ======
  const addCita = (nueva) => {
    setAgenda((prev) => [...prev, nueva]);
  };

  const removeCita = (id) =>
    setAgenda((prev) => prev.filter((c) => c.id !== id));

  // ====== CONTADOR GLOBAL ======
>>>>>>> 4ef1731 (Cambio de test)
  const [counter, setCounter] = useState(0);
  const add = () => setCounter((c) => c + 1);
  const reset = () => setCounter(0);

<<<<<<< HEAD
  // ====== AUTENTICACIÓN DE CLIENTE ======
  const [usuario, setUsuario] = useState(null);

  // al cargar la app, recuperar usuario logueado si existe
  useEffect(() => {
    const guardado = localStorage.getItem("usuario");
    if (guardado) {
      setUsuario(JSON.parse(guardado));
    }
  }, []);

  // registrar nuevo cliente (solo cliente, no técnico/admin)
  const registerCliente = (nombre, email, password) => {
    const raw = localStorage.getItem("clientesAuth");
    const clientesGuardados = raw ? JSON.parse(raw) : [];

    const yaExiste = clientesGuardados.some((c) => c.email === email);
    if (yaExiste) {
=======
  // ====== AUTENTICACIÓN ======
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const guardado = localStorage.getItem("usuario");
    if (guardado) setUsuario(JSON.parse(guardado));
  }, []);

  const registerCliente = (nombre, email, password) => {
    const raw = localStorage.getItem("clientesAuth");
    const clientes = raw ? JSON.parse(raw) : [];

    if (clientes.some((c) => c.email === email)) {
>>>>>>> 4ef1731 (Cambio de test)
      return { ok: false, error: "El correo ya está registrado." };
    }

    const nuevo = { nombre, email, password };
<<<<<<< HEAD
    const actualizados = [...clientesGuardados, nuevo];
    localStorage.setItem("clientesAuth", JSON.stringify(actualizados));

    return { ok: true };
  };

  // login de cliente usando los datos registrados
  const login = (email, password) => {
    // console.log("login called with:", email
    const raw = localStorage.getItem("clientesAuth");
    const clientesGuardados = raw ? JSON.parse(raw) : [];

    const encontrado = clientesGuardados.find(
      (c) => c.email === email && c.password === password
    );

    if (!encontrado) {
      return false;
    }

    const clienteSesion = {
=======
    localStorage.setItem(
      "clientesAuth",
      JSON.stringify([...clientes, nuevo])
    );
    return { ok: true };
  };

  const login = (email, password) => {
    const raw = localStorage.getItem("clientesAuth");
    const clientes = raw ? JSON.parse(raw) : [];

    const encontrado = clientes.find(
      (c) => c.email === email && c.password === password
    );

    if (!encontrado) return false;

    const sesion = {
>>>>>>> 4ef1731 (Cambio de test)
      nombre: encontrado.nombre,
      email: encontrado.email,
      rol: "cliente",
    };

<<<<<<< HEAD
    setUsuario(clienteSesion);
    localStorage.setItem("usuario", JSON.stringify(clienteSesion));
=======
    setUsuario(sesion);
    localStorage.setItem("usuario", JSON.stringify(sesion));
>>>>>>> 4ef1731 (Cambio de test)
    return true;
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem("usuario");
  };

<<<<<<< HEAD
  // ====== value con todo lo que expones ======
=======
  // ====== EXPUESTO AL CONTEXTO ======
>>>>>>> 4ef1731 (Cambio de test)
  const value = useMemo(
    () => ({
      servicios,
      tecnicos,
      agenda,
<<<<<<< HEAD
=======
      setAgenda, // 🔥 NECESARIO PARA Agenda.jsx
>>>>>>> 4ef1731 (Cambio de test)
      addCita,
      removeCita,
      counter,
      add,
      reset,
<<<<<<< HEAD
      // auth
=======
>>>>>>> 4ef1731 (Cambio de test)
      usuario,
      login,
      logout,
      registerCliente,
    }),
    [servicios, tecnicos, agenda, counter, usuario]
  );

<<<<<<< HEAD
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
=======
  return (
    <AppContext.Provider value={value}>{children}</AppContext.Provider>
  );
>>>>>>> 4ef1731 (Cambio de test)
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp debe usarse dentro de AppProvider");
  return ctx;
}
