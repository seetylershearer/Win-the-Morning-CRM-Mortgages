import { Lead } from '../../types';
import { LeadTable } from './LeadTable';

interface LeadStatusSectionProps {
  title: string;
  leads: Lead[];
  bgColor: string;
  maxRows?: number;
}

export function LeadStatusSection({ title, leads, bgColor, maxRows = 8 }: LeadStatusSectionProps) {
  // If no leads, create empty rows up to 3
  const displayLeads = leads.length === 0 
    ? Array(3).fill(null) 
    : leads.slice(0, maxRows);

  return (
    <section className={`${bgColor} rounded-lg shadow-sm overflow-hidden mb-6`}>
      <div className="px-6 py-4 border-b border-gray-200/20">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">{title}</h2>
          <span className="text-sm font-medium">
            {leads.length} {leads.length === 1 ? 'Lead' : 'Leads'}
          </span>
        </div>
      </div>
      <div className="max-h-[400px] overflow-y-auto">
        <LeadTable leads={displayLeads} />
      </div>
    </section>
  );
}