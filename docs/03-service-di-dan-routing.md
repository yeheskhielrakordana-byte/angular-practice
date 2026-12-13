# 03 — Service, Dependency Injection (DI) & Routing

**Tujuan Bab Ini:**
- Memisahkan business logic & data dari komponen ke dalam **Service**.
- Memahami **Dependency Injection (DI)** memakai `inject()`.
- Membuat aplikasi multi-halaman dengan **Angular Router**, **Lazy Loading**, dan **Route Guard**.

---

## 1. Kenapa Butuh Service & Dependency Injection?

Di Angular, **Component** hanya boleh fokus ke tampilan (UI). Semua logic berbagi data, autentikasi, atau pemanggilan API ditaruh di **Service**.

Generate service lewat CLI:
```powershell
ng g s core/services/auth
```

```typescript
// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root', // Singleton: 1 instance dipakai bersama di seluruh aplikasi
})
export class AuthService {
  private token: string | null = null;

  login(username: string) {
    this.token = `fake-jwt-for-${username}`;
  }

  logout() {
    this.token = null;
  }

  isLoggedIn(): boolean {
    return this.token !== null;
  }

  getToken(): string | null {
    return this.token;
  }
}
```

**Cara memakai Service di dalam Component (pakai `inject()`):**
```typescript
import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({ /* ... */ })
export class LoginComponent {
  private authService = inject(AuthService);

  onLogin() {
    this.authService.login('yeheskhiel');
  }
}
```

---

## 2. Routing & Lazy Loading

Di `app.component.html`, pasang `<router-outlet />` sebagai tempat halaman berganti sesuai URL:
```html
<nav>
  <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
  <a routerLink="/login" routerLinkActive="active">Login</a>
</nav>
<router-outlet />
```
*(Jangan lupa import `RouterOutlet`, `RouterLink`, `RouterLinkActive` di `app.component.ts`.)*

Definisikan rute di `src/app/app.routes.ts` menggunakan **Lazy Loading** (`loadComponent`) agar halaman baru di-download saat dibuka:
```typescript
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
  },
  {
    path: 'transactions/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/transactions/transaction-detail.component').then(
        m => m.TransactionDetailComponent
      ),
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' },
];
```

---

## 3. Functional Route Guard (`canActivate`)

Generate guard:
```powershell
ng g guard core/guards/auth
```

```typescript
// src/app/core/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
```

---

## 4. Membaca Route Parameter (`:id`)

```typescript
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export class TransactionDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  transactionId: string | null = null;

  ngOnInit() {
    this.transactionId = this.route.snapshot.paramMap.get('id');
  }
}
```

---

## 5. Latihan 03: Login Sederhana + Halaman Terproteksi

1. Buat `AuthService` dengan fungsi `login()`, `logout()`, dan `isLoggedIn()`.
2. Buat 2 komponen halaman: `login` dan `dashboard`.
3. Pasang `authGuard` pada rute `/dashboard`.
4. Uji coba: buka `/dashboard` sebelum login → harus otomatis ter-redirect ke `/login`. Setelah klik tombol Login → navigasi ke `/dashboard` menggunakan `this.router.navigate(['/dashboard'])`.

---

## Checklist Selesai Bab 03
- [ ] Paham fungsi `@Injectable({ providedIn: 'root' })` dan `inject()`.
- [ ] Bisa membuat routing dengan lazy loading (`loadComponent`).
- [ ] Bisa memproteksi halaman menggunakan `CanActivateFn`.

⬅️ Sebelumnya: [02 — Komponen & Komunikasi](./02-komponen-dan-komunikasi.md) | ➡️ Lanjut ke: [04 — RxJS untuk Pemula](./04-rxjs-untuk-pemula.md)
