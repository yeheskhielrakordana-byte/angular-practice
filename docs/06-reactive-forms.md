# 06 — Reactive Forms & Validasi Kompleks (Standar Banking)

**Tujuan Bab Ini:**
- Mengerti kenapa **Reactive Forms** wajib dipakai di aplikasi enterprise/perbankan (bukan Template-Driven Forms).
- Menguasai `FormGroup`, `FormControl`, `NonNullableFormBuilder`, dan `FormArray`.
- Bisa membuat **Custom Validator** & **Cross-Field Validator** (validasi antar 2 input).

---

## 1. Kenapa Reactive Forms?

Aplikasi perbankan penuh dengan form transfer, pembukaan rekening, dan approval yang punya aturan validasi rumit.
Di **Reactive Forms**, struktur form & seluruh validasinya ditulis di **TypeScript**, sehingga:
- Sangat mudah dibaca, di-maintain, dan **type-safe**.
- Bisa mendengarkan perubahan nilai secara real-time pakai RxJS (`form.valueChanges`).
- Mudah diuji dengan unit test.

*(Wajib import `ReactiveFormsModule` di `imports: [...]` komponen.)*

---

## 2. Contoh Form Transfer dengan Validasi Lengkap

```typescript
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

// Cross-Field Validator: memastikan nomor rekening & konfirmasi sama
function matchAccountValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const account = group.get('accountNumber')?.value;
    const confirm = group.get('confirmAccountNumber')?.value;
    return account && confirm && account !== confirm
      ? { accountMismatch: true }
      : null;
  };
}

@Component({
  selector: 'app-transfer-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './transfer-form.component.html',
})
export class TransferFormComponent {
  private fb = inject(NonNullableFormBuilder);

  form = this.fb.group(
    {
      accountNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      confirmAccountNumber: ['', [Validators.required]],
      amount: [0, [Validators.required, Validators.min(10000), Validators.max(100000000)]],
      notes: ['', [Validators.maxLength(100)]],
    },
    { validators: matchAccountValidator() }
  );

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Paksa semua error tampil jika user langsung klik submit
      return;
    }
    console.log('Payload valid:', this.form.getRawValue());
  }
}
```

**Template (`transfer-form.component.html`):**
```html
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <div>
    <label>Nomor Rekening (10 digit)</label>
    <input formControlName="accountNumber" />
    @if (form.controls.accountNumber.touched && form.controls.accountNumber.errors) {
      <small style="color: red;">
        @if (form.controls.accountNumber.errors['required']) { Wajib diisi. }
        @if (form.controls.accountNumber.errors['pattern']) { Harus 10 digit angka. }
      </small>
    }
  </div>

  <div>
    <label>Konfirmasi Nomor Rekening</label>
    <input formControlName="confirmAccountNumber" />
    @if (form.errors?.['accountMismatch'] && form.controls.confirmAccountNumber.touched) {
      <small style="color: red;">Nomor rekening tidak cocok.</small>
    }
  </div>

  <div>
    <label>Nominal Transfer</label>
    <input type="number" formControlName="amount" />
  </div>

  <button type="submit" [disabled]="form.invalid">Kirim Pengajuan</button>
</form>
```

---

## 3. Dynamic Form dengan `FormArray`

Gunakan `FormArray` saat user bisa menambah/menghapus baris input (misal *multi-transfer* atau daftar lampiran):

```typescript
recipients = this.fb.array([this.createRecipientRow()]);

createRecipientRow() {
  return this.fb.group({
    name: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(10000)]],
  });
}

addRecipient() {
  this.recipients.push(this.createRecipientRow());
}

removeRecipient(index: number) {
  this.recipients.removeAt(index);
}
```

---

## 4. Latihan 06: Form Pengajuan Transfer

1. Buat komponen `transfer-form` dengan `ng g c features/transactions/transfer-form`.
2. Implementasikan form dengan field: `accountNumber` (10 digit), `confirmAccountNumber` (harus cocok), `amount` (minimal Rp 10.000 & kelipatan Rp 1.000 — buat custom validator sendiri!), dan `notes`.
3. Tampilkan pesan error yang jelas hanya saat input sudah `touched` atau setelah tombol submit diklik.

---

## Checklist Selesai Bab 06
- [ ] Bisa membuat form dengan `NonNullableFormBuilder` dan `ReactiveFormsModule`.
- [ ] Bisa membuat Custom Validator dan Cross-Field Validator.
- [ ] Paham kegunaan `FormArray` untuk input dinamis.

⬅️ Sebelumnya: [05 — HTTP & Interceptor](./05-http-dan-interceptor.md) | ➡️ Lanjut ke: [07 — Signals, Performance & Testing](./07-signals-performance-testing.md)
