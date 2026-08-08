import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Project } from '../../models/project';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects implements OnInit {

  projects: Project[] = [];

  projectName = '';
  description = '';

  editing = false;
  editingProjectId = 0;

  constructor(
    private projectService: ProjectService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {

    this.projectService.getProjects().subscribe({

      next: (data: Project[]) => {

        this.projects = data;

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }

  addProject(): void {

    const project = {

      projectName: this.projectName,
      description: this.description

    };

    this.projectService.createProject(project).subscribe({

      next: () => {

        alert("Project Added Successfully");

        this.clearForm();

        this.loadProjects();

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }

  editProject(project: Project): void {

    this.editing = true;

    this.editingProjectId = project.id;

    this.projectName = project.projectName;

    this.description = project.description;

  }

  updateProject(): void {

    const project = {

      projectName: this.projectName,
      description: this.description

    };

    this.projectService.updateProject(
      this.editingProjectId,
      project
    ).subscribe({

      next: () => {

        alert("Project Updated Successfully");

        this.clearForm();

        this.loadProjects();

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }

  deleteProject(id: number): void {

    if (!confirm("Delete this project?")) {

      return;

    }

    this.projectService.deleteProject(id).subscribe({

      next: (message: string) => {

  alert(message);

  this.loadProjects();

},

      error: (err: any) => {

        console.error(err);

        alert(err.error);

      }

    });

  }

  clearForm(): void {

    this.projectName = '';

    this.description = '';

    this.editing = false;

    this.editingProjectId = 0;

  }

}