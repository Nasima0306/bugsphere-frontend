import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { BugHistoryService } from '../../services/bug-history.service';
import { BugHistory } from '../../models/bug-history';

@Component({
  selector: 'app-bug-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bug-history.html',
  styleUrl: './bug-history.css'
})
export class BugHistoryComponent implements OnInit {

  history: BugHistory[] = [];

  bugId = 0;

  constructor(
    private bugHistoryService: BugHistoryService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    console.log("ngOnInit Called");

    this.bugId = Number(this.route.snapshot.paramMap.get('id'));

    console.log("Bug ID:", this.bugId);

    this.loadHistory();

  }

  loadHistory(): void {

    this.bugHistoryService.getHistory(this.bugId).subscribe({

      next: (data: BugHistory[]) => {

        console.log("History Response:", data);

        this.history = data;

        console.log("History Length:", this.history.length);

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error(err);

      }

    });

  }

}