import type { Contact } from "../models/Contact";
import { API_URL } from "../utils/Constans";

export const getAllContacts = async (): Promise<Contact[]|undefined> => {
    try {
        const response = await fetch(`${API_URL}/contacts`);
        if (!response.ok) {
            throw new Error("Failed to fetch contacts");
        }
        const data = await response.json();
        return data as Contact[];
    } catch (error) {
        throw new Error("Algo salio mal, intenta mas tarde");
    }
}

export const createContact = async (contact: Contact): Promise<Contact | undefined> => {
    try {
        const response = await fetch(`${API_URL}/contacts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contact)
        });
        if (!response.ok) {
            throw new Error("Failed to create contact");
        }
        const data = await response.json();
        return data as Contact;
    } catch (error) {
        throw new Error("Algo salio mal, intenta mas tarde");
    }
}

export const updateContact = async (contact: Contact): Promise<Contact | undefined> => {
    try {
        const response = await fetch(`${API_URL}/contacts/${contact.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contact)
        });
        if (!response.ok) {
            throw new Error("Fallo al actualizar el contacto");
        }
        const data = await response.json();
        return data as Contact;
    } catch (error) {
        throw new Error("Algo salio mal, intenta mas tarde");
    }
}
export const deleteContact = async (id: number): Promise<void> => {
    try {
        const response = await fetch(`${API_URL}/contacts/${id}`, {
            method: "DELETE"
        });
        if (!response.ok) {
            throw new Error("Fallo al eliminar el contacto");
        }
    } catch (error) {
        throw new Error("Algo salio mal, intenta mas tarde");
    }
}

export const searchContacts = async (name: string): Promise<Contact[] | undefined> => {
    try {
        const response = await fetch(`${API_URL}/contacts/search?name=${encodeURIComponent(name)}`);
        if (!response.ok) {
            throw new Error("Failed to search contacts");
        }
        const data = await response.json();
        return data as Contact[];
    } catch (error) {
        throw new Error("Algo salio mal, intenta mas tarde");
    }
}

