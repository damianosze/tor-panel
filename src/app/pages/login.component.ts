
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="login-page">
      <div class="login-card">

        <div class="login-logo">
          <span>T</span>
          <strong>TOR</strong>
        </div>

        <span class="eyebrow">● DOSTĘP / PERSONEL</span>

        <h1>Zaloguj się do systemu.</h1>

        <p class="description">
          Wprowadź swoje dane, aby przejść do panelu
          operacyjnego serwisu.
        </p>

        <form (ngSubmit)="login()">

          <label>Adres e-mail</label>
          <input
            type="email"
            name="email"
            [(ngModel)]="email"
            placeholder="jan.kowalski@email.pl"
            required
          >

          <label>Hasło</label>
          <input
            type="password"
            name="password"
            [(ngModel)]="password"
            placeholder="Wprowadź hasło"
            required
          >

          <div class="remember">
            <label>
              <input
                type="checkbox"
                name="remember"
                [(ngModel)]="remember"
              >
              Zapamiętaj mnie
            </label>
            <span>Panel demonstracyjny</span>
          </div>

          <button type="submit">Zaloguj się →</button>
        </form>

        @if (message) {
          <div class="message">{{ message }}</div>
        }

        <div class="help">
          <strong>Potrzebujesz dostępu?</strong>
          <p>Skontaktuj się z administratorem systemu.</p>
          <a routerLink="/">← Powrót do strony głównej</a>
        </div>

      </div>
    </section>
  `,
  styles: [`
    .login-page {
      min-height: calc(100vh - 64px);
      display: grid;
      place-items: center;
      padding: 40px 20px;
      background: #121415;
    }

    .login-card {
      background: #1b1e1f;
      border: 1px solid #303334;
      padding: 40px;
      width: 100%;
      max-width: 460px;
    }

    .login-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 40px;
      font-size: 20px;
    }

    .login-logo span {
      background: #ff642f;
      color: #111;
      padding: 7px 11px;
      font-weight: bold;
    }

    .eyebrow {
      color: #ff642f;
      font-size: 9px;
      letter-spacing: 1px;
    }

    h1 {
      font-size: 30px;
      font-weight: 500;
      margin: 18px 0 10px;
    }

    .description {
      color: #999;
      font-size: 11px;
      line-height: 1.7;
      margin-bottom: 30px;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    form > label {
      font-size: 10px;
      color: #aaa;
    }

    input:not([type=checkbox]) {
      background: #111415;
      color: white;
      border: 1px solid #363a3b;
      padding: 14px;
      outline: none;
      font-size: 12px;
      width: 100%;
      box-sizing: border-box;
    }

    input:focus {
      border-color: #ff642f;
    }

    .remember {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10px;
      color: #aaa;
      gap: 10px;
      margin: 8px 0;
    }

    .remember label {
      display: flex;
      gap: 7px;
      align-items: center;
    }

    button {
      background: #ff642f;
      border: 0;
      padding: 15px;
      font-weight: bold;
      cursor: pointer;
      color: #111;
      margin-top: 8px;
    }

    button:hover {
      background: #ff835a;
    }

    .message {
      background: #292d2e;
      border-left: 3px solid #ff642f;
      padding: 12px;
      font-size: 11px;
      margin-top: 15px;
    }

    .help {
      border-top: 1px solid #353839;
      padding-top: 25px;
      margin-top: 30px;
      font-size: 11px;
    }

    .help p {
      color: #999;
    }

    .help a {
      display: block;
      margin-top: 20px;
      color: #ff642f;
      text-decoration: none;
    }

    @media(max-width: 480px) {
      .login-card {
        padding: 25px;
      }

      h1 {
        font-size: 25px;
      }
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  remember = false;
  message = '';

  login() {
    if (
      this.email === 'admin@tor.pl' &&
      this.password === '123456'
    ) {
      this.message = 'Dane demonstracyjne poprawne. Logowanie nie jest jeszcze połączone z backendem.';
    } else {
      this.message = 'Nieprawidłowy login lub hasło. Użyj danych demonstracyjnych.';
    }
  }
}
