import { Component, OnInit } from '@angular/core';
import { ResumeService } from '../../services/resume.service';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  resume: any;
  form = { name: '', email: '', subject: '', message: '' };
  loading = false;

  constructor(private resumeService: ResumeService) {}

  ngOnInit() {
    this.resume = this.resumeService.getResume();
  }

  submit() {
    if (!this.form.name || !this.form.email || !this.form.message) {
      alert('Please fill in all required fields.');
      return;
    }

    this.loading = true;

    const templateParams = {
      from_name: this.form.name,
      from_email: this.form.email,
      subject: this.form.subject,
      message: this.form.message,
      to_email: 'chand.soumyajit@gmail.com' // <-- Your email
    };

    emailjs
      .send('service_kuu09c5', 'template_tvcl48n', templateParams, '7lnst4oLFf0xEbQ6B')
      .then(
        (response: EmailJSResponseStatus) => {
          
          this.form = { name: '', email: '', subject: '', message: '' };
          this.loading = false;
        },
        (error) => {
          console.error('FAILED...', error);
         
          this.loading = false;
        }
      );
  }
}
