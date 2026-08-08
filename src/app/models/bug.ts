export interface Bug {

  id: number;
  title: string;
  description: string;

  priority: string;
  severity: string;
  status: string;

  projectName: string;

  reportedBy: string | null;
  assignedTo: string | null;

  attachment: string | null;

}