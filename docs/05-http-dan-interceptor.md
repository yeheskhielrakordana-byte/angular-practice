# 05 — HTTP Client & Interceptors (Integrasi REST API & JWT)

**Tujuan Bab Ini:**
- Mengaktifkan `HttpClient` di Angular modern (`app.config.ts`).
- Membuat Service CRUD dengan TypeScript Interface yang rapi.
- Membuat **Functional HTTP Interceptor** untuk otomatis menyisipkan JWT token & menangani error global (`401`/`403`/`500`).

---

## 1. Mengaktifkan `HttpClient` di `app.config.ts`

Di Angular modern (Standalone), `HttpClient` didaftarkan sekali di `src/app/app.config.ts`:
```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
```

---

## 2. Membuat API Service yang Typed

```typescript
// src/app/core/services/transaction.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction } from '../../features/transactions/transaction-card.component';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/transactions'; // Bisa diarahkan ke backend Go kamu

  getAll(keyword = ''): Observable<Transaction[]> {
    const params = keyword ? new HttpParams().set('q', keyword) : undefined;
    return this.http.get<Transaction[]>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.apiUrl}/${id}`);
  }

  create(payload: Omit<Transaction, 'id' | 'status'>): Observable<Transaction> {
    return this.http.post<Transaction>(this.apiUrl, payload);
  }

  approve(id: number): Observable<Transaction> {
    return this.http.patch<Transaction>(`${this.apiUrl}/${id}/approve`, {});
  }
}
```

> **Catatan:** `this.http.get(...)` mengembalikan `Observable` yang otomatis selesai setelah response datang (1 kali emit), jadi tidak wajib unsubscribe manual, meski tetap bagus memakai `async` pipe atau `takeUntilDestroyed()`.

---

## 3. Functional HTTP Interceptor (JWT & Global Error Handling)

Di aplikasi perbankan, kamu **tidak boleh** menempelkan header `Authorization: Bearer ...` manual di setiap API call. Gunakan **HTTP Interceptor**.

Generate interceptor:
```powershell
ng g interceptor core/interceptors/auth
```

```typescript
// src/app/core/interceptors/auth.interceptor.ts
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  // 1. Clone request dan sisipkan JWT token jika ada
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  // 2. Teruskan request & tangkap error global
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
```

---

## 4. Latihan 05: Ambil Data dari Public API + Cek Header Interceptor

1. Daftarkan `provideHttpClient(withInterceptors([authInterceptor]))` di `app.config.ts`.
2. Buat `PostService` yang mengambil data dari `https://jsonplaceholder.typicode.com/posts`.
3. Tampilkan daftar post di halaman `/dashboard` dengan loading state dan error handling.
4. Buka **Chrome DevTools → Tab Network**, klik request `/posts`, dan pastikan header `Authorization: Bearer ...` muncul otomatis saat kamu sudah login!

---

## Checklist Selesai Bab 05
- [ ] Bisa setup `provideHttpClient` di `app.config.ts`.
- [ ] Bisa membuat GET/POST service dengan TypeScript interface.
- [ ] Bisa membuat Functional Interceptor untuk JWT dan penanganan `401 Unauthorized`.

⬅️ Sebelumnya: [04 — RxJS untuk Pemula](./04-rxjs-untuk-pemula.md) | ➡️ Lanjut ke: [06 — Reactive Forms & Validasi](./06-reactive-forms.md)
