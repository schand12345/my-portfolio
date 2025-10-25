import { Component, OnInit } from '@angular/core';
import { ResumeService } from '../../services/resume.service';
import { Resume, ServiceProvided } from 'src/app/models/resume.model';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {
  services : ServiceProvided[] = [];
  constructor(private resume: ResumeService) {}
  ngOnInit() { this.services = this.resume.getResume().services; }
}
