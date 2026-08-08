import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Bug } from '../../models/bug';
import { Project } from '../../models/project';
import { User } from '../../models/user';

import { BugService } from '../../services/bug.service';
import { ProjectService } from '../../services/project.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-bugs',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './bugs.html',
  styleUrl: './bugs.css'
})
export class Bugs implements OnInit {

  bugs: Bug[] = [];
  projects: Project[] = [];
  users: User[] = [];

  editing = false;
  editingBugId = 0;

  title = '';
  description = '';
  priority = 'LOW';
  severity = 'MINOR';
  projectId = 1;

  selectedDeveloper = 0;

  selectedFile: File | null = null;
  uploadBugId = 0;

 constructor(
  private bugService: BugService,
  private projectService: ProjectService,
  private userService: UserService,
  private cdr: ChangeDetectorRef,
  private router: Router
) {}

  ngOnInit(): void {

    this.loadProjects();
    this.loadUsers();
    this.loadBugs();

  }

  loadProjects(): void {

    this.projectService.getProjects().subscribe({

      next: (data: Project[]) => {

        this.projects = data;

        if (this.projects.length > 0) {

          this.projectId = this.projects[0].id;

        }

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }

  loadUsers(): void {

    this.userService.getUsers().subscribe({

      next: (data: User[]) => {

        this.users = data.filter(
          user => user.role === 'DEVELOPER'
        );

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }

  loadBugs(): void {

    this.bugService.getBugs().subscribe({

      next: (data: Bug[]) => {

        this.bugs = data;

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }
    addBug(): void {

    const request = {

      title: this.title,
      description: this.description,
      priority: this.priority,
      severity: this.severity,
      projectId: this.projectId

    };

    this.bugService.createBug(request).subscribe({

      next: () => {

        alert("Bug Added Successfully");

        this.clearForm();

        this.loadBugs();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  editBug(bug: Bug): void {

    this.editing = true;

    this.editingBugId = bug.id;

    this.title = bug.title;
    this.description = bug.description;
    this.priority = bug.priority;
    this.severity = bug.severity;

    const project = this.projects.find(

      p => p.projectName === bug.projectName

    );

    if (project) {

      this.projectId = project.id;

    }

  }

  updateBug(): void {

    const request = {

      title: this.title,
      description: this.description,
      priority: this.priority,
      severity: this.severity,
      projectId: this.projectId

    };

    this.bugService.updateBug(

      this.editingBugId,

      request

    ).subscribe({

      next: () => {

        alert("Bug Updated Successfully");

        this.clearForm();

        this.loadBugs();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  deleteBug(id: number): void {

    if (!confirm("Delete this bug?")) {

      return;

    }

    this.bugService.deleteBug(id).subscribe({

      next: () => {

        alert("Bug Deleted Successfully");

        this.loadBugs();

      },

      error: (err) => {

        console.error(err);

        alert(err.error);

      }

    });

  }
    assignDeveloper(bugId: number): void {

    if (this.selectedDeveloper === 0) {

      alert("Please select a developer.");

      return;

    }

    this.bugService.assignBug(
      bugId,
      this.selectedDeveloper
    ).subscribe({

      next: () => {

        alert("Developer Assigned Successfully");

        this.selectedDeveloper = 0;

        this.loadBugs();

      },

      error: (err: any) => {

        console.error(err);

        alert(err.error);

      }

    });

  }

  updateStatus(
    bugId: number,
    status: string
  ): void {

    this.bugService.updateBugStatus(
      bugId,
      status
    ).subscribe({

      next: () => {

        alert("Status Updated Successfully");

        this.loadBugs();

      },

      error: (err: any) => {

        console.error(err);

        alert(err.error);

      }

    });

  }

  onFileSelected(
    event: any,
    bugId: number
  ): void {

    if (event.target.files.length > 0) {

      this.selectedFile = event.target.files[0];

      this.uploadBugId = bugId;

      console.log("Selected File:", this.selectedFile);

    }

  }

  uploadAttachment(): void {

    if (!this.selectedFile) {

      alert("Please select a file.");

      return;

    }

    this.bugService.uploadFile(
      this.uploadBugId,
      this.selectedFile
    ).subscribe({

      next: (message: string) => {

        alert(message);

        this.selectedFile = null;

        this.loadBugs();

      },

      error: (err: any) => {

        console.error(err);

        alert(err.error);

      }

    });

  }

  clearForm(): void {

    this.title = '';
    this.description = '';
    this.priority = 'LOW';
    this.severity = 'MINOR';

    this.editing = false;
    this.editingBugId = 0;

    if (this.projects.length > 0) {

      this.projectId = this.projects[0].id;

    }

  }
  viewAttachment(fileName: string): void {

  window.open(
    `http://localhost:8080/api/bugs/attachments/${fileName}`,
    '_blank'
  );

}
viewHistory(bugId: number): void {

  this.router.navigate(['/history', bugId]);

}

}

