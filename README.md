# 🚀 Mini Task Manager - Backend API

Aplikasi backend servis berbasis RESTful API untuk mengelola task sederhana dilengkapi dengan pelacakan riwayat perubahan status yang tidak dapat dimodifikasi (*Immutable Audit Log*). Dibangun menggunakan **Node.js, Express, TypeScript, dan Mongoose (MongoDB)**.

---

## 📌 Fitur Utama & Non-Functional Requirements (NFR)

1. **Task Management**: Operasi CRUD standar untuk pengelolaan task (`Create`, `Read`, `Update Status`, `Delete`).

2. **State Machine Status**: Menolak perubahan status yang melanggar alur baku:

   ```text
   to_do → pending → in_progress → done
   ```

3. **Immutable Audit Log**: Setiap perubahan status dicatat otomatis dan dikunci rapat pada level database (*Mongoose Middleware Layer*) sehingga tidak dapat diubah maupun dihapus.

4. **Idempotent Update**: Perubahan status ke nilai yang sama tidak akan membuat audit log baru.

5. **API Documentation**: Terintegrasi penuh dengan Swagger UI tanpa mengotori controller.

---

## 📁 Struktur Folder Project

Proyek ini menerapkan arsitektur berlapis (*Layered Architecture*) untuk memisahkan tanggung jawab (*Separation of Concerns*) sehingga kode mudah dibaca, diuji, dan dikembangkan.

```text
backend/
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── swagger.ts
│   ├── controllers/
│   │   ├── task.controller.ts
│   │   └── audit.controller.ts
│   ├── docs/
│   │   └── swaggerDef.ts
│   ├── models/
│   │   ├── Task.ts
│   │   └── AuditLog.ts
│   ├── routes/
│   │   └── task.routes.ts
│   ├── services/
│   │   ├── task.service.ts
│   │   └── audit.service.ts
│   ├── utils/
│   │   └── statusValidator.ts
│   └── app.ts
├── .env
├── package.json
├── tsconfig.json
└── README.md
```

---

# 📌 Panduan Instalasi & Cara Menjalankan

## Prasyarat (Prerequisites)

Pastikan perangkat telah terpasang:

* Node.js versi **v18** atau yang lebih baru.
* MongoDB Server / MongoDB Compass (port default **27017**) atau akun MongoDB Atlas.

---

## 1. Clone Repository dan Masuk ke Folder Project

```bash
git clone <link-repository-kamu>
cd backend
```

---

## 2. Install Seluruh Dependensi

```bash
npm install
```

---

## 3. Konfigurasi Environment Variables

Buat file `.env` pada root project (sejajar dengan `package.json`) kemudian isi:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mini-task-manager
```

Jika menggunakan MongoDB Atlas:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mini-task-manager
```

---

## 4. Jalankan Aplikasi (Development Mode)

```bash
npm run dev
```

Jika berhasil, terminal akan menampilkan:

```text
==================================================
🚀 Server berhasil berjalan pada Port: 5000
📄 Swagger UI tersedia di: http://localhost:5000/api-docs
==================================================
✅ MongoDB Connected successfully.
```

---

## 5. Build Production (Opsional)

Compile TypeScript menjadi JavaScript:

```bash
npm run build
```

Hasil build akan berada pada folder:

```text
/dist
```

Jalankan aplikasi production:

```bash
npm start
```

---

# 📄 Spesifikasi & Dokumentasi API

Seluruh endpoint API dapat diakses dan diuji langsung melalui Swagger UI:

```text
http://localhost:5000/api-docs
```

---

## Ringkasan Endpoint

| Method | Endpoint                        | Deskripsi                                  |
| ------ | ------------------------------- | ------------------------------------------ |
| POST   | `/api/tasks`                    | Membuat task baru                          |
| GET    | `/api/tasks`                    | Mengambil seluruh task                     |
| PUT    | `/api/tasks/:id/status`         | Mengubah status task dan membuat audit log |
| GET    | `/api/tasks/:taskId/audit-logs` | Mengambil audit log berdasarkan task       |
| DELETE | `/api/tasks/:id`                | Menghapus task                             |

---

# 🔄 Cara Penggunaan API

## 1. Membuat Task Baru

### Endpoint

```http
POST /api/tasks
```

### Request Body

```json
{
  "title": "Prepare Invoice",
  "description": "Draft client invoice for project alpha"
}
```

### Response (201 Created)

```json
{
  "_id": "65ab1234cd5678ef90123456",
  "title": "Prepare Invoice",
  "description": "Draft client invoice for project alpha",
  "status": "to_do",
  "createdAt": "2026-06-12T07:00:00.000Z",
  "updatedAt": "2026-06-12T07:00:00.000Z"
}
```

---

## 2. Mengubah Status Task

### Endpoint

```http
PUT /api/tasks/:id/status
```

### Request Body

```json
{
  "status": "pending",
  "actor": "john.doe"
}
```

### Response (200 OK)

```json
{
  "_id": "65ab1234cd5678ef90123456",
  "title": "Prepare Invoice",
  "description": "Draft client invoice for project alpha",
  "status": "pending",
  "createdAt": "2026-06-12T07:00:00.000Z",
  "updatedAt": "2026-06-12T07:05:00.000Z"
}
```

---

## 3. Mengambil Audit Log Task

### Endpoint

```http
GET /api/tasks/:taskId/audit-logs
```

### Response (200 OK)

```json
[
  {
    "_id": "65ab9876ef5432dc90765432",
    "taskId": "65ab1234cd5678ef90123456",
    "actor": "john.doe",
    "fromStatus": "to_do",
    "toStatus": "pending",
    "timestamp": "2026-06-12T07:05:00.000Z"
  }
]
```

---

## 4. Mengambil Seluruh Task

### Endpoint

```http
GET /api/tasks
```

### Response (200 OK)

```json
[
  {
    "_id": "65ab1234cd5678ef90123456",
    "title": "Prepare Invoice",
    "description": "Draft client invoice for project alpha",
    "status": "pending"
  }
]
```

---

## 5. Menghapus Task

### Endpoint

```http
DELETE /api/tasks/:id
```

### Response (200 OK)

```json
{
  "message": "Task deleted successfully"
}
```

---

# 🛠️ Teknologi yang Digunakan

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* Swagger (OpenAPI 3.0)
* Nodemon

---

# 👨‍💻 Author

**Ferry Dwi Zulkhifli**

* Fullstack Engineer
* Email: [ferrydwizulkhifli@gmail.com](mailto:ferrydwizulkhifli@gmail.com)
* GitHub: https://github.com/FerryDwiZ12
* LinkedIn: https://linkedin.com/in/ferrydwizulkhifli
