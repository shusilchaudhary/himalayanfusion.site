import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, Briefcase, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { format } from 'date-fns';

interface JobCardProps {
  id: string;
  title: string;
  department: string;
  location: string;
  jobType: string;
  description: string;
  salary?: string;
  postedDate: Date;
  isOpen: boolean;
  isAdmin?: boolean;
  onApply?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleStatus?: () => void;
}

export default function JobCard({
  id,
  title,
  department,
  location,
  jobType,
  description,
  salary,
  postedDate,
  isOpen,
  isAdmin = false,
  onApply,
  onEdit,
  onDelete,
  onToggleStatus,
}: JobCardProps) {
  return (
    <Card className="hover-elevate active-elevate-2 h-full flex flex-col">
      <CardContent className="p-4 sm:p-6 flex-1 flex flex-col">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
          <div className="flex-1">
            <h3 className="text-base sm:text-lg md:text-xl font-serif font-semibold text-foreground mb-2" data-testid={`text-job-title-${id}`}>
              {title}
            </h3>
            <div className="flex flex-wrap gap-2 mb-2 sm:mb-3">
              <Badge variant={isOpen ? 'default' : 'secondary'} className="text-xs" data-testid={`badge-status-${id}`}>
                {isOpen ? 'Open' : 'Closed'}
              </Badge>
              <Badge variant="outline" className="text-xs" data-testid={`badge-department-${id}`}>
                {department}
              </Badge>
              <Badge variant="outline" className="text-xs" data-testid={`badge-jobtype-${id}`}>
                {jobType}
              </Badge>
            </div>
          </div>
          {salary && (
            <div className="text-left sm:text-right">
              <p className="text-base sm:text-lg font-semibold text-primary" data-testid={`text-salary-${id}`}>
                {salary}
              </p>
            </div>
          )}
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-3 flex-1" data-testid={`text-job-description-${id}`}>
          {description}
        </p>
        
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span data-testid={`text-location-${id}`}>{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Briefcase className="h-3 w-3" />
            <span data-testid={`text-type-${id}`}>{jobType}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span data-testid={`text-posted-${id}`}>Posted {format(postedDate, 'MMM d, yyyy')}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0 flex flex-wrap gap-2">
        {!isAdmin && isOpen && (
          <Button onClick={onApply} className="w-full sm:flex-1" data-testid={`button-apply-${id}`}>
            Apply Now
          </Button>
        )}
        
        {isAdmin && (
          <>
            <Button variant="outline" size="sm" onClick={onEdit} data-testid={`button-edit-${id}`} className="flex-1 sm:flex-none">
              <Edit className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
            <Button variant="outline" size="sm" onClick={onToggleStatus} data-testid={`button-toggle-${id}`} className="flex-1 sm:flex-none">
              {isOpen ? <ToggleRight className="h-4 w-4 sm:mr-2" /> : <ToggleLeft className="h-4 w-4 sm:mr-2" />}
              <span className="hidden sm:inline">{isOpen ? 'Close' : 'Open'}</span>
            </Button>
            <Button variant="destructive" size="sm" onClick={onDelete} data-testid={`button-delete-${id}`} className="w-full sm:w-auto">
              <Trash2 className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Delete</span>
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}
