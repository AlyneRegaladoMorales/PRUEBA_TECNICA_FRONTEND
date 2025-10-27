import { useEffect, useState } from "react";
import type { Contact } from "../models/Contact";
import {
  getAllContacts,
  deleteContact,
  searchContacts
} from "../service/ContactService";
import Form from "./Form";

const Table = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState(""); 
  const [loading, setLoading] = useState(false); 

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const allContacts = await getAllContacts();
      setContacts(allContacts ?? []);
    } catch (error) {
      console.error("Error al obtener contactos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim() === "") {
      fetchContacts();
      return;
    }
    setLoading(true);
    try {
      const filtered = await searchContacts(search);
      setContacts(filtered ?? []);
    } catch (error) {
      console.error("Error al buscar contactos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!window.confirm("¿Seguro que deseas eliminar este contacto?")) return;
    await deleteContact(id);
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const handleClear = () => {
    setSearch("");
    fetchContacts();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
        Lista de Contactos
      </h2>

      <div className="mb-6">
        <Form onContactCreated={fetchContacts} />
      </div>

      <form
        onSubmit={handleSearch}
        className="flex items-center gap-2 mb-6 justify-center"
      >
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-md p-2 w-64 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Buscar
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition"
        >
          Limpiar
        </button>
      </form>

      {loading ? (
        <p className="text-center text-gray-600">Cargando...</p>
      ) : contacts.length === 0 ? (
        <p className="text-center text-gray-600">No se encontraron contactos.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 bg-white rounded-lg shadow-md">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Nombre</th>
                <th className="py-3 px-4 text-left">Correo</th>
                <th className="py-3 px-4 text-left">Teléfono</th>
                <th className="py-3 px-4 text-left">Foto</th>
                <th className="py-3 px-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact, index) => (
                <tr
                  key={contact.id}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="py-2 px-4">{contact.id}</td>
                  <td className="py-2 px-4">{contact.name}</td>
                  <td className="py-2 px-4">{contact.email}</td>
                  <td className="py-2 px-4">{contact.phone}</td>
                  <td className="py-2 px-4">
                    {contact.photo && (
                      <img
                        src={contact.photo}
                        alt={contact.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                  </td>
                  <td className="py-2 px-4 text-center">
                    <button
                      onClick={() => handleDelete(contact.id!)}
                      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Table;
