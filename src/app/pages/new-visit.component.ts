
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-new-visit',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="page">

      <div class="page-heading">
        <span class="eyebrow">PANEL OPERACYJNY / ZLECENIA</span>

        <h1>Dodaj nową wizytę lub zlecenie.</h1>

        <p>
          Uzupełnij dane klienta, pojazdu, usługę, termin,
          mechanika oraz status. Wszystkie informacje
          są zapisywane lokalnie.
        </p>
      </div>

      <div class="layout">

        <form class="form-area" (ngSubmit)="save()">

          <section class="form-section">
            <h2>01 / Klient i pojazd</h2>

            <div class="form-grid">

              <div>
                <label>Klient *</label>
                <input
                  name="client"
                  [(ngModel)]="visit.client"
                  placeholder="Jan Kowalski"
                  required
                >
              </div>

              <div>
                <label>Numer telefonu *</label>
                <input
                  name="phone"
                  [(ngModel)]="visit.phone"
                  placeholder="+48 502 642 320"
                  required
                >
              </div>

              <div>
                <label>Marka *</label>
                <select name="brand" [(ngModel)]="visit.brand" required>
                  <option value="">Wybierz markę</option>
                  <option>Volkswagen</option>
                  <option>Audi</option>
                  <option>BMW</option>
                  <option>Skoda</option>
                  <option>Toyota</option>
                  <option>Mercedes-Benz</option>
                  <option>Ford</option>
                  <option>Renault</option>
                  <option>Opel</option>
                  <option>Inna</option>
                </select>
              </div>

              <div>
                <label>Model *</label>
                <input
                  name="model"
                  [(ngModel)]="visit.model"
                  placeholder="Golf VII"
                  required
                >
              </div>

              <div>
                <label>Rok produkcji</label>
                <input
                  name="year"
                  type="number"
                  [(ngModel)]="visit.year"
                  placeholder="2018"
                >
              </div>

              <div>
                <label>Numer rejestracyjny</label>
                <input
                  name="registration"
                  [(ngModel)]="visit.registration"
                  placeholder="WE 12345"
                >
              </div>

            </div>
          </section>

          <section class="form-section">
            <h2>02 / Usługa i termin</h2>

            <div class="form-grid">

              <div>
                <label>Usługa *</label>
                <select name="service" [(ngModel)]="visit.service" required>
                  <option value="">Wybierz usługę</option>
                  <option>Diagnostyka komputerowa</option>
                  <option>Wymiana oleju</option>
                  <option>Serwis hamulców</option>
                  <option>Wymiana rozrządu</option>
                  <option>Przegląd okresowy</option>
                  <option>Naprawa zawieszenia</option>
                  <option>Inna usługa</option>
                </select>
              </div>

              <div>
                <label>Przewidywany koszt (zł)</label>
                <input
                  name="price"
                  type="number"
                  min="0"
                  [(ngModel)]="visit.price"
                  placeholder="450"
                >
              </div>

              <div>
                <label>Data *</label>
                <input
                  name="date"
                  type="date"
                  [(ngModel)]="visit.date"
                  required
                >
              </div>

              <div>
                <label>Godzina *</label>
                <input
                  name="time"
                  type="time"
                  [(ngModel)]="visit.time"
                  required
                >
              </div>

            </div>
          </section>

          <section class="form-section">
            <h2>03 / Przypisanie i status</h2>

            <div class="form-grid">

              <div>
                <label>Mechanik</label>
                <select name="mechanic" [(ngModel)]="visit.mechanic">
                  <option value="">Wybierz mechanika</option>
                  <option>M. Wiśniewski</option>
                  <option>P. Kowalczyk</option>
                  <option>T. Nowicki</option>
                </select>
              </div>

              <div>
                <label>Stanowisko</label>
                <select name="station" [(ngModel)]="visit.station">
                  <option>Stanowisko 1</option>
                  <option>Stanowisko 2</option>
                  <option>Stanowisko 3</option>
                </select>
              </div>

              <div>
                <label>Status</label>
                <select name="status" [(ngModel)]="visit.status">
                  <option>Zaplanowana</option>
                  <option>Przyjęta</option>
                  <option>W trakcie</option>
                  <option>Zakończona</option>
                  <option>Anulowana</option>
                </select>
              </div>

              <div>
                <label>Priorytet</label>
                <select name="priority" [(ngModel)]="visit.priority">
                  <option>Standardowy</option>
                  <option>Wysoki</option>
                  <option>Pilny</option>
                </select>
              </div>

            </div>
          </section>

          <section class="form-section">
            <h2>04 / Notatki i uwagi</h2>

            <textarea
              name="notes"
              [(ngModel)]="visit.notes"
              rows="4"
              placeholder="Wpisz dodatkowe informacje dotyczące wizyty..."
            ></textarea>
          </section>

          <div class="form-actions">
            <a routerLink="/" class="cancel">Anuluj</a>

            <button type="submit" class="submit">
              Zapisz wizytę →
            </button>
          </div>

          @if (errorMessage) {
            <p class="error">{{ errorMessage }}</p>
          }

        </form>

        <aside class="summary">

          <h2>Podsumowanie wizyty</h2>

          <p class="muted">USŁUGA / ZLECENIE</p>

          <h3>{{ visit.service || 'Nie wybrano usługi' }}</h3>

          <p class="muted">DANE KLIENTA</p>

          <div class="summary-row">
            <span>Klient</span>
            <strong>{{ visit.client || '—' }}</strong>
          </div>

          <div class="summary-row">
            <span>Telefon</span>
            <strong>{{ visit.phone || '—' }}</strong>
          </div>

          <div class="summary-row">
            <span>Pojazd</span>
            <strong>{{ visit.brand }} {{ visit.model }}</strong>
          </div>

          <div class="summary-row">
            <span>Rejestracja</span>
            <strong>{{ visit.registration || '—' }}</strong>
          </div>

          <div class="summary-row">
            <span>Termin</span>
            <strong>{{ visit.date || '—' }} {{ visit.time }}</strong>
          </div>

          <div class="summary-row">
            <span>Mechanik</span>
            <strong>{{ visit.mechanic || '—' }}</strong>
          </div>

          <div class="summary-row">
            <span>Status</span>
            <strong>{{ visit.status }}</strong>
          </div>

          <div class="price">
            <span>Przewidywany koszt</span>
            <strong>{{ visit.price || 0 }} zł</strong>
          </div>

          @if (saved) {
            <div class="success">
              ✓ Wizyta została zapisana!
            </div>
          }

          <button
            type="button"
            class="summary-button"
            (click)="save()"
          >
            Zapisz wizytę →
          </button>

          <p class="muted">
            Wersja demonstracyjna. Dane są przechowywane
            w pamięci lokalnej przeglądarki.
          </p>

        </aside>

      </div>
    </section>
  `,
  styles: [`
    .page {
      background: #121415;
      min-height: calc(100vh - 64px);
      padding: 45px 5% 80px;
    }

    .page-heading {
      margin-bottom: 35px;
    }

    .eyebrow {
      color: #ff642f;
      font-size: 9px;
      letter-spacing: 1px;
    }

    h1 {
      font-size: clamp(25px, 3vw, 38px);
      font-weight: 500;
      margin: 15px 0;
    }

    .page-heading p {
      color: #999;
      font-size: 11px;
      line-height: 1.8;
      max-width: 650px;
    }

    .layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 300px;
      gap: 25px;
      align-items: start;
    }

    .form-area {
      min-width: 0;
    }

    .form-section {
      background: #1b1e1f;
      padding: 22px;
      margin-bottom: 15px;
      border: 1px solid #292d2e;
    }

    .form-section h2 {
      font-size: 13px;
      font-weight: 500;
      margin: 0 0 22px;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
    }

    label {
      display: block;
      color: #aaa;
      font-size: 10px;
      margin-bottom: 8px;
    }

    input, select, textarea {
      width: 100%;
      box-sizing: border-box;
      background: #111415;
      border: 1px solid #343839;
      color: white;
      padding: 12px;
      font: inherit;
      font-size: 11px;
      border-radius: 2px;
      outline: none;
    }

    input:focus,
    select:focus,
    textarea:focus {
      border-color: #ff642f;
    }

    textarea {
      resize: vertical;
    }

    select option {
      background: #111415;
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      align-items: center;
    }

    .cancel {
      color: #aaa;
      text-decoration: none;
      font-size: 11px;
      padding: 12px;
    }

    .submit,
    .summary-button {
      border: 0;
      background: #ff642f;
      color: #111;
      padding: 14px 20px;
      font-size: 11px;
      font-weight: bold;
      cursor: pointer;
    }

    .summary {
      background: #1b1e1f;
      padding: 22px;
      border: 1px solid #292d2e;
      position: sticky;
      top: 20px;
    }

    .summary h2 {
      font-size: 16px;
      font-weight: 500;
      margin: 0 0 25px;
    }

    .summary h3 {
      font-size: 13px;
      font-weight: 500;
    }

    .muted {
      color: #888;
      font-size: 9px;
      line-height: 1.7;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 0;
      border-bottom: 1px solid #303334;
      font-size: 10px;
    }

    .summary-row span {
      color: #999;
    }

    .summary-row strong {
      text-align: right;
      font-weight: 500;
    }

    .price {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 25px 0;
      font-size: 10px;
    }

    .price strong {
      font-size: 23px;
      font-weight: 500;
    }

    .summary-button {
      width: 100%;
    }

    .success {
      color: #8ed6a3;
      background: #1b3325;
      padding: 12px;
      font-size: 10px;
      margin-bottom: 15px;
    }

    .error {
      color: #ff8c70;
      font-size: 11px;
      margin-top: 15px;
    }

    @media(max-width: 950px) {
      .layout {
        grid-template-columns: 1fr;
      }

      .summary {
        position: static;
      }
    }

    @media(max-width: 550px) {
      .form-grid {
        grid-template-columns: 1fr;
      }

      .form-section {
        padding: 16px;
      }

      .page {
        padding: 30px 4%;
      }
    }
  `]
})
export class NewVisitComponent {

  saved = false;
  errorMessage = '';

  visit = {
    client: '',
    phone: '',
    brand: '',
    model: '',
    year: '',
    registration: '',
    service: '',
    price: 0,
    date: '',
    time: '',
    mechanic: '',
    station: 'Stanowisko 1',
    status: 'Zaplanowana',
    priority: 'Standardowy',
    notes: ''
  };

  save() {
    this.saved = false;
    this.errorMessage = '';

    if (
      !this.visit.client.trim() ||
      !this.visit.phone.trim() ||
      !this.visit.brand ||
      !this.visit.model.trim() ||
      !this.visit.service ||
      !this.visit.date ||
      !this.visit.time
    ) {
      this.errorMessage = 'Uzupełnij wszystkie wymagane pola.';
      return;
    }

    try {
      const visits = JSON.parse(
        localStorage.getItem('tor-visits') || '[]'
      );

      visits.push({
        ...this.visit,
        id: Date.now()
      });

      localStorage.setItem(
        'tor-visits',
        JSON.stringify(visits)
      );

      this.saved = true;
      this.errorMessage = '';

    } catch {
      this.errorMessage = 'Nie udało się zapisać wizyty w przeglądarce.';
    }
  }
}
