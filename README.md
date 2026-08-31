# To-dos Application

Aplikasi manajemen tugas (**To-dos**) modern berbasis **React Native (Expo)**, **Zustand**, dan **Supabase Backend** yang dibangun mengacu pada standar **Clean Architecture**.

---

## 🌟 Fitur Utama

- **Authentication System**: Layar Welcome, Login, dan Register terintegrasi Supabase Auth & Local Session.
- **Task Management**: Fitur tambah, edit, hapus, filter kategori (Work, Personal, Urgent, Study), serta pencarian tugas secara real-time.
- **Checklist Sub-tasks**: Pengelolaan daftar pengerjaan sub-tugas di dalam modal detail tugas dengan perhitungan progress otomatis.
- **Dynamic Stats & Progress**: Ringkasan persentase penyelesaian tugas harian & grafik batang statistik mingguan real-time (0% – 100%).
- **Custom Profile & Settings**: Pengaturan nama profil, ganti foto profil estetik, toggle dark mode, dan notifikasi.
- **Persistent Data**: Sinkronisasi data real-time ke Supabase & Penyimpanan Lokal.

---

## 🏗️ Struktur Folder (Clean Architecture)

```text
todo-global/
├── assets/                  # Asset gambar, ikon, dan background
├── constants/               # Sentralisasi konfigurasi, tema, dan warna
│   ├── colors.js            # Palet warna aplikasi (Light & Dark theme)
│   ├── config.js            # Konfigurasi Supabase URL & Key
│   └── theme.js             # Ukuran font, spacing, dan border radius
├── services/                # Layer Service (Supabase Database & Auth API)
│   ├── supabaseClient.js    # Inisialisasi client resmi Supabase
│   ├── authService.js       # Layanan autentikasi pengguna
│   ├── todoService.js       # Layanan CRUD data todos ke Supabase
│   └── noteService.js       # Layanan pengelolaan sub-tasks / notes
├── hooks/                   # Custom Hooks Layer (State, Loading, & Error)
│   ├── useAuth.js           # Custom hook fitur Autentikasi
│   ├── useTodos.js          # Custom hook fitur Todos
│   └── useNotes.js          # Custom hook fitur Sub-tasks / Notes
├── store/                   # Global State Management (Zustand)
│   ├── useAuthStore.js      # Store sesi autentikasi & user
│   ├── useTodoStore.js      # Store data todos & local storage
│   └── useThemeStore.js     # Store tema tampilan (Light/Dark mode)
├── components/              # Komponen UI Reusable
│   ├── TopHeader.jsx        # Header atas aplikasi & bar pencarian
│   ├── BottomTabBar.jsx     # Navigasi tab bawah (Home, Tasks, Stats, Profile)
│   ├── HomeTab.jsx          # Layar Home & Progress harian
│   ├── TasksTab.jsx         # Layar daftar tugas & kategori
│   ├── StatsTab.jsx         # Layar Grafik Statistik Mingguan
│   ├── ProfileTab.jsx       # Layar Profil & Pengaturan
│   ├── TodoItem.jsx         # Kartu tampilan tugas
│   ├── AddModal.jsx         # Modal pembuatan tugas & checklist
│   ├── TaskDetailsModal.jsx # Modal detail tugas
│   ├── EditModal.jsx        # Modal pengubahan tugas
│   └── DeleteModal.jsx      # Modal konfirmasi penghapusan tugas
├── screens/                 # Layer Screen (Pure UI Views)
│   ├── WelcomeScreen.jsx    # Layar onboarding "Get Started"
│   ├── LoginScreen.jsx      # Layar Login pengguna
│   ├── RegisterScreen.jsx   # Layar Pendaftaran pengguna baru
│   └── TodoScreen.jsx       # Container utama aplikasi
├── App.js                   # Entry point aplikasi & Auth Guard
└── README.md                # Dokumentasi arsitektur proyek
```

---

## 🚀 Cara Menjalankan Aplikasi

1. **Install Dependensi**:
   ```bash
   npm install
   ```

2. **Jalankan Development Server**:
   ```bash
   npx expo start
   ```

3. Buka di browser (`w`), simulator iOS (`i`), atau Android (`a`).
