# 07 — Angular Signals, Performance (`OnPush`), NgRx & Testing

**Tujuan Bab Ini:**
- Menguasai **Angular Signals** (`signal`, `computed`, `effect`) untuk state management modern yang bersih.
- Paham **Change Detection** (`Default` vs `OnPush`) untuk optimasi performa aplikasi besar.
- Mengenal konsep dasar **NgRx** (sering ditanyakan di perusahaan enterprise).
- Bisa menjalankan dan menulis **Unit Test dasar** di Angular.

---

## 1. Angular Signals (State Reaktif Modern)

Jika kamu sudah familiar dengan `ref()` dan `computed()` di Vue 3, kamu akan langsung merasa di rumah dengan Signals:

```typescript
import { Component, signal, computed, effect } from '@angular/core';

@Component({ /* ... */ })
export class SummaryComponent {
  transactions = signal([
    { id: 1, amount: 500000, status: 'APPROVED' },
    { id: 2, amount: 1200000, status: 'PENDING' },
  ]);

  // Otomatis dihitung ulang hanya saat transactions() berubah
  pendingCount = computed(() =>
    this.transactions().filter(t => t.status === 'PENDING').length
  );

  totalAmount = computed(() =>
    this.transactions().reduce((sum, t) => sum + t.amount, 0)
  );

  constructor() {
    // Side effect (misal logging / sync localStorage)
    effect(() => {
      console.log('Total pending berubah:', this.pendingCount());
    });
  }

  addTransaction(amount: number) {
    // Gunakan .update() untuk mengubah array/object secara immutable
    this.transactions.update(list => [
      ...list,
      { id: Date.now(), amount, status: 'PENDING' },
    ]);
  }
}
```

**Konversi antara RxJS dan Signals:**
- `toSignal(this.http.get(...))` → mengubah Observable menjadi Signal (otomatis unsubscribe!).
- `toObservable(this.keyword)` → mengubah Signal menjadi Observable (misal untuk di-pipe dengan `debounceTime` + `switchMap`).

---

## 2. Change Detection: `Default` vs `OnPush`

Secara default, setiap ada klik, timer, atau HTTP response, Angular mengecek ulang seluruh pohon komponen (*Default Change Detection*). Di aplikasi perbankan yang punya ratusan komponen/tabel, ini bisa terasa berat.

**Solusi Enterprise:** Pasang `ChangeDetectionStrategy.OnPush`:
```typescript
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-transaction-row',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `...`,
})
export class TransactionRowComponent {}
```
Dengan `OnPush`, komponen hanya dicek ulang jika:
1. Nilai `input()` / `@Input()` berubah referensinya.
2. Ada event DOM di dalam komponen tersebut (misal `(click)`).
3. Signal yang dibaca di template berubah, atau `async` pipe menerima nilai baru.

---

## 3. Pengenalan Singkat NgRx (Untuk Bekal Interview)

Banyak tim enterprise besar memakai **NgRx** (pola Redux berbasis RxJS). Untuk level awal, cukup pahami alurnya:
1. **Component** men-`dispatch(Action)` (misal `loadTransactions()`).
2. **Effect** menangkap Action yang butuh API call → memanggil `TransactionService` → mengembalikan Action sukses (`loadTransactionsSuccess`) atau gagal.
3. **Reducer** memperbarui **Store** (state global immutable) berdasarkan Action.
4. **Selector** mengambil potongan state dari Store untuk ditampilkan di Component.

---

## 4. Unit Testing Dasar di Angular

Jalankan test bawaan dengan:
```powershell
ng test
```

Contoh unit test sederhana untuk 1 Service (`auth.service.spec.ts`):
```typescript
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be logged out by default', () => {
    expect(service.isLoggedIn()).toBeFalse();
  });

  it('should set token after login', () => {
    service.login('yeheskhiel');
    expect(service.isLoggedIn()).toBeTrue();
    expect(service.getToken()).toContain('yeheskhiel');
  });
});
```

---

## Checklist Selesai Bab 07
- [ ] Bisa menggunakan `signal()`, `computed()`, `.set()`, dan `.update()`.
- [ ] Paham manfaat `ChangeDetectionStrategy.OnPush`.
- [ ] Mengerti alur dasar NgRx (`Action → Effect/Reducer → Store → Selector`).
- [ ] Pernah menjalankan `ng test` dan membuat minimal 1 unit test yang lulus.

⬅️ Sebelumnya: [06 — Reactive Forms](./06-reactive-forms.md) | ➡️ Lanjut ke: [08 — Mini-Project & Persiapan Interview](./08-mini-project-dan-interview.md)
