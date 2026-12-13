# 00 — Setup & Kenalan dengan Angular dari Nol

**Tujuan Bab Ini:**
- Menyiapkan Node.js, Angular CLI, dan extension VS Code di Windows 11.
- Mengerti isi folder utama setelah `ng new`.
- Berhasil menghubungkan file `.ts` (logic) dengan `.html` (tampilan) pertama kali.

---

## 1. Setup CLI di Windows 11 (PowerShell)

```powershell
# 1. Install Node.js LTS
winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
```
*(Tutup dan buka ulang PowerShell, lalu jalankan langkah berikut)*:
```powershell
# 2. Cek Node & npm
node -v
npm -v

# 3. Izinkan script PowerShell & install Angular CLI
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
npm install -g @angular/cli
ng version

# 4. Install Extension VS Code wajib
code --install-extension Angular.ng-template
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension johnpapa.Angular2
code --install-extension usernamehw.errorlens
code --install-extension formulahendry.auto-rename-tag
```

## 2. Membuat Project Pertama

Buat di folder khusus latihan (misal `D:\Projects`):
```powershell
mkdir D:\Projects -Force
cd D:\Projects
ng new angular-practice --style=scss --routing=true --ssr=false
cd angular-practice
code .
ng serve -o
```
Browser akan membuka `http://localhost:4200`.

---

## 3. Memahami 4 File Utama (Abaikan yang Lain Dulu)

Setelah project terbuat, kamu cukup fokus ke 4 file ini dulu:

| File | Fungsi |
| :--- | :--- |
| `src/index.html` | Halaman HTML utama. Di dalamnya ada `<app-root></app-root>` tempat Angular dirender. |
| `src/app/app.component.ts` | **Otak komponen** — menyimpan variabel, fungsi, dan konfigurasi komponen. |
| `src/app/app.component.html` | **Wajah komponen** — tampilan HTML yang dilihat user. |
| `src/app/app.component.scss` | **Baju komponen** — styling khusus komponen ini (otomatis *scoped*, tidak bocor ke komponen lain). |

---

## 4. Latihan 0: Counter Interaktif Pertama

**Langkah 1:** Buka `src/app/app.component.ts`, ubah isinya menjadi:
```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  nama = 'Yeheskhiel';
  counter = 0;

  tambah() {
    this.counter++;
  }

  kurang() {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  reset() {
    this.counter = 0;
  }
}
```

**Langkah 2:** Buka `src/app/app.component.html`, hapus semua isi bawaannya dan ganti dengan:
```html
<main style="padding: 24px; font-family: sans-serif;">
  <h1>Halo, {{ nama }}!</h1>
  <p>Angka sekarang: <strong>{{ counter }}</strong></p>

  <button (click)="tambah()">Tambah +1</button>
  <button (click)="kurang()" [disabled]="counter === 0">Kurang -1</button>
  <button (click)="reset()" [disabled]="counter === 0">Reset</button>
</main>
```

**Yang perlu kamu pahami dari latihan ini:**
- `{{ nama }}` → menampilkan nilai dari `.ts` ke `.html`.
- `(click)="tambah()"` → tanda `(...)` mengirim event dari HTML ke `.ts`.
- `[disabled]="counter === 0"` → tanda `[...]` mengirim nilai dari `.ts` ke atribut HTML.

---

## Checklist Selesai Bab 00
- [ ] `ng serve -o` berjalan tanpa error di `http://localhost:4200`.
- [ ] Tombol Tambah, Kurang, dan Reset berfungsi dengan baik.
- [ ] Paham fungsi `.ts`, `.html`, `.scss`, dan `<app-root>`.

➡️ Lanjut ke: [01 — Template, Binding & Control Flow](./01-template-dan-binding.md)

---

## 5. Cara Reset Project & Setup Project Baru di WSL

### A. Reset Cepat ke Kondisi Awal (Tanpa Hapus `node_modules`)
Pastikan sudah pernah buat initial commit (`git add . && git commit -m "chore: initial setup"`):
```bash
cd ~/projects/angular-learning/angular-practice
git reset --hard HEAD
git clean -fd
```

### B. Hapus Total & Ulang `ng new` dari Nol
*(Folder `docs/` tetap aman karena berada di luar `angular-practice`)*:
```bash
cd ~/projects/angular-learning
rm -rf angular-practice
ng new angular-practice --style=scss --routing=true --ssr=false
```

### C. Membuat Project Angular Baru
```bash
cd ~/projects
ng new nama-project-baru --style=scss --routing=true --ssr=false
cd nama-project-baru
code .
ng serve
```
*(Opsional: tambah ESLint standar Angular dengan `ng add @angular-eslint/schematics`.)*

> **Catatan Angular 22:** Nama file komponen root di `src/app/` adalah `app.ts`, `app.html`, dan `app.scss`.
