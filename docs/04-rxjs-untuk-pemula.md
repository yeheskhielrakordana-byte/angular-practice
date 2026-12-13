# 04 — RxJS untuk Pemula (Kunci Utama Angular)

**Tujuan Bab Ini:**
- Memahami apa itu **Observable** dan bedanya dengan **Promise**.
- Mengenal `Subject` vs `BehaviorSubject`.
- Menguasai operator RxJS yang paling sering dipakai di production & interview (`map`, `filter`, `debounceTime`, `switchMap`, `exhaustMap`, `catchError`, `forkJoin`).
- Tahu cara mencegah **memory leak**.

---

## 1. Observable vs Promise (Paling Sering Ditanya!)

Bayangkan **Promise** seperti pesan kopi 1 gelas: begitu pesan, langsung dibuat (*eager*) dan selesai setelah 1 gelas datang.
Bayangkan **Observable** seperti langganan YouTube (*stream*): tidak jalan sebelum ada yang `.subscribe()` (*lazy*), bisa mengirim banyak data seiring waktu, datanya bisa dimodifikasi lewat `pipe()`, dan bisa dihentikan kapan saja (`unsubscribe()`).

| Aspek | Promise | Observable (RxJS) |
| :--- | :--- | :--- |
| Eksekusi | Langsung jalan (*Eager*) | Jalan saat `.subscribe()` (*Lazy*) |
| Jumlah nilai | 1 nilai saja | 0, 1, atau banyak nilai seiring waktu |
| Pembatalan | Tidak bisa dibatalkan langsung | Bisa dibatalkan (`unsubscribe`) |
| Operator | `.then()`, `.catch()` | Kaya operator: `map`, `debounceTime`, `switchMap`, `retry`, dll. |

---

## 2. `Subject` vs `BehaviorSubject`

Keduanya adalah Observable khusus yang bisa kita kirimkan nilai baru secara manual lewat `.next(value)`.
- **`Subject`:** Tidak punya nilai awal. Subscriber baru hanya menerima data setelah dia subscribe.
- **`BehaviorSubject`:** **Wajib punya nilai awal** dan selalu menyimpan nilai terakhir. Sangat sering dipakai untuk menyimpan state user/auth di Service.

```typescript
import { BehaviorSubject } from 'rxjs';

const user$ = new BehaviorSubject<string | null>(null);
user$.next('Yeheskhiel');          // Update nilai
console.log(user$.getValue());     // 'Yeheskhiel'
```
*(Konvensi di Angular: variabel Observable biasanya diakhiri tanda `$`, misalnya `transactions$`.)*

---

## 3. Operator RxJS yang Wajib Hafal

### A. Operator Harian
- `map`: Mengubah bentuk data.
- `filter`: Menyaring data sesuai kondisi.
- `tap`: Melakukan efek samping (misal `console.log` atau set loading) tanpa mengubah datanya.
- `debounceTime(300)`: Menunggu user berhenti mengetik selama 300ms sebelum lanjut.
- `distinctUntilChanged()`: Hanya lanjut jika nilainya benar-benar berubah dari sebelumnya.
- `catchError`: Menangkap error agar stream tidak mati total.
- `forkJoin({ a: reqA$, b: reqB$ })`: Menjalankan beberapa API paralel dan menunggu semua selesai (seperti `Promise.all`).

### B. 4 Mapping Operator (WAJIB HAFAL UNTUK INTERVIEW!)

| Operator | Cara Kerja | Kasus Nyata |
| :--- | :--- | :--- |
| **`switchMap`** | **Membatalkan** request lama jika ada event baru masuk | **Live Search / Autocomplete** |
| **`mergeMap`** | Menjalankan semua request secara **paralel** tanpa peduli urutan | Delete beberapa item sekaligus |
| **`concatMap`** | Menjalankan request secara **berurutan (antre)** satu per satu | Langkah berurutan yang tidak boleh saling mendahului |
| **`exhaustMap`** | **Mengabaikan** event baru selama request lama belum selesai | **Tombol Login / Submit Transfer** (anti double-submit!) |

---

## 4. Cara Mencegah Memory Leak

Jika kamu melakukan `.subscribe()` di komponen terhadap stream yang terus berjalan (seperti `interval`, `valueChanges`, `BehaviorSubject`), kamu **harus** membersihkan subscription saat komponen ditutup.

### Cara 1 (Paling Aman & Direkomendasikan): Pakai `async` Pipe di HTML
Angular otomatis `subscribe` dan otomatis `unsubscribe` saat komponen hancur:
```html
@if (transactions$ | async; as list) {
  @for (tx of list; track tx.id) {
    <p>{{ tx.title }}</p>
  }
}
```

### Cara 2 (Modern di TypeScript): `takeUntilDestroyed()`
```typescript
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

export class TimerComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(tick => console.log(tick));
  }
}
```

---

## 5. Latihan 04: Simulasi Live Search

1. Buat `search$ = new Subject<string>()`.
2. Hubungkan `<input (input)="search$.next($any($event.target).value)" />`.
3. Di `ngOnInit`, pipe `search$` dengan `debounceTime(400)`, `distinctUntilChanged()`, dan `tap(val => console.log('Hit API dengan keyword:', val))` + `takeUntilDestroyed(this.destroyRef)`.
4. Ketik cepat di input dan lihat di Console bahwa "Hit API" hanya terpanggil setelah kamu berhenti mengetik 400ms.

---

## Checklist Selesai Bab 04
- [ ] Bisa menjelaskan perbedaan Observable vs Promise.
- [ ] Hafal perbedaan `switchMap`, `mergeMap`, `concatMap`, dan `exhaustMap`.
- [ ] Paham cara mencegah memory leak dengan `async` pipe dan `takeUntilDestroyed()`.

⬅️ Sebelumnya: [03 — Service, DI & Routing](./03-service-di-dan-routing.md) | ➡️ Lanjut ke: [05 — HTTP Client & Interceptors](./05-http-dan-interceptor.md)
