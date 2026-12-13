# 02 — Komponen, Komunikasi Parent-Child & Lifecycle Hooks

**Tujuan Bab Ini:**
- Memecah UI menjadi komponen-komponen kecil dengan Angular CLI (`ng g c`).
- Paham konsep **Standalone Component** vs **NgModule**.
- Menguasai komunikasi data **Parent → Child (`input`)** dan **Child → Parent (`output`)**.
- Mengenal **Lifecycle Hooks** utama komponen Angular.

---

## 1. Membuat Komponen Baru via CLI

Jangan buat file komponen manual. Biasakan pakai Angular CLI:
```powershell
ng g c features/transactions/transaction-card
```
CLI akan otomatis membuat folder + file `.ts`, `.html`, `.scss`, dan `.spec.ts`.

---

## 2. Standalone Component vs NgModule

- **Standalone Component (Angular 17+ / Modern):** Komponen berdiri sendiri (`standalone: true`). Apa pun yang dipakai di HTML-nya (komponen lain, pipe, `FormsModule`) langsung dimasukkan ke array `imports: [...]` pada komponen itu sendiri.
- **NgModule (Angular Lama — masih banyak di perbankan):** Komponen harus didaftarkan dulu di `declarations: [...]` milik sebuah file `*.module.ts` agar bisa dipakai.

Saat belajar sekarang, gunakan **Standalone Component**, tapi cukup tahu bahwa `NgModule` adalah cara lama mengelompokkan komponen.

---

## 3. Komunikasi Parent ↔ Child

### A. Parent → Child (`input()` / `@Input()`)
Digunakan untuk mengirim data dari komponen induk ke komponen anak (sama seperti `props` di Vue/React).

### B. Child → Parent (`output()` / `@Output()`)
Digunakan komponen anak untuk memberitahu induk bahwa ada aksi (misalnya tombol **Approve** diklik).

**Contoh Child Component (`transaction-card.component.ts`):**
```typescript
import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

export interface Transaction {
  id: number;
  title: string;
  amount: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

@Component({
  selector: 'app-transaction-card',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div style="border: 1px solid #ccc; padding: 12px; margin-bottom: 8px;">
      <h4>{{ transaction().title }}</h4>
      <p>{{ transaction().amount | currency:'IDR':'symbol':'1.0-0' }}</p>
      <p>Status: <strong>{{ transaction().status }}</strong></p>

      @if (transaction().status === 'PENDING') {
        <button (click)="approve.emit(transaction().id)">Approve</button>
      }
    </div>
  `,
})
export class TransactionCardComponent {
  transaction = input.required<Transaction>();
  approve = output<number>();
}
```

**Cara memanggilnya di Parent (`app.component.html`):**
*(Pastikan `TransactionCardComponent` sudah dimasukkan ke `imports: [...]` di `app.component.ts`)*
```html
@for (tx of transactions; track tx.id) {
  <app-transaction-card
    [transaction]="tx"
    (approve)="onApprove($event)"
  />
}
```

---

## 4. Lifecycle Hooks Utama

Setiap komponen punya siklus hidup. Tiga hook yang paling sering dipakai:

| Hook | Kapan Dipanggil? | Contoh Penggunaan |
| :--- | :--- | :--- |
| `ngOnInit()` | Sekali, tepat setelah komponen & input-nya siap | Fetch data awal dari API |
| `ngOnChanges()` | Setiap kali nilai `@Input` berubah | Bereaksi saat props dari parent berubah |
| `ngOnDestroy()` | Tepat sebelum komponen dihapus dari layar | Membersihkan subscription / timer agar tidak memory leak |

```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';

export class DashboardComponent implements OnInit, OnDestroy {
  ngOnInit(): void {
    console.log('Komponen aktif!');
  }

  ngOnDestroy(): void {
    console.log('Komponen dihapus, bersihkan resource.');
  }
}
```

---

## 5. Latihan 02: Pisahkan Card & Aksi Approve

1. Generate `transaction-card` dengan `ng g c features/transactions/transaction-card`.
2. Pindahkan tampilan 1 item transaksi dari Bab 01 ke `TransactionCardComponent`.
3. Tambahkan tombol **Approve** dan **Reject** di child component.
4. Saat tombol diklik, kirim `id` ke parent component agar status transaksi di array parent berubah menjadi `'APPROVED'` atau `'REJECTED'`.

---

## Checklist Selesai Bab 02
- [ ] Bisa generate komponen dengan `ng g c`.
- [ ] Bisa mengirim data dari Parent ke Child dengan `input()`.
- [ ] Bisa mengirim event dari Child ke Parent dengan `output()`.
- [ ] Paham kapan `ngOnInit` dan `ngOnDestroy` dijalankan.

⬅️ Sebelumnya: [01 — Template & Binding](./01-template-dan-binding.md) | ➡️ Lanjut ke: [03 — Service, DI & Routing](./03-service-di-dan-routing.md)
