# 01 — Template, Data Binding, Control Flow & Pipes

**Tujuan Bab Ini:**
- Menguasai 4 jenis Data Binding di Angular.
- Bisa menampilkan kondisi (`@if`) dan daftar data (`@for`) — plus mengenal sintaks lamanya (`*ngIf`, `*ngFor`).
- Bisa memformat teks, tanggal, dan uang menggunakan **Pipes**.

---

## 1. Empat Jenis Data Binding

| Jenis | Sintaks | Arah Data | Contoh |
| :--- | :--- | :--- | :--- |
| Interpolation | `{{ expr }}` | TS → HTML | `<h1>{{ title }}</h1>` |
| Property Binding | `[prop]="expr"` | TS → HTML | `[disabled]="isLoading"`, `[src]="avatarUrl"` |
| Event Binding | `(event)="fn()"` | HTML → TS | `(click)="save()"`, `(input)="onSearch($event)"` |
| Two-Way Binding | `[(ngModel)]="prop"` | TS ↔ HTML | `<input [(ngModel)]="keyword" />` |

> **Catatan `[(ngModel)]`:** Untuk memakai `[(ngModel)]`, kamu wajib menambahkan `FormsModule` ke array `imports: [FormsModule]` di `@Component`.

---

## 2. Control Flow: `@if`, `@for`, `@switch`

Angular versi modern memakai sintaks `@if`, `@for`, `@switch` yang jauh lebih bersih.

### Kondisi (`@if` / `@else`)
```html
@if (saldo > 0) {
  <p>Saldo tersedia.</p>
} @else {
  <p>Saldo kosong.</p>
}
```

### Looping (`@for`)
Di Angular modern, `@for` **wajib** memakai `track` (biasanya ID unik) agar performa render cepat.
```html
@for (item of transactions; track item.id) {
  <div>{{ item.title }} - {{ item.amount }}</div>
} @empty {
  <p>Belum ada transaksi.</p>
}
```

### Sekilas Sintaks Lama (Wajib Bisa Baca untuk Codebase Bank Lama)
Di banyak project enterprise Angular versi lama (v14–v16), kamu akan melihat bentuk seperti ini:
```html
<p *ngIf="saldo > 0">Saldo tersedia.</p>
<div *ngFor="let item of transactions">{{ item.title }}</div>
```
Fungsinya sama persis, hanya beda cara penulisan.

---

## 3. Pipes (Format Data Langsung di HTML)

Pipe memakai simbol `|` untuk memformat tampilan tanpa mengubah data aslinya.

```html
<!-- Format Tanggal -->
<p>{{ today | date:'dd MMM yyyy' }}</p>

<!-- Format Uang Rupiah -->
<p>{{ 1500000 | currency:'IDR':'symbol':'1.0-0' }}</p>

<!-- Huruf Kapital / Kecil -->
<p>{{ 'approved' | uppercase }}</p>
```
*(Jangan lupa import `DatePipe`, `CurrencyPipe`, `UpperCasePipe` di `imports: [...]` komponen kamu.)*

---

## 4. Latihan 01: Daftar Transaksi Sederhana + Pencarian

Di `app.component.ts`:
1. Import `FormsModule` dan `CurrencyPipe` ke `imports: [FormsModule, CurrencyPipe]`.
2. Buat variabel `keyword = ''` dan array `transactions`:
   ```typescript
   transactions = [
     { id: 1, title: 'Transfer Vendor A', amount: 2500000, status: 'PENDING' },
     { id: 2, title: 'Pembayaran Listrik', amount: 750000, status: 'APPROVED' },
     { id: 3, title: 'Reimbursement Tim', amount: 450000, status: 'REJECTED' },
   ];

   get filteredTransactions() {
     return this.transactions.filter(tx =>
       tx.title.toLowerCase().includes(this.keyword.toLowerCase())
     );
   }
   ```
3. Di `app.component.html`, buat `<input [(ngModel)]="keyword" placeholder="Cari transaksi..." />` dan tampilkan `filteredTransactions` dengan `@for` + `CurrencyPipe` + `@empty`.

---

## Checklist Selesai Bab 01
- [ ] Paham beda `{{ }}`, `[ ]`, `( )`, dan `[(ngModel)]`.
- [ ] Bisa memakai `@if` dan `@for (...; track ...)`.
- [ ] Bisa memformat angka menjadi Rupiah dengan `CurrencyPipe`.

⬅️ Sebelumnya: [00 — Setup & Kenalan](./00-setup-dan-kenalan.md) | ➡️ Lanjut ke: [02 — Komponen & Komunikasi Data](./02-komponen-dan-komunikasi.md)
