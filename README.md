# Stechoq Skill Test: Project & Issue Tracking Tool
### Aplikasi ini adalah solusi manajemen proyek dan pelacakan tugas (issue) yang dibangun untuk memenuhi kriteria Skill Test Stechoq. Sistem ini mendukung manajemen peran (Role-Based Access Control), pelacakan jam kerja, dan pelaporan akumulasi data secara real-time.

# 🚀 Fitur Utama
### Aplikasi ini telah memenuhi 100% persyaratan fungsional dan teknis, serta melampaui standar dengan integrasi Dashboard Next.js:

1. Project Management
  - List & Detail: Menampilkan daftar proyek beserta manajer, status, dan rentang tanggal.
  - Role Rules: Filter otomatis di mana Manager dapat melihat semua proyek, sedangkan Engineer hanya melihat proyek yang ditugaskan kepada mereka.
  - Status Tracking: Visualisasi status proyek (In Progress, Finished, Not Started).

2. Issues Management
  - Interactive CRUD: Manager dapat membuat issue baru dan menugaskannya langsung ke Engineer.
  - Work Logging: Engineer dapat memperbarui jam kerja (working hours) dan status issue (Open, In Progress, Done).
  - Metadata Lengkap: Mencakup tipe (Bug, Improvement, Task), prioritas (1-5), dan penugasan personil.

3. Basic ReportData Aggregation: 
  - Menampilkan seluruh issue dalam satu proyek terpilih.
  - Kalkulasi Akumulasi: Menjumlahkan total jam kerja seluruh tugas di bagian bawah laporan menggunakan formula:
   $$Total\_Project\_Time = \sum_{i=1}^{n} Issue\_Working\_Hours_{i}$$

# 🛠️ Tech Stack
### Sistem ini dibangun menggunakan arsitektur modern untuk memastikan skalabilitas dan kemudahan deployment:
- Backend: Laravel 12 (PHP 8.4).
- Frontend: Next.js 15 (React 19) dengan Tailwind CSS.
- Database: PostgreSQL 15.
- Infrastructure: Docker dengan 3 Kontainer (App, DB, Frontend).

# 📦 Panduan Instalasi (Docker)
### Pastikan Docker Desktop sudah terpasang di mesin Anda, lalu jalankan perintah berikut di terminal root:
1. Clone & Build Containers
```bash
docker compose up --build -d
```
2. Initialize Database & Seeders
```bash
docker exec -it stechoq_app php artisan migrate:fresh --seed
```
3. Akses Aplikasi
  - Frontend (Dashboard): `http://localhost:3001`
  - Backend (API): `http://localhost:8000`

# 🧪 Skenario Pengujian (Test Case)
### Untuk memudahkan penilai, gunakan dropdown Role Switcher di Dashboard untuk mensimulasikan akses berikut:
1. Manager Mode: Masuk untuk membuat tugas baru dan melihat gambaran besar seluruh proyek perusahaan.
2. Engineer Mode: Masuk untuk melihat proyek spesifik yang ditugaskan kepada Anda, lalu lakukan pembaruan jam kerja di halaman laporan untuk melihat perubahan akumulasi waktu secara real-time.

