import { useState, type FormEvent } from "react";
import type { Contact } from "../models/Contact";
import { createContact } from "../service/ContactService";

interface FormProps {
  onContactCreated: () => void; 
}

const Form = ({ onContactCreated }: FormProps) => {
    const [contact, setContact] = useState<Contact>({} as Contact);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const newContact = await createContact(contact);
            if (newContact) {
                setContact({
                    id: 0,
                    name: "",
                    email: "",
                    phone: ""
                });
                onContactCreated(); 
            }
        } catch (error) {
            console.error(error);
        }
    };
    
  return (
    <div className="flex ">
      <form onSubmit={handleSubmit} className="gap-15 ">
        <input
          type="text"
          placeholder="Name"
          value={contact.name}
          onChange={(e) => setContact({ ...contact, name: e.target.value })}
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
        />
        <input
          type="email"
          placeholder="Email"
          value={contact.email}
          onChange={(e) => setContact({ ...contact, email: e.target.value })}
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
        />
        <input
          type="tel"
          placeholder="Phone"
          value={contact.phone}
          onChange={(e) => setContact({ ...contact, phone: e.target.value })}
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
        />
        <input
        type="text"
        placeholder="Link"
        value={contact.photo || ""}
        onChange={(e) => setContact({ ...contact, photo: e.target.value })}
        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
        />
       

        <button type="submit"
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"

        >Crear contacto</button>
      </form>
    </div>
  )
}

export default Form
