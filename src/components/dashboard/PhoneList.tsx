import { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { addActivityLog } from '../../services/activityService';

interface Contact {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  notes: string;
}

export function PhoneList() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const { data } = await supabase
        .from('referral_contacts')
        .select('*')
        .eq('contact_type', 'realtor')
        .limit(30);

      setContacts(data || []);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  const handleReached = async (contact: Contact) => {
    try {
      await addActivityLog(
        contact.id,
        'call',
        `Successfully reached ${contact.first_name} ${contact.last_name}`,
        new Date(),
        true
      );
      fetchContacts();
    } catch (error) {
      console.error('Error logging reached contact:', error);
    }
  };

  const handleAttempted = async (contact: Contact) => {
    try {
      await addActivityLog(
        contact.id,
        'call',
        `Attempted to reach ${contact.first_name} ${contact.last_name} - No connection`,
        new Date(),
        true
      );
      fetchContacts();
    } catch (error) {
      console.error('Error logging attempted contact:', error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
      <h2 className="text-lg font-medium mb-1">Today's Phone List</h2>
      <p className="text-sm text-warmGray mb-4">Goal is to make 30 dials a day</p>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">First Name</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Last Name</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Phone</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Email</th>
              <th className="px-4 py-2 text-center text-sm font-medium text-gray-500">Reached</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Notes</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact, index) => (
              <tr key={contact.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-2">{contact.first_name}</td>
                <td className="px-4 py-2">{contact.last_name}</td>
                <td className="px-4 py-2">{contact.phone}</td>
                <td className="px-4 py-2">{contact.email}</td>
                <td className="px-4 py-2">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => handleReached(contact)}
                      className="p-1 text-green-600 hover:text-green-700 rounded-full hover:bg-green-50"
                      title="Reached"
                    >
                      <Check className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleAttempted(contact)}
                      className="p-1 text-red-600 hover:text-red-700 rounded-full hover:bg-red-50"
                      title="Attempted - No Connection"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-2">
                  <input
                    type="text"
                    value={notes[contact.id] || ''}
                    onChange={(e) => setNotes(prev => ({ ...prev, [contact.id]: e.target.value }))}
                    className="w-full px-2 py-1 border rounded"
                    placeholder="Add notes..."
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}