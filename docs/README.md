# Modul Belajar Angular Terstruktur (Dari Nol sampai Siap Enterprise)

Selamat datang! Kurikulum ini dipecah menjadi **9 sub-modul kecil** agar proses belajar dari benar-benar pemula terasa ringan, terarah, dan langsung nyambung ke standar industri/perbankan (seperti **Bank Danamon**).

---

## Daftar Isi & Progress Tracker

Kerjakan berurutan dari `00` sampai `08`. Centang `[x]` setelah kamu mempraktikkan latihannya.

| No | Modul | Fokus Utama | Status |
| :---: | :--- | :--- | :---: |
| **00** | [Setup & Kenalan dengan Angular](./00-setup-dan-kenalan.md) | Setup CLI Windows 11, isi folder project, latihan pertama `.ts` ↔ `.html` | [ ] |
| **01** | [Template, Binding & Control Flow](./01-template-dan-binding.md) | `{{ }}`, `[ ]`, `( )`, `[(ngModel)]`, `@if`, `@for`, `@switch`, Pipes | [ ] |
| **02** | [Komponen & Komunikasi Data](./02-komponen-dan-komunikasi.md) | `ng g c`, Standalone vs NgModule, `input()` / `output()`, Lifecycle Hooks | [ ] |
| **03** | [Service, Dependency Injection & Routing](./03-service-di-dan-routing.md) | `@Injectable`, `inject()`, Routing, Lazy Loading, Route Guards | [ ] |
| **04** | [RxJS untuk Pemula](./04-rxjs-untuk-pemula.md) | Observable vs Promise, Subject, `switchMap`/`exhaustMap`, anti memory leak | [ ] |
| **05** | [HTTP Client & Interceptors](./05-http-dan-interceptor.md) | CRUD REST API, Functional Auth Interceptor (JWT), Global Error Handling | [ ] |
| **06** | [Reactive Forms & Validasi](./06-reactive-forms.md) | `FormGroup`, `FormArray`, Custom & Cross-Field Validator (standar banking) | [ ] |
| **07** | [Signals, Performance & Testing](./07-signals-performance-testing.md) | `signal`/`computed`/`effect`, `OnPush`, konsep NgRx, Unit Test dasar | [ ] |
| **08** | [Mini-Project & Persiapan Interview](./08-mini-project-dan-interview.md) | Blueprint Transaction Portal (Angular + Go/PostgreSQL) & Q&A Interview | [ ] |

---

## Aturan Main Belajar (Biar Cepat Bisa)
1. **Jangan loncat bab** sebelum latihan kecil di akhir bab tersebut benar-benar jalan di browser (`localhost:4200`).
2. **Ketik sendiri kodenya**, jangan cuma copy-paste, supaya tangan terbiasa dengan sintaks TypeScript & template Angular.
3. **Target realistis:** 1 modul per hari (atau 1–2 jam/hari) → dalam 9–14 hari kamu sudah siap bikin aplikasi enterprise utuh dan menghadapi technical interview.

---

## Peta Cepat (Jika Sudah Pernah Pakai Vue 3 / React)

| Konsep | Vue 3 | React | Angular |
| :--- | :--- | :--- | :--- |
| Reaktivitas lokal | `ref()`, `computed()` | `useState`, `useMemo` | `signal()`, `computed()` |
| Props & Event | `defineProps`, `defineEmits` | `props`, callback | `input()`, `output()` |
| Conditional & Loop | `v-if`, `v-for` | `&&`, `.map()` | `@if`, `@for` *(lama: `*ngIf`, `*ngFor`)* |
| Global State | Pinia | Redux / Zustand | Service + Signals / NgRx |
| HTTP Interceptor | Axios Interceptors | Axios Interceptors | `HttpInterceptorFn` |
| Auth Route | Route Middleware | Protected Route | Route Guards (`canActivate`) |
