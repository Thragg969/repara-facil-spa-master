<<<<<<< HEAD
import React, { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Agenda() {
  const { agenda, removeCita } = useApp();
  const [params] = useSearchParams();

  const techId = params.get("tech") || "";
  const techName = params.get("name") || "";

  const citasOrdenadas = useMemo(() => {
    return [...agenda].sort((a, b) => (a.fecha || "").localeCompare(b.fecha || ""));
  }, [agenda]);

=======
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

import { getAgenda, cancelarAgenda } from "../api/agendaService";

export default function Agenda() {
  const { agenda, setAgenda } = useApp();
  const [params] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const techId = params.get("tech") || "";
  const techName = params.get("name") || "";

  useEffect(() => {
    if (import.meta.env.MODE === "test") {
      setAgenda([]);
      setLoading(false);
      return;
    }

    async function loadAgenda() {
      try {
        setLoading(true);
        const data = await getAgenda();
        setAgenda(Array.isArray(data) ? data : []);
      } catch {
        setError("No se pudo cargar la agenda.");
      } finally {
        setLoading(false);
      }
    }

    loadAgenda();
  }, [setAgenda]);

  const citasOrdenadas = useMemo(() => {
    if (!agenda) return [];
    return [...agenda].sort((a, b) =>
      (a.fecha || "").localeCompare(b.fecha || "")
    );
  }, [agenda]);

  const handleCancelar = async (id) => {
    if (!id) return;

    if (import.meta.env.MODE !== "test") {
      if (!confirm("¿Deseas cancelar esta cita?")) return;
    }

    try {
      await cancelarAgenda(id);
      setAgenda((prev) => prev.filter((c) => c.id !== id));

      if (import.meta.env.MODE !== "test") {
        alert("Cita cancelada correctamente.");
      }
    } catch {
      if (import.meta.env.MODE !== "test") alert("Error al cancelar.");
    }
  };

>>>>>>> 4ef1731 (Cambio de test)
  return (
    <>
      <h2 className="mb-3">Agenda</h2>

      {techName ? (
<<<<<<< HEAD
        <div className="alert alert-info d-flex justify-content-between align-items-center">
          <div>
            <strong>Técnico preseleccionado:</strong> {techName}
            {techId ? <span className="text-muted"> (ID: {techId})</span> : null}
          </div>
          <span className="small text-muted">El servicio que agendes quedará asociado a este técnico.</span>
        </div>
      ) : null}

      {(!agenda || agenda.length === 0) ? (
        <p className="text-muted">
          <strong>No tienes citas aún</strong>. Ve a <strong>Servicios</strong> para agendar una.
        </p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
=======
        <div className="alert alert-info">
          <strong>Técnico preseleccionado:</strong> {techName}
        </div>
      ) : null}

      {loading ? (
        <p className="text-muted">Cargando agenda...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : agenda.length === 0 ? (
        <p className="text-muted">
          <strong>No tienes citas aún</strong> — Ve a <strong>Servicios</strong> para agendar una.
        </p>
      ) : (
        <div className="table-responsive">
          <table className="table" role="table">
>>>>>>> 4ef1731 (Cambio de test)
            <thead>
              <tr>
                <th>#</th>
                <th>Cliente</th>
                <th>Dirección</th>
                <th>Fecha</th>
                <th>Servicio</th>
                <th>Técnico</th>
                <th>Estado</th>
<<<<<<< HEAD
                <th style={{ width: 120 }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {citasOrdenadas.map((c, idx) => (
                <tr key={c.id || `${c.cliente}-${idx}`}>
                  <td>{idx + 1}</td>
                  <td>{c.cliente || "-"}</td>
                  <td>{c.direccion || "-"}</td>
                  <td>{c.fecha || "-"}</td>
                  <td>{c.servicio || "-"}</td>
                  <td>{c.tecnico_nombre || "-"}</td>
                  <td>{c.estado || "Pendiente"}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeCita(c.id)}
=======
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {citasOrdenadas.map((c, idx) => (
                <tr key={c.id}>
                  <td>{idx + 1}</td>
                  <td>{c.cliente}</td>
                  <td>{c.direccion}</td>
                  <td>{c.fecha}</td>
                  <td>{c.servicio}</td>
                  <td>{c.tecnico_nombre || "-"}</td>
                  <td>{c.estado}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleCancelar(c.id)}
>>>>>>> 4ef1731 (Cambio de test)
                    >
                      Cancelar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
