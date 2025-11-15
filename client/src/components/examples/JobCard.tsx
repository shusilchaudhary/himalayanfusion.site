import JobCard from '../JobCard';

export default function JobCardExample() {
  return (
    <div className="max-w-2xl p-6 space-y-4">
      <JobCard
        id="1"
        title="Head Chef"
        department="Kitchen"
        location="Samakhusi, Kathmandu"
        jobType="Full-time"
        description="We're seeking an experienced Head Chef with expertise in Himalayan and fusion cuisine. Lead our culinary team in creating innovative dishes that blend traditional flavors with modern techniques."
        salary="NPR 80,000 - 120,000/month"
        postedDate={new Date('2025-01-10')}
        isOpen={true}
        onApply={() => console.log('Apply clicked')}
      />
      
      <JobCard
        id="2"
        title="Bartender"
        department="Bar"
        location="Samakhusi, Kathmandu"
        jobType="Full-time"
        description="Join our bar team and craft signature cocktails using premium spirits and Himalayan-inspired ingredients."
        salary="NPR 35,000 - 50,000/month"
        postedDate={new Date('2025-01-15')}
        isOpen={true}
        isAdmin={true}
        onEdit={() => console.log('Edit clicked')}
        onDelete={() => console.log('Delete clicked')}
        onToggleStatus={() => console.log('Toggle status clicked')}
      />
    </div>
  );
}
