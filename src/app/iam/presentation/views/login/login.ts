import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { IamStore } from '../../../application/iam.store';
import { SignInCommand } from '../../../domain/model/sign-in.command';

@Component({
  selector: 'app-login',
  imports: [TranslatePipe, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly router = inject(Router);
  private readonly iamStore = inject(IamStore);
  private readonly translate = inject(TranslateService);

  username = '';
  password = '';
  error = '';
  loading = false;

  language =
    this.translate.getCurrentLang() === 'es-419'
      ? 'ES' : 'EN';

  async redirect(): Promise<void> {
    if (this.loading) return;

    if (!this.username.trim() || !this.password) {
      this.error = 'login.required';
      return;
    }

    this.loading = true;
    this.error = '';

    try {
      await this.iamStore.signIn(new SignInCommand({
        username: this.username.trim(),
        password: this.password
      }));

      this.password = '';

      await this.router.navigateByUrl(
        this.iamStore.role() === 'tutor'
          ? '/tutor/home'
          : '/driver/home'
      );
    } catch {
      this.error = 'login.failed';
    } finally {
      this.loading = false;
    }
  }

  toggleLanguage(): void {
    this.language = this.language === 'ES' ? 'EN' : 'ES';
    this.translate.use(
      this.language === 'ES' ? 'es-419' : 'en'
    );
  }
}