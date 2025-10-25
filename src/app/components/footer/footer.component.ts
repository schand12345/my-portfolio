import { Component } from '@angular/core';
import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
// export class FooterComponent {
//   name = '';
//   constructor(private resume: ResumeService) {
//     this.name = this.resume.getResume().name;
//   }
// }



export class FooterComponent {
  name = '';
  year = new Date().getFullYear();
  constructor(private resume: ResumeService) {
    this.name = this.resume.getResume().name;
  }
}
