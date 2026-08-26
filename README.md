# SCGHOUSE Frontend — Production Analysis Dashboard

React Dashboard สำหรับแสดงข้อมูลการผลิตของ SCG House

## Tech Stack

| เทคโนโลยี | เวอร์ชัน |
|---|---|
| React | 18.2.0 |
| TypeScript | 4.9.5 |
| Ant Design (antd) | 5.8.4 |
| MUI (Material UI) | 5.14.5 |
| Tailwind CSS | 3.3.3 |
| Axios | 1.4.0 |
| React Router | 6.20.0 |

---

## การรัน Development

### Prerequisites

- **Node.js** v16 — [ดาวน์โหลด](https://nodejs.org/) หรือใช้ [nvm](https://github.com/nvm-sh/nvm)

### ติดตั้งและรัน

```bash
npm install
npm start
```

เปิดเว็บ: http://localhost:3000

### Environment Variables

| Variable | ตัวอย่าง | คำอธิบาย |
|---|---|---|
| `REACT_APP_BACKEND_API_ENDPOINT` | `http://localhost:2300` | URL ของ Backend API |

---

## การ Deploy (Production)

Frontend ถูกรวมอยู่ใน `docker-compose.yml` ของ Backend แล้ว — ไม่ต้อง build image แยก

```bash
# รันจาก SCGHOUSE_Backend/
docker compose up -d --build
```

Docker Compose จะ build image จาก `Dockerfile` ของ Frontend ให้อัตโนมัติ

เปิดเว็บ: http://localhost:8000

---

## โครงสร้างโปรเจกต์

```
SCGHOUSE_Front/
├── src/                  # Source code
├── public/               # Static files
├── server.js             # Express server สำหรับ production
├── Dockerfile            # Docker image definition
├── package.json          # Dependencies และ scripts
├── tailwind.config.js    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```