# 08 — Mini-Project Portofolio & Cheat Sheet Interview Angular

**Tujuan Bab Ini:**
- Menggabungkan semua ilmu dari Bab 00–07 menjadi 1 project nyata siap pajang di GitHub & CV.
- Mempersiapkan jawaban tajam untuk pertanyaan technical interview Frontend Angular di perusahaan perbankan/enterprise.

---

## 1. Blueprint Mini-Project: Enterprise Transaction & Approval Portal

Bangun 1 aplikasi Angular utuh dengan arsitektur `core / shared / features` yang mencakup seluruh fitur enterprise berikut:

### Fitur Wajib
- [ ] **Login & Auth Flow:** Halaman `/login`, simpan JWT di `AuthService`, proteksi semua halaman dashboard dengan `authGuard`, dan tempelkan header `Authorization` lewat `authInterceptor`.
- [ ] **Dashboard Summary:** Kartu ringkasan total transaksi, jumlah pending, dan total nominal menggunakan **Angular Signals (`computed`)**.
- [ ] **Transaction List + Live Search:** Tabel transaksi dengan pencarian real-time (`debounceTime(300)` + `distinctUntilChanged()` + `switchMap`), filter status, dan custom pipe format Rupiah.
- [ ] **Create Transfer Form:** Menggunakan **Reactive Forms** dengan validasi 10 digit rekening, konfirmasi rekening (cross-field validator), dan minimal nominal.
- [ ] **Approve / Reject Action:** Aksi persetujuan dengan proteksi anti double-click (`exhaustMap` atau loading signal).
- [ ] **Performance & Clean Code:** Lazy loading pada semua route dan `ChangeDetectionStrategy.OnPush` pada komponen list/card.
- [ ] **Minimal 2 Unit Test:** 1 test untuk `AuthService` dan 1 test untuk `TransactionService` / component.

### Bonus Nilai Jual Maksimal (Full-Stack)
Karena kamu sudah punya **Docker di WSL + PostgreSQL + DBeaver + Go**, kamu bisa membuat REST API sederhana dengan **Go (Gin) + PostgreSQL** sebagai backend-nya:
- `POST /api/login` → mengembalikan JWT
- `GET /api/transactions?q=&status=`
- `POST /api/transactions`
- `PATCH /api/transactions/:id/approve`

---

## 2. Cheat Sheet Pertanyaan Interview Frontend Angular

Latih menjawab pertanyaan berikut dengan struktur: **Definisi singkat → Contoh kasus nyata**.

### 1. Apa bedanya `Observable` dan `Promise`?
- **Promise:** *Eager* (langsung jalan saat dibuat), hanya mengembalikan 1 nilai, tidak bisa dibatalkan secara native.
- **Observable:** *Lazy* (jalan saat `.subscribe()`), bisa emit banyak nilai seiring waktu, punya operator RxJS (`debounceTime`, `retry`, `switchMap`), dan bisa dibatalkan (`unsubscribe`).

### 2. Apa perbedaan `switchMap`, `mergeMap`, `concatMap`, dan `exhaustMap`?
- **`switchMap`:** Batalkan request lama jika ada input baru → cocok untuk **live search**.
- **`mergeMap`:** Jalankan paralel semua tanpa peduli urutan → cocok untuk operasi independen seperti bulk delete.
- **`concatMap`:** Jalankan berurutan (antre) → cocok untuk proses bertahap yang harus urut.
- **`exhaustMap`:** Abaikan trigger baru selama request lama belum selesai → cocok untuk **tombol login / submit transaksi** agar tidak terjadi double transfer.

### 3. Bagaimana cara mencegah memory leak di Angular?
- Gunakan `async` pipe di template (Angular otomatis unsubscribe saat komponen destroy).
- Atau gunakan `takeUntilDestroyed()` (Angular 16+) / `Subject` + `takeUntil(this.destroy$)` di `ngOnDestroy()`.

### 4. Jelaskan `ChangeDetectionStrategy.OnPush`!
- Secara default Angular mengecek seluruh komponen setiap ada event async. Dengan `OnPush`, komponen hanya dirender ulang jika `@Input`/Signal berubah, ada event dari template komponen itu sendiri, atau `async` pipe emit data baru. Sangat penting untuk performa tabel/dashboard besar.

### 5. Kenapa memilih Reactive Forms dibanding Template-Driven Forms?
- Reactive Forms mendefinisikan struktur & validasi di TypeScript secara eksplisit, *type-safe*, mendukung dynamic form (`FormArray`), custom/async validator, integrasi mudah dengan RxJS (`valueChanges`), dan mudah di-unit test.

### 6. Apa peran `HttpInterceptor` dan `Route Guard`?
- **`HttpInterceptor`:** Menangani cross-cutting concerns di level HTTP secara terpusat — menyisipkan JWT token, refresh token saat `401`, logging, atau global error toast.
- **`Route Guard` (`CanActivate`):** Mengontrol izin navigasi ke route tertentu (misal cek autentikasi dan role user seperti `MAKER` vs `APPROVER`).

### 7. Kamu datang dari Vue/React—bagaimana adaptasi kamu ke Angular?
- *Cara menjawab yang kuat:* "Karena saya sudah terbiasa dengan TypeScript, SPA architecture, state management, dan REST/JWT di Vue 3/Nuxt & React, transisi ke Angular terasa sangat terstruktur. Konsep Angular Signals sangat dekat dengan Vue reactivity, dan saya sudah mendalami ciri khas utama Angular seperti Dependency Injection, RxJS (`switchMap`/`exhaustMap`), Reactive Forms, Functional Guards, dan HTTP Interceptors melalui project latihan."

---

## 3. Referensi Belajar Tambahan
- **Official Angular Docs & Interactive Tutorial:** https://angular.dev
- **Visualisasi Operator RxJS:** https://rxmarbles.com
- **RxJS Official Docs:** https://rxjs.dev

⬅️ Sebelumnya: [07 — Signals, Performance & Testing](./07-signals-performance-testing.md) | 🏠 [Kembali ke Daftar Isi](./README.md)
