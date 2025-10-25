import { Component, OnInit } from '@angular/core';
import { ResumeService } from '../../services/resume.service';
import { Experience } from '../../models/resume.model'

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent implements OnInit {
  //experiences : Experience = [];
  experiences: Experience[] = [];
  constructor(private resume: ResumeService) {}
  ngOnInit() { this.experiences = this.resume.getResume().experiences; }
}
