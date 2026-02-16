# Deploy ke cPanel - admin.digitalstudioagency.com

## 📋 Persiapan

### 1. Build Production
```bash
npm install
npm run build
```

Hasil build ada di folder `build/`

---

## 🚀 Cara Deploy ke cPanel

### Opsi A: Via File Manager (Recommended)

1. **Login ke cPanel**
   - Buka `yourdomain.com/cpanel`
   - Login dengan username & password

2. **Buat Subdomain**
   - Menu **Domains** → **Subdomains**
   - Subdomain: `admin`
   - Domain: `digitalstudioagency.com`
   - Document Root: `admin` (otomatis)
   - Klik **Create**

3. **Upload File Build**
   - Menu **Files** → **File Manager**
   - Masuk ke folder `public_html/admin`
   - Hapus semua file default (jika ada)
   - Upload semua file dari folder `build/`:
     - Cara 1: Zip folder `build/` → upload → extract
     - Cara 2: Upload satu per satu

4. **Upload .htaccess**
   - Copy file `public/.htaccess` dari repo
   - Upload ke folder `public_html/admin/`
   - Rename jika perlu (pastikan nama `.htaccess` saja)

5. **Test Website**
   - Buka `https://admin.digitalstudioagency.com`
   - Login dengan kredensial admin

---

### Opsi B: Via FTP (FileZilla)

1. **Setup FTP**
   - Host: `admin.digitalstudioagency.com` atau IP server
   - Username: cPanel username
   - Password: cPanel password
   - Port: 21

2. **Upload**
   - Connect ke FTP
   - Masuk ke folder `admin/`
   - Upload semua file dari folder `build/`
   - Upload file `.htaccess`

---

### Opsi C: Via SSH (Terminal)

```bash
# SSH ke server
ssh user@digitalstudioagency.com

# Masuk ke folder admin
cd public_html/admin

# Upload (dari local)
scp -r build/* user@digitalstudioagency.com:public_html/admin/
scp public/.htaccess user@digitalstudioagency.com:public_html/admin/.htaccess
```

---

## 🔧 Konfigurasi Tambahan

### 1. SSL Certificate (HTTPS)
- cPanel → **SSL/TLS** → **Let's Encrypt**
- Pilih domain `admin.digitalstudioagency.com`
- Install SSL

### 2. Environment Variables (Opsional)
Buat file `build/.env` jika perlu config tambahan:
```env
VITE_API_BASE_URL=https://api.backend.digitalstudioagency.com
```

---

## 🧪 Test Setelah Deploy

| Test | URL | Expected |
|------|-----|----------|
| Homepage | `admin.digitalstudioagency.com` | Login page muncul |
| Login | Form login | Redirect ke Dashboard |
| Dashboard | `/dashboard` | Stats & menu muncul |
| API Call | Browser DevTools | Request ke `api.backend.digitalstudioagency.com` |

---

## ❓ Troubleshooting

### Blank page setelah deploy
- Cek `.htaccess` sudah terupload
- Cek console browser (F12) untuk error

### API Error / CORS
- Pastikan backend API bisa diakses
- Cek `VITE_API_BASE_URL` sudah benar

### 404 on refresh
- Pastikan `.htaccess` sudah ada dan benar
- Cek mod_rewrite aktif di server

---

## 📞 Support

Backend API: `https://api.backend.digitalstudioagency.com`
Database: `dsa_db` (via backend)
