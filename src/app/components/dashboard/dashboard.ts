import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Project } from '../../models/project';
import { Bug } from '../../models/bug';
import { ProjectService } from '../../services/project.service';
import { BugService } from '../../services/bug.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  projects: Project[] = [];
  bugs: Bug[] = [];

  constructor(
    private projectService: ProjectService,
    private bugService: BugService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    console.log("Dashboard Loaded");

    this.loadProjects();
    this.loadBugs();

  }

  loadProjects(): void {

    this.projectService.getProjects().subscribe({

      next: (data: Project[]) => {

        console.log("Received from API:", data);

        this.projects = data;

        this.cdr.detectChanges();


      },

      error: (err: any) => {

        console.error("Projects API Error:", err);

      }

    });

  }

  loadBugs(): void {

    this.bugService.getBugs().subscribe({

      next: (data: Bug[]) => {

        console.log("Received bugs:", data);

        this.bugs = data;

        this.cdr.detectChanges();


      },

      error: (err: any) => {

        console.error("Bugs API Error:", err);

      }

    });

  }

  getResolvedBugCount(): number {

    return this.bugs.filter(
      bug => bug.status === 'RESOLVED'
    ).length;

  }

}