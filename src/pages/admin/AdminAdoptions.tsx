import { useState, useEffect, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section>
    <h3 className="font-bold mb-2">{title}</h3>
    {children}
  </section>
);
const TwoColumnGrid = ({ children }: { children: ReactNode }) => (
  <div className="grid sm:grid-cols-2 gap-3">{children}</div>
);
const Info = ({ label, value }: { label: string; value: string }) => (
  <div className="break-words">
    <span className="text-sm text-gray-600">{label}</span>
    <p>{value || '—'}</p>
  </div>
);

export default function AdminAdoptions() {
  const { user } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [message, setMessage] = useState('Loading applications…');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!user) return;
    let live = true;
    supabase
      .from('adoption_applications')
      .select('*, pets!inner(name,shelter_id)')
      .eq('pets.shelter_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!live) return;
        setRows(data || []);
        setMessage(
          error
            ? 'Unable to load applications.'
            : 'No applications for your shelter.',
        );
      });
    return () => {
      live = false;
    };
  }, [user?.id]);
  async function updateApplicationStatus(id: string, status: string) {
    if (busy || !user || selectedApplication?.pets.shelter_id !== user.id)
      throw new Error('Unavailable');
    setBusy(true);
    try {
      const { error } = await supabase
        .from('adoption_applications')
        .update({ status })
        .eq('id', id)
        .eq('status', 'pending')
        .select('id')
        .single();
      if (error) throw error;
      setRows((items) =>
        items.map((r) => (r.id === id ? { ...r, status } : r)),
      );
    } catch (e) {
      setError(
        'Could not update this request. Check your permissions and refresh the page.',
      );
      throw e;
    } finally {
      setBusy(false);
    }
  }
  return (
    <main>
      <h1 className="text-3xl font-bold mb-6">Adoption requests</h1>
      {!rows.length && <p>{message}</p>}
      {rows.map((r) => (
        <button
          key={r.id}
          className="flex justify-between p-4 rounded-xl bg-white w-full mb-3"
          onClick={() => {
            setError('');
            setSelectedApplication(r);
          }}
        >
          <strong>{r.pets.name}</strong>
          <span>{r.status} · View details</span>
        </button>
      ))}
      {/* Application Details Modal */}
      {selectedApplication && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Application Details</h2>
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="text-gray-500 hover:text-gray-700"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Personal Information */}
                <Section title="Personal Information">
                  <TwoColumnGrid>
                    <Info
                      label="Name"
                      value={`${selectedApplication.personal_info.firstName} ${selectedApplication.personal_info.lastName}`}
                    />
                    <Info
                      label="Email"
                      value={selectedApplication.personal_info.email}
                    />
                    <Info
                      label="Phone"
                      value={selectedApplication.personal_info.phone}
                    />
                    <Info
                      label="Address"
                      value={`${selectedApplication.personal_info.address}, ${selectedApplication.personal_info.city}, ${selectedApplication.personal_info.state} ${selectedApplication.personal_info.zipCode}`}
                    />
                  </TwoColumnGrid>
                </Section>

                {/* Home Information */}
                <Section title="Home Information">
                  <TwoColumnGrid>
                    <Info
                      label="Housing Type"
                      value={selectedApplication.home_info.housing}
                    />
                    <Info
                      label="Own/Rent"
                      value={selectedApplication.home_info.ownRent}
                    />
                    <Info
                      label="Has Yard"
                      value={
                        selectedApplication.home_info.hasYard ? 'Yes' : 'No'
                      }
                    />
                    <Info
                      label="Has Children"
                      value={
                        selectedApplication.home_info.hasChildren ? 'Yes' : 'No'
                      }
                    />
                  </TwoColumnGrid>
                </Section>

                {/* Experience */}
                <Section title="Experience">
                  <div className="space-y-4">
                    <Info
                      label="Previous Pet Experience"
                      value={selectedApplication.experience.petExperience}
                    />
                    <Info
                      label="Hours Pet Will Be Alone"
                      value={`${selectedApplication.experience.hoursAlone} hours`}
                    />
                    <Info
                      label="Exercise Plan"
                      value={selectedApplication.experience.exercisePlan}
                    />
                  </div>
                </Section>

                {/* References */}
                <Section title="References">
                  <TwoColumnGrid>
                    <Info
                      label="Reference Name"
                      value={selectedApplication.reference_info?.refName}
                    />
                    <Info
                      label="Reference Phone"
                      value={selectedApplication.reference_info?.refPhone}
                    />
                    <Info
                      label="Relationship"
                      value={
                        selectedApplication.reference_info?.refRelationship
                      }
                    />
                  </TwoColumnGrid>
                </Section>
              </div>

              {error && <p role="alert">{error}</p>}
              {selectedApplication.status === 'pending' && !busy && (
                <div className="mt-8 flex justify-end space-x-4">
                  <button
                    onClick={async () => {
                      try {
                        await updateApplicationStatus(
                          selectedApplication.id,
                          'rejected',
                        );
                        setSelectedApplication(null);
                      } catch (error) {
                        console.error('Failed to reject application:', error);
                      }
                    }}
                    className="px-4 py-2 border border-error-600 text-error-600 rounded-lg hover:bg-error-50"
                  >
                    Reject
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        await updateApplicationStatus(
                          selectedApplication.id,
                          'approved',
                        );
                        setSelectedApplication(null);
                      } catch (error) {
                        console.error('Failed to approve application:', error);
                      }
                    }}
                    className="px-4 py-2 bg-success-600 text-white rounded-lg hover:bg-success-700"
                  >
                    Approve
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}
