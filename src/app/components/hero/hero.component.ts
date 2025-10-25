import { Component, OnInit } from '@angular/core';
import { ResumeService } from '../../services/resume.service';
import { Resume } from '../../models/resume.model';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {
  resume!: Resume;
  constructor(private resumeService: ResumeService) {}
  ngOnInit() {
    this.resume = this.resumeService.getResume();
  }
}
