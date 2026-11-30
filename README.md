# Azad Works — File Recovery

**A fast, lightweight, free desktop utility to restore permanently deleted files from hard drives, USB sticks, and SD cards—with zero paywalls.**

Built with **Rust**, **Tauri**, and **React**, Azad Works File Recovery reads raw disk sectors directly to recover files lost via `Shift + Delete`, emptied Recycle Bins, or accidental formatting.

[![Buy Me A Coffee](https://buymeacoffee.com/azadworks)]

---

## ✨ Key Features

* **⚡ Quick Scan (NTFS `$MFT` Metadata Recovery):** Parses the Windows Master File Table in seconds to recover **original filenames**, exact file sizes, and **nested folder hierarchies**.
* **🔍 Deep Scan (Raw Signature Carving):** Scans raw disk sectors byte-by-byte using SIMD-accelerated (`memchr`) pattern matching to rescue files even after formatting or on FAT32/exFAT drives.
* **👁️ Live In-App Previews:** Preview deleted **Images** (JPEG, PNG), **PDF Documents**, and **Videos** (MP4) directly from raw disk sectors in RAM before writing anything to disk.
* **📂 Selective File & Folder Recovery:** Browse discovered items in a clean 3-pane explorer, filter by folder, and recover only the exact files you need.
* **🛡️ Built-In Overwrite Protection:** Prevents saving recovered files back onto the same source partition so unallocated sectors stay safe.
* **🆓 100% Free & No Paywalls:** No artificial `100 MB` recovery caps or forced subscriptions.

---

## 📸 Screenshots
<img width="1278" height="849" alt="Main" src="https://github.com/user-attachments/assets/9cd33058-6da6-4d81-b235-4cbace13c736" />
<div align="center">Main interface</div>

<img width="1282" height="853" alt="Quick Scan Result" src="https://github.com/user-attachments/assets/a1ccbe59-0882-4e74-aa5a-8915bf22a8c8" />
<div align="center">Quick Scan Result</div>

<img width="1279" height="850" alt="Deep Scan Result" src="https://github.com/user-attachments/assets/d294b71d-435f-4d69-93a4-6a3bee30b2fb" />
<div align="center">Deep Scan Result</div>

<img width="1281" height="850" alt="Preview Result" src="https://github.com/user-attachments/assets/85051fc0-6a79-44b3-accc-80017beee2f8" />
<div align="center">Preview Result</div>

---

## 📥 Installation (Windows)

1. Go to the [**Releases**](../../releases) page and download **`Azad Works File Recovery_1.0.0_x64-setup.exe`**.
2. Run the installer.
   * *Note on Windows SmartScreen:* Because this is an independent open utility without a paid EV certificate, Windows may display *"Windows protected your PC"*. Click **More info** → **Run anyway**.
3. Approve the **Administrator (UAC)** prompt when launching the app. *(Administrator privileges are required by Windows to read raw volume handles like `\\.\D:`.)*

---

## ⚠️ Critical Data Recovery Rules

1. **STOP using the affected drive immediately** after deleting files.
2. **NEVER install this app onto the drive you are trying to recover from.**
3. **ALWAYS choose an output folder on a DIFFERENT physical drive** when clicking *Recover Selected*.
4. **SSD Note:** Modern SSDs use hardware `TRIM` commands that zero out deleted blocks immediately upon permanent deletion. Raw recovery works best on **HDDs, USB flash drives, SD cards, and external drives**.

---

## 🛠️ Tech Stack & Architecture

* **Core Engine:** Rust (`ntfs`, `memchr`, `sysinfo`) for sector-aligned raw I/O, `$MFT` parsing, and signature carving.
* **Desktop Framework:** Tauri v2 (native OS WebView2 rendering with minimal ~10 MB footprint).
* **Frontend UI:** React + Lucide Icons with real-time IPC event streaming and `Blob` URL memory previews.

---

## ☕ Support Azad Works

Azad Works builds fast, practical software tools without paywalls or bloatware. If this tool helped rescue important photos, videos, or documents today, consider supporting future updates:

👉 **[Buy Me a Coffee — Azad Works](https://buymeacoffee.com/azadworks)**

---

## 📄 License

Copyright © 2026 **Azad Works**.
