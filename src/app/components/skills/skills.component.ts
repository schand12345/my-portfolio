import { Component, OnInit } from '@angular/core';
import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent implements OnInit {
  skills: string[] = [];
  constructor(private resume: ResumeService) {}
  ngOnInit() { this.skills = this.resume.getResume().skills; }
}
