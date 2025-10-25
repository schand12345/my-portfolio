import { Component, OnInit } from '@angular/core';
import { ResumeService } from '../../services/resume.service';
import { Project } from 'src/app/models/resume.model';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit {
  projects : Project[] = [];
  constructor(private resume: ResumeService) {}
  ngOnInit() { this.projects = this.resume.getResume().projects; }
}
