
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-content">
        <span class="eyebrow">● PANEL OPERACYJNY · TOR</span>

        <h1>
          Wszystkie wizyty<br>
          na jednym<br>
          ekranie. <span>TOR</span>
        </h1>

        <p>
          Widok dla personelu: bieżące wizyty, statusy napraw,
          przypisanych mechaników i najważniejsze zadania
          do wykonania.
        </p>

        <div class="hero-buttons">
          <a routerLink="/nowa-wizyta" class="btn-orange">
            Nowe zlecenie ↗
          </a>
          <a href="#wizyty" class="btn-outline">
            Przeglądaj ↓
          </a>
        </div>

        <small>● System zarządzania warsztatem samochodowym</small>
      </div>
    </section>

    <section class="stats">
      <div>
        <strong>{{ savedVisits.length + 6 }}</strong>
        <span>Wizyt zaplanowanych</span>
      </div>
      <div>
        <strong>8</strong>
        <span>Zleceń w realizacji</span>
      </div>
      <div>
        <strong>3</strong>
        <span>Naprawy na dziś</span>
      </div>
      <div>
        <strong>2</strong>
        <span>Pojazdy do odbioru</span>
      </div>
    </section>

    <section class="section-dark" id="wizyty">
      <div class="section-heading">
        <div>
          <span class="eyebrow">● 01 / DZISIEJSZE ZADANIA</span>
          <h2>Widok operacyjny<br>na dzisiaj.</h2>
        </div>

        <div class="heading-right">
          <p>
            Zobacz, co dzieje się aktualnie w warsztacie.
            Kontroluj postęp napraw i zaplanowane wizyty.
          </p>
          <a routerLink="/nowa-wizyta">+ Dodaj wizytę</a>
        </div>
      </div>

      <div class="visit-grid">
        @for (visit of demoVisits; track visit.id) {
          <article class="visit-card">
            <div class="visit-top">
              <span class="car-icon">▰</span>
              <strong>{{ visit.car }}</strong>
              <span class="status">{{ visit.status }}</span>
            </div>

            <p class="muted">{{ visit.owner }}</p>
            <p>{{ visit.service }}</p>

            <div class="visit-bottom">
              <strong>{{ visit.time }}</strong>
              <span>{{ visit.mechanic }}</span>
            </div>
          </article>
        }

        @for (visit of savedVisits; track visit.id) {
          <article class="visit-card new-card">
            <div class="visit-top">
              <span class="car-icon">▰</span>
              <strong>{{ visit.brand }} {{ visit.car }}</strong>
              <span class="status">NOWA</span>
            </div>

            <p class="muted">{{ visit.client }}</p>
            <p>{{ visit.service }}</p>

            <div class="visit-bottom">
              <strong>{{ visit.date }}</strong>
              <span>{{ visit.time }}</span>
            </div>
          </article>
        }
      </div>

      @if (savedVisits.length === 0) {
        <p class="empty-message">
          Dodaj nową wizytę, aby pojawiła się tutaj.
        </p>
      }
    </section>

    <section class="tasks" id="zadania">
      <span class="eyebrow">● 02 / ZADANIA MECHANIKÓW</span>

      <div class="task-grid">
        <div>
          <span class="task-icon">▤</span>
          <h3>Najważniejsze zadania.</h3>
          <p>
            Lista zadań do realizacji, które wymagają
            pilnej decyzji i odpowiedzi.
          </p>
        </div>

        <div>
          <span class="task-icon">♧</span>
          <h3>Przypisani mechanicy.</h3>
          <p>
            Informacje o aktualnych obciążeniach
            i dostępności pracowników.
          </p>
        </div>

        <div>
          <span class="task-icon">◯</span>
          <h3>Kontakt operacyjny.</h3>
          <p>
            Telefon i kontakt do zespołu warsztatowego
            oraz kierownika.
          </p>
        </div>
      </div>
    </section>

    <section class="section-dark status-section" id="statusy">
      <span class="eyebrow">● 03 / PRZEBIEG NAPRAWY</span>

      <h2>Statusy napraw i kolejność realizacji.</h2>

      <div class="status-grid">
        @for (step of steps; track step.number) {
          <div>
            <span>{{ step.number }} / ETAP</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </div>
        }
      </div>
    </section>

    <footer class="footer">
      <strong>TOR</strong>
      <span>© 2026 TOR System. Wszystkie prawa zastrzeżone.</span>
      <span>Polityka prywatności</span>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
    }

    .hero {
      min-height: 440px;
      background:
        linear-gradient(90deg,
          #111516 0%,
          rgba(17,21,22,.95) 35%,
          rgba(17,21,22,.25) 100%),
        url('/auto-hero.jpg') center 55% / cover no-repeat,
        #202729;
      display: flex;
      align-items: center;
      padding: 55px 5%;
    }

    .hero-content {
      max-width: 540px;
    }

    .eyebrow {
      color: #ff642f;
      font-size: 9px;
      letter-spacing: 1.5px;
      font-weight: 700;
    }

    h1 {
      font-size: clamp(38px, 5vw, 65px);
      line-height: .98;
      font-weight: 500;
      letter-spacing: -2px;
      margin: 20px 0;
    }

    h1 span {
      color: #ff642f;
    }

    .hero p {
      max-width: 430px;
      color: #aaa;
      line-height: 1.8;
      font-size: 12px;
    }

    .hero-buttons {
      display: flex;
      gap: 12px;
      margin-top: 25px;
    }

    .btn-orange,
    .btn-outline {
      display: inline-block;
      padding: 14px 18px;
      text-decoration: none;
      font-size: 11px;
    }

    .btn-orange {
      background: #ff642f;
      color: #111;
      font-weight: bold;
    }

    .btn-outline {
      border: 1px solid #555;
      color: white;
    }

    .hero-content small {
      display: block;
      color: #aaa;
      margin-top: 25px;
      font-size: 9px;
    }

    .stats {
      background: #202223;
      padding: 25px 5%;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .stats div {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .stats strong {
      font-size: 24px;
      font-weight: 500;
    }

    .stats span {
      color: #999;
      font-size: 10px;
    }

    .section-dark {
      background: #121415;
      padding: 65px 5%;
    }

    .section-heading {
      display: flex;
      justify-content: space-between;
      align-items: end;
      margin-bottom: 30px;
      gap: 20px;
    }

    h2 {
      font-size: 27px;
      font-weight: 500;
      margin: 15px 0;
    }

    .heading-right {
      max-width: 320px;
    }

    .heading-right p {
      color: #999;
      font-size: 11px;
      line-height: 1.8;
    }

    .heading-right a {
      display: inline-block;
      color: #ff642f;
      font-size: 11px;
      text-decoration: none;
      margin-top: 10px;
    }

    .visit-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }

    .visit-card {
      background: #202324;
      padding: 18px;
      min-width: 0;
      border: 1px solid transparent;
    }

    .new-card {
      border-color: #ff642f;
    }

    .visit-top {
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .visit-top strong {
      font-size: 12px;
    }

    .car-icon {
      background: #302b27;
      color: #ff642f;
      padding: 7px;
    }

    .status {
      color: #ff642f;
      border: 1px solid #75432e;
      font-size: 8px;
      padding: 4px 6px;
      margin-left: auto;
    }

    .visit-card p {
      color: #aaa;
      font-size: 10px;
      line-height: 1.6;
    }

    .visit-card .muted {
      color: #777;
    }

    .visit-bottom {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      border-top: 1px solid #363839;
      padding-top: 12px;
      font-size: 9px;
      color: #aaa;
    }

    .visit-bottom strong {
      color: white;
    }

    .empty-message {
      color: #888;
      font-size: 11px;
      margin-top: 20px;
    }

    .tasks {
      background: #e9e6df;
      color: #171717;
      padding: 50px 5%;
    }

    .task-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 35px;
      margin-top: 30px;
    }

    .task-icon {
      font-size: 23px;
      color: #444;
    }

    .task-grid h3 {
      font-size: 14px;
      font-weight: 500;
    }

    .task-grid p {
      font-size: 10px;
      line-height: 1.8;
      color: #777;
    }

    .status-section h2 {
      margin: 20px 0 35px;
    }

    .status-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 25px;
    }

    .status-grid div {
      border-top: 1px solid #333;
      padding-top: 15px;
    }

    .status-grid span {
      color: #ff642f;
      font-size: 9px;
    }

    .status-grid h3 {
      font-size: 12px;
    }

    .status-grid p {
      color: #999;
      font-size: 10px;
      line-height: 1.7;
    }

    .footer {
      padding: 30px 5%;
      background: #0d0f10;
      display: flex;
      justify-content: space-between;
      gap: 15px;
      color: #777;
      font-size: 10px;
    }

    .footer strong {
      color: #ff642f;
      font-size: 17px;
    }

    @media(max-width: 750px) {
      .visit-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .status-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .section-heading {
        align-items: start;
        flex-direction: column;
      }
    }

    @media(max-width: 500px) {
      .hero {
        min-height: 420px;
      }

      .stats {
        grid-template-columns: repeat(2, 1fr);
      }

      .visit-grid,
      .task-grid,
      .status-grid {
        grid-template-columns: 1fr;
      }

      .footer {
        flex-direction: column;
      }
    }
  `]
})
export class HomeComponent {

  demoVisits = [
    {
      id: 1,
      car: 'Volkswagen Golf VII',
      owner: 'Jan Kowalski · 2018',
      service: 'Diagnostyka komputerowa',
      status: 'W TOKU',
      time: '09:00–10:00',
      mechanic: 'M. Wiśniewski'
    },
    {
      id: 2,
      car: 'Audi A4 B9',
      owner: 'Adam Nowak · 2020',
      service: 'Wymiana oleju i filtrów',
      status: 'PRZYJĘTE',
      time: '10:00–11:00',
      mechanic: 'P. Kowalczyk'
    },
    {
      id: 3,
      car: 'BMW serii 3',
      owner: 'Marek Zieliński · 2019',
      service: 'Serwis układu hamulcowego',
      status: 'W TOKU',
      time: '12:00–13:00',
      mechanic: 'T. Nowicki'
    },
    {
      id: 4,
      car: 'Skoda Octavia',
      owner: 'Piotr Mazur · 2017',
      service: 'Wymiana rozrządu',
      status: 'PLANOWANE',
      time: '14:00–15:00',
      mechanic: 'M. Wiśniewski'
    },
    {
      id: 5,
      car: 'Toyota Corolla',
      owner: 'Tomasz Wójcik · 2021',
      service: 'Przegląd okresowy',
      status: 'PLANOWANE',
      time: '15:00–16:00',
      mechanic: 'P. Kowalczyk'
    },
    {
      id: 6,
      car: 'Renault Megane',
      owner: 'Kamil Król · 2016',
      service: 'Naprawa zawieszenia',
      status: 'W TOKU',
      time: '16:00–17:00',
      mechanic: 'T. Nowicki'
    }
  ];

  savedVisits: any[] = this.loadVisits();

  steps = [
    {
      number: '01',
      title: 'Przyjęcie i rejestracja',
      description: 'Utworzenie zlecenia oraz przyjęcie pojazdu klienta.'
    },
    {
      number: '02',
      title: 'Diagnostyka i kosztorys',
      description: 'Diagnoza problemu i przygotowanie kosztów naprawy.'
    },
    {
      number: '03',
      title: 'Realizacja naprawy',
      description: 'Wykonanie prac przez przypisanego mechanika.'
    },
    {
      number: '04',
      title: 'Odbiór i rozliczenie',
      description: 'Zakończenie prac i przekazanie pojazdu klientowi.'
    }
  ];

  loadVisits(): any[] {
    try {
      return JSON.parse(localStorage.getItem('tor-visits') || '[]');
    } catch {
      return [];
    }
  }
}
