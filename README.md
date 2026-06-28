<div align="center">

# VersionX — Backend API

**واجهة برمجة تطبيقات خلفية احترافية لموقع VersionX**

**Production-ready REST API for the VersionX corporate website**

<br/>

[![Node.js](https://img.shields.io/badge/Node.js-≥16-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

[العربية](#-العربية) · [English](#-english)

</div>

---

## 🇸🇦 العربية

### نظرة عامة

**VersionX Backend API** هو خادم REST API مبني بـ **Node.js** و **Express** و **MongoDB**، يوفّر البنية التحتية الخلفية لموقع شركة VersionX الإلكتروني. يدعم إدارة الفريق، معرض المشاريع، نموذج التواصل، ولوحة تحكم إدارية آمنة — مع دعم كامل للغتين **العربية** و**الإنجليزية**.

### المميزات الرئيسية

| المجال | الوصف |
|--------|--------|
| **المصادقة والتفويض** | JWT، تحكم بالصلاحيات (Admin/User)، تشفير bcrypt |
| **إدارة الفريق** | CRUD كامل، بيانات ثنائية اللغة، مهارات وروابط اجتماعية |
| **معرض المشاريع** | تصنيفات، صور متعددة، مشاريع مميزة، إحصائيات المشاهدات |
| **نظام التواصل** | نموذج اتصال، كشف السبام، إشعارات بريدية، تتبع الحالة والأولوية |
| **الأمان** | Helmet، CORS، XSS، منع NoSQL Injection، Rate Limiting |
| **الأداء** | ضغط الاستجابات (compression)، فحص صحة الخادم `/health` |

### التقنيات المستخدمة

```
Node.js · Express.js · MongoDB · Mongoose · JWT · bcryptjs
Nodemailer · Cloudinary · Helmet · express-rate-limit · Morgan
express-validator · express-mongo-sanitize · Jest · Supertest
```

### هيكل المشروع

```
backend/
├── config/
│   └── database.js           # اتصال MongoDB
├── controllers/
│   ├── authController.js       # منطق المصادقة
│   ├── teamController.js       # إدارة الفريق
│   ├── projectController.js    # إدارة المشاريع
│   └── contactController.js    # نظام التواصل
├── middleware/
│   ├── auth.js               # وسيط المصادقة
│   ├── security.js             # وسائط الأمان
│   └── errorHandler.js         # معالجة الأخطاء
├── models/
│   ├── User.js
│   ├── TeamMember.js
│   ├── Project.js
│   └── Contact.js
├── routes/
│   ├── authRoutes.js
│   ├── teamRoutes.js
│   ├── projectRoutes.js
│   └── contactRoutes.js
├── scripts/
│   └── seedData.js             # بذر البيانات التجريبية
├── server.js                   # نقطة الدخول الرئيسية
├── .env.example
└── package.json
```

### التثبيت والإعداد

#### المتطلبات

- Node.js ≥ 16
- MongoDB (محلي أو Atlas)
- npm ≥ 8

#### 1. استنساخ المشروع وتثبيت الحزم

```bash
git clone https://github.com/your-username/versionx-backend.git
cd versionx-backend
npm install
```

#### 2. إعداد متغيرات البيئة

```bash
cp .env.example .env
```

```env
# الخادم
PORT=5000
NODE_ENV=development

# قاعدة البيانات
MONGODB_URI=mongodb://localhost:27017/versionx

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
JWT_COOKIE_EXPIRE=7

# البريد الإلكتروني
EMAIL_FROM=noreply@versionx.com
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Cloudinary (رفع الصور)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# الإدارة والواجهة الأمامية
ADMIN_EMAIL=admin@versionx.com
ADMIN_PASSWORD=your-secure-password
FRONTEND_URL=http://localhost:3000
```

> **تنبيه هام للأمان:**
> - لا ترفع ملف `.env` إلى GitHub أبدًا.
> - `.env.example` هو قالب آمن بدون أسرار حقيقية.
> - في الإنتاج، تُمرر المتغيرات الحساسة عبر environment variables على الخادم أو CI/CD secrets فقط.
> - لا تضع أبدًا كلمات المرور أو مفاتيح API داخل الكود المصدري.

#### 3. تهيئة قاعدة البيانات

```bash
npm run seed
# أو: node scripts/seedData.js -i
```

#### 4. تشغيل الخادم

```bash
# بيئة التطوير
npm run dev

# بيئة الإنتاج
npm start
```

الخادم يعمل افتراضياً على: `http://localhost:5000`

### نقاط النهاية (API Endpoints)

#### المصادقة — `/api/auth`

| Method | Endpoint | الوصف | الصلاحية |
|--------|----------|--------|----------|
| `POST` | `/register` | تسجيل مستخدم جديد | عام |
| `POST` | `/login` | تسجيل الدخول | عام |
| `POST` | `/logout` | تسجيل الخروج | مستخدم |
| `GET` | `/me` | بيانات المستخدم الحالي | مستخدم |
| `PUT` | `/updatedetails` | تحديث الملف الشخصي | مستخدم |
| `PUT` | `/updatepassword` | تغيير كلمة المرور | مستخدم |
| `GET` | `/status` | التحقق من حالة الجلسة | عام |

#### الفريق — `/api/team`

| Method | Endpoint | الوصف | الصلاحية |
|--------|----------|--------|----------|
| `GET` | `/` | جلب جميع الأعضاء | عام |
| `GET` | `/:id` | جلب عضو واحد | عام |
| `GET` | `/role/:role` | جلب حسب الدور | عام |
| `POST` | `/` | إضافة عضو | Admin |
| `PUT` | `/:id` | تحديث عضو | Admin |
| `DELETE` | `/:id` | حذف عضو | Admin |

#### المشاريع — `/api/projects`

| Method | Endpoint | الوصف | الصلاحية |
|--------|----------|--------|----------|
| `GET` | `/` | جلب جميع المشاريع | عام |
| `GET` | `/featured` | المشاريع المميزة | عام |
| `GET` | `/category/:category` | جلب حسب التصنيف | عام |
| `GET` | `/:id` | جلب مشروع واحد | عام |
| `POST` | `/` | إنشاء مشروع | Admin |
| `PUT` | `/:id` | تحديث مشروع | Admin |
| `DELETE` | `/:id` | حذف مشروع | Admin |

#### التواصل — `/api/contact`

| Method | Endpoint | الوصف | الصلاحية |
|--------|----------|--------|----------|
| `POST` | `/` | إرسال رسالة | عام |
| `GET` | `/` | جلب جميع الرسائل | Admin |
| `GET` | `/:id` | جلب رسالة واحدة | Admin |
| `PUT` | `/:id/status` | تحديث الحالة | Admin |
| `POST` | `/:id/notes` | إضافة ملاحظة داخلية | Admin |

#### فحص الصحة

```http
GET /health
```

```json
{
  "success": true,
  "message": "Server is running successfully",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development",
  "uptime": 3600
}
```

### الأمان

| الإجراء | التفاصيل |
|---------|----------|
| Rate Limiting | API عام: 100 طلب / 15 دقيقة · Auth: 5 / 15 دقيقة · Contact: 3 / ساعة |
| كلمات المرور | bcrypt بتكلفة 12 |
| الحماية | Helmet · CORS · XSS · NoSQL Sanitize · HPP |
| التحقق | express-validator على جميع المدخلات |

### الأوامر المتاحة

```bash
npm run dev      # تشغيل مع nodemon
npm start        # تشغيل الإنتاج
npm test         # تشغيل الاختبارات
npm run seed     # بذر البيانات
npm run create-admin   # إنشاء مستخدم أدمن من .env
node scripts/seedData.js -d   # حذف جميع البيانات
```

### النشر بواسطة Docker

#### المتطلبات

- Docker & Docker Compose مثبتة على الخادم
-域名 (Domain)指向 الخادم (للإنتاج)
- MongoDB Atlas (موصى به للإنتاج) أو الاتصال بحاوية MongoDB داخل Docker

#### ملفات البيئة

| الملف | الغرض | هل يرفع إلى GitHub |
|-------|-------|--------------------|
| `.env.example` | قالب آمن بدون أسرار | نعم |
| `.env.production.example` | قالب الإنتاج بدون أسرار | نعم |
| `.env` | البيئة المحلية (يُنسخ من `.env.example`) | لا (في `.gitignore`) |
| `.env.production` | أسرار الإنتاج على السيرفر | لا (في `.gitignore`) |

#### متغيرات البيئة المطلوبة (للإنتاج)

| المتغير | الوصف | إجباري |
|---------|-------|--------|
| `NODE_ENV` | `production` | نعم |
| `PORT` | `5000` | نعم |
| `MONGODB_URI` | رابط MongoDB (راجع قسم MongoDB URI) | نعم |
| `JWT_SECRET` | مفتاح JWT (≥ 32 حرفًا عشوائيًا) | نعم |
| `JWT_EXPIRE` | `7d` | نعم |
| `FRONTEND_URL` | رابط الواجهة الأمامية (مثلاً `https://example.com`) | نعم |
| `RATE_LIMIT_WINDOW_MS` | `900000` (15 دقيقة) | لا |
| `RATE_LIMIT_MAX` | أقصى عدد طلبات لكل IP (افتراضي: 100) | لا |
| `ADMIN_EMAIL` | بريد الأدمن لسكربت create-admin | لا |
| `ADMIN_PASSWORD` | كلمة مرور الأدمن لسكربت create-admin | لا |
| `EMAIL_HOST` | SMTP host للإيميلات | لا |
| `EMAIL_PORT` | SMTP port (`587`) | لا |
| `EMAIL_USER` | SMTP username | لا |
| `EMAIL_PASS` | SMTP password | لا |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary اسم الـ | لا |
| `CLOUDINARY_API_KEY` | Cloudinary مفتاح | لا |
| `CLOUDINARY_API_SECRET` | Cloudinary سر الـ | لا |

> **هام جدًا:** لا تضع أسرار الإنتاج أبدًا في `.env.example` أو داخل الكود أو في Docker image. الأسرار توضع فقط في `.env.production` على السيرفر أو في CI/CD secrets.

#### طريقة تشغيل Docker (خطوة بخطوة)

##### 1. جهّز ملف `.env.production` على السيرفر

```bash
cp .env.production.example .env.production
nano .env.production   # عدّل كل القيم بأسرارك الحقيقية
```

##### 2. ابنِ وشغّل الحاويات

للتشغيل مع MongoDB مدمج (self-hosted VPS):
```bash
docker compose --profile selfhosted up -d
```

للتشغيل بدون MongoDB (Coolify أو Atlas):
```bash
docker compose up -d
```

##### 3. تأكد أن الحاويات تعمل

```bash
docker compose ps
docker compose logs -f backend
```

##### 4. اختبر الـ health check

```bash
curl http://localhost:5000/health
```

##### 5. أنشئ مستخدم أدمن

```bash
docker compose --env-file .env.production exec backend npm run create-admin
```

> ⚠️  بعد الإنشاء، سجّل الدخول وغيّر كلمة مرور الأدمن فورًا.

#### أوامر Docker المساعدة

> ⚠️  يمكن تمرير المتغيرات بثلاث طرق:
> 1. ملف `.env` في نفس المجلد (Docker Compose يقرؤه تلقائيًا)
> 2. `--env-file .env.production` (ملف صريح)
> 3. Environment variables من Coolify أو السيرفر مباشرة

```bash
# ── الطريقة 1: استخدام .env المرفوع (auto-detected) ──
cp .env.production.example .env    # أو أنشئه من Coolify
docker compose up -d               # Docker يقرأ .env تلقائيًا

# ── الطريقة 2: استخدام --env-file ──
docker compose --env-file .env.production build
docker compose --env-file .env.production up -d

# ── أوامر عامة ──
docker compose down                         # إيقاف الحاويات
docker compose ps                           # عرض حالة الحاويات
docker compose logs -f backend              # عرض سجلات الباك إند
docker compose restart backend              # إعادة تشغيل الباك إند
docker compose exec backend npm run create-admin   # إنشاء أدمن
```

#### رفع على VPS (نشر احترافي)

1. **جهّز السيرفر:**
   ```bash
   ssh root@your-server
   apt update && apt upgrade -y
   apt install docker.io docker-compose-plugin -y
   ```

2. **انسخ المشروع:**
   ```bash
   git clone https://github.com/your-username/versionx-backend.git
   cd versionx-backend
   ```

3. **جهّز ملفات البيئة:**
   ```bash
   cp .env.production.example .env.production
   nano .env.production
   ```
   املأ جميع القيم المطلوبة (MONGODB_URI, JWT_SECRET, FRONTEND_URL, إلخ).

4. **جهّز MongoDB credentials (للتشغيل مع MongoDB مدمج فقط):**
   ```bash
   echo "MONGO_ROOT_USERNAME=backend_user" >> .env
   echo "MONGO_ROOT_PASSWORD=$(openssl rand -base64 32)" >> .env
   echo "MONGODB_URI=mongodb://backend_user:YOUR_PASSWORD@mongo:27017/versionx?authSource=admin" >> .env
   ```

5. **ابنِ وشغّل:**
   ```bash
   # مع MongoDB مدمج (self-hosted)
   docker compose --profile selfhosted up -d --build

   # أو بدون MongoDB (إذا كنت تستخدم Coolify أو Atlas)
   docker compose up -d --build
   ```

6. **أعد توجيه النطاق (Reverse Proxy):**
   استخدم Nginx أو Caddy أو Traefik لعكس proxy من المنفذ 5000 إلى دومينك مع HTTPS.

7. **أنشئ الأدمن:**
   ```bash
   docker compose --env-file .env.production exec backend npm run create-admin
   ```

#### إعداد MongoDB داخل Docker

`docker-compose.yml` يتضمن خدمة MongoDB لكنها مشروطة بـ **profile** (`selfhosted`). لا تُشغّل إلا إذا أردت MongoDB داخل Docker.

للتشغيل مع MongoDB مدمج:
```bash
docker compose --profile selfhosted up -d
```

الخدمة توفر:

- **Username**: من متغير `MONGO_ROOT_USERNAME` (افتراضي: `root`)
- **Password**: من متغير `MONGO_ROOT_PASSWORD` (افتراضي: `changeme`)
- **Database**: من متغير `MONGO_INITDB_DATABASE` (افتراضي: `versionx`)
- **Volume**: `mongo-data` لحفظ البيانات بشكل دائم
- **Port**: غير مفتوح للعالم الخارجي (internal network فقط)

لتعيين هذه المتغيرات، أنشئ ملف `.env` بجانب `docker-compose.yml`:

```bash
echo "MONGO_ROOT_USERNAME=backend_user" >> .env
echo "MONGO_ROOT_PASSWORD=$(openssl rand -base64 32)" >> .env
echo "MONGODB_URI=mongodb://backend_user:YOUR_PASSWORD@mongo:27017/versionx?authSource=admin" >> .env
```

> ملاحظة: Docker Compose يقرأ متغيرات من ملف `.env` تلقائيًا.

#### 🚀 Coolify Deployment Notes

عند الرفع على **Coolify**:

1. **لا ترفع `.env` أو `.env.production` إلى GitHub.** Coolify يقرأ المتغيرات من واجهته.
2. **Environment Variables** تضاف داخل Coolify Dashboard (Settings → Environment Variables).
3. **MONGODB_URI** يأخذ القيمة من Coolify service (مثل MongoDB service) أو من Atlas.
4. **لا تشغّل MongoDB service في docker-compose** — Coolify إما يوفر MongoDB كخدمة خارجية أو تستخدم Atlas.
5. **أمر التشغيل في Coolify:** فقط `docker compose up -d` (بدون `--profile`). MongoDB service معطل افتراضيًا.

**المتغيرات المطلوب إضافتها في Coolify:**

| المتغير | مثال |
|---------|-------|
| `NODE_ENV` | `production` |
| `PORT` | `5000` |
| `MONGODB_URI` | `mongodb://USER:PASS@HOST:27017/DB?directConnection=true&authSource=admin` |
| `JWT_SECRET` | `32-64 character random string` |
| `JWT_EXPIRE` | `7d` |
| `JWT_COOKIE_EXPIRE` | `7` |
| `FRONTEND_URL` | `https://your-frontend-domain.com` |
| `RATE_LIMIT_WINDOW_MS` | `900000` |
| `RATE_LIMIT_MAX` | `100` |
| `ADMIN_EMAIL` | `admin@your-domain.com` |
| `ADMIN_PASSWORD` | `your-secure-admin-password` |
| `EMAIL_HOST` | `smtp.gmail.com` |
| `EMAIL_PORT` | `587` |
| `EMAIL_USER` | `your-email@gmail.com` |
| `EMAIL_PASS` | `your-app-password` |
| `CLOUDINARY_CLOUD_NAME` | `your-cloud-name` |
| `CLOUDINARY_API_KEY` | `your-api-key` |
| `CLOUDINARY_API_SECRET` | `your-api-secret` |

**بعد أول تشغيل، أنشئ الأدمن يدويًا:**
- من Coolify Terminal: `docker exec -it versionx-backend npm run create-admin`
- أو من واجهة Coolify → Services → backend → Execute Command

> ⚠️  غيّر كلمة مرور الأدمن فورًا بعد الإنشاء.

---

#### ملاحظات هامة عن MONGODB_URI

| السياق | القيمة الصحيحة |
|---------|---------------|
| **تطوير محلي** | `mongodb://localhost:27017/versionx` |
| **Docker self-hosted (مع MongoDB مدمج)** | `mongodb://USER:PASSWORD@mongo:27017/DB_NAME?authSource=admin` |
| **Coolify (قاعدة بيانات خارجية)** | `mongodb://USER:PASSWORD@COOLIFY_DB_HOST:27017/DB_NAME?directConnection=true&authSource=admin` |
| **MongoDB Atlas** | `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/DB_NAME?retryWrites=true&w=majority` |

**لماذا `mongo` وليس `localhost`؟**

- داخل Docker، كل service له hostname يساوي اسم الـ service.
- `mongo` هو اسم service MongoDB في `docker-compose.yml`.
- `localhost` داخل حاوية backend يشير إلى الحاوية نفسها، وليس إلى حاوية MongoDB.
- لذلك داخل Docker self-hosted، استخدم `mongo` كـ hostname وليس `localhost`.
- في Coolify مع قاعدة بيانات خارجية، استخدم hostname الذي يوفره Coolify (وليس `mongo` وليس `localhost`).

#### إنشاء أدمن يدويًا

السكربت `scripts/createAdmin.js` يقرأ `ADMIN_EMAIL` و `ADMIN_PASSWORD` من البيئة:

```bash
# محليًا
npm run create-admin

# داخل Docker
docker compose --env-file .env.production exec backend npm run create-admin
```

> ⚠️  بعد الإنشاء، غيّر كلمة المرور فورًا من واجهة المستخدم.

#### ملاحظات أمان

- ✅ `.env` و `.env.production` مستبعدان من Git عبر `.gitignore`
- ✅ Docker image لا يحتوي على `.env` (مستبعد بـ `.dockerignore`)
- ✅ الحاوية تعمل كمستخدم `node` (وليس root)
- ✅ `node_modules` لا تنسخ إلى Docker image (تُبنى داخل الحاوية)
- ✅ منفذ MongoDB مربوط على `127.0.0.1` فقط (ليس للعالم الخارجي)
- ✅ Stack trace لا يظهر للمستخدم في الإنتاج
- ✅ CORS يسمح فقط بـ `FRONTEND_URL` في الإنتاج
- ✅ Rate limit مقروء من env variables
- ✅ JWT_SECRET إجباري ويجب أن ≥ 32 حرفًا في الإنتاج
- ✅ Admin password غير hardcoded (يُقرأ من env)

#### النسخ الاحتياطي (Backup)

```bash
# Backup يدوي
docker exec versionx-mongo mongodump \
  --username "$MONGO_ROOT_USERNAME" \
  --password "$MONGO_ROOT_PASSWORD" \
  --authenticationDatabase admin \
  --out /backup/$(date +%Y-%m-%d)

# نسخ الـ backup إلى جهاز آخر (من السيرفر)
scp -r root@your-server:/backup/2026-01-01 ./local-backup/
```

> ⚠️  الـ backup يجب نسخه خارج السيرفر (إلى S3 أو Google Drive أو سيرفر آخر) لأن الحاوية أو السيرفر نفسه قد يتعطل.

---

### ✅ Final Production Deployment Checklist

- [ ] تأكد أن `.env` لم يُرفع إلى Git (`git check-ignore .env` يرجع المسار)
- [ ] إذا تم رفع `.env` سابقًا إلى Git، غيّر كل الأسرار فورًا في كل الخدمات
- [ ] أنشئ `.env.production` على السيرفر فقط (وليس في Git أو Docker image)
- [ ] استخدم `JWT_SECRET` بطول 32–64 حرفًا عشوائيًا
- [ ] `NODE_ENV=production`
- [ ] `FRONTEND_URL` هو دومين الواجهة الحقيقي (مع `https://`)
- [ ] داخل Docker، `MONGODB_URI` يستخدم `mongo` كـ hostname (وليس `localhost`)
- [ ] منفذ MongoDB غير مفتوح للإنترنت (تمت إزالته من `docker-compose.yml`)
- [ ] لا تشغّل `npm run seed` في production أبدًا (السكربت ممنوع في production)
- [ ] شغّل `create-admin` يدويًا فقط عبر `docker compose exec`
- [ ] غيّر كلمة مرور الأدمن بعد الإنشاء
- [ ] استخدم Reverse Proxy مع HTTPS (Nginx, Caddy, Traefik)
- [ ] جهّز Backup دوري لـ MongoDB وانسخه خارج السيرفر
- [ ] راقب logs بعد التشغيل: `docker compose logs -f backend`
- [ ] اختبر `/health` endpoint: `curl http://localhost:5000/health`
- [ ] اختبر CORS من المتصفح (تأكد أن FRONTEND_URL يسمح بالوصول)

---



## 🇬🇧 English

### Overview

**VersionX Backend API** is a production-ready REST API built with **Node.js**, **Express**, and **MongoDB**. It powers the VersionX corporate website with team management, project portfolio, contact forms, and a secure admin panel — with full **Arabic/English** bilingual support.

### Key Features

| Area | Description |
|------|-------------|
| **Auth & Authorization** | JWT, role-based access (Admin/User), bcrypt hashing |
| **Team Management** | Full CRUD, bilingual data, skills & social links |
| **Project Portfolio** | Categories, image galleries, featured projects, view statistics |
| **Contact System** | Form submission, spam detection, email notifications, status & priority tracking |
| **Security** | Helmet, CORS, XSS protection, NoSQL injection prevention, rate limiting |
| **Performance** | Response compression, `/health` endpoint for monitoring |

### Tech Stack

```
Node.js · Express.js · MongoDB · Mongoose · JWT · bcryptjs
Nodemailer · Cloudinary · Helmet · express-rate-limit · Morgan
express-validator · express-mongo-sanitize · Jest · Supertest
```

### Project Structure

```
backend/
├── config/
│   └── database.js           # MongoDB connection
├── controllers/
│   ├── authController.js       # Authentication logic
│   ├── teamController.js       # Team management
│   ├── projectController.js    # Project management
│   └── contactController.js    # Contact system
├── middleware/
│   ├── auth.js               # Auth middleware
│   ├── security.js             # Security middleware
│   └── errorHandler.js         # Error handling
├── models/
│   ├── User.js
│   ├── TeamMember.js
│   ├── Project.js
│   └── Contact.js
├── routes/
│   ├── authRoutes.js
│   ├── teamRoutes.js
│   ├── projectRoutes.js
│   └── contactRoutes.js
├── scripts/
│   └── seedData.js             # Database seeding
├── server.js                   # Application entry point
├── .env.example
└── package.json
```

### Installation & Setup

#### Prerequisites

- Node.js ≥ 16
- MongoDB (local or Atlas)
- npm ≥ 8

#### 1. Clone & Install

```bash
git clone https://github.com/your-username/versionx-backend.git
cd versionx-backend
npm install
```

#### 2. Environment Configuration

```bash
cp .env.example .env
```

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/versionx

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
JWT_COOKIE_EXPIRE=7

# Email
EMAIL_FROM=noreply@versionx.com
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Cloudinary (image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Admin & Frontend
ADMIN_EMAIL=admin@versionx.com
ADMIN_PASSWORD=your-secure-password
FRONTEND_URL=http://localhost:3000
```

> **Security Warning:**
> - Never commit `.env` to version control.
> - `.env.example` is a safe template with no real secrets.
> - In production, pass sensitive variables via server environment variables or CI/CD secrets only.
> - Never hardcode passwords or API keys in source code.

#### 3. Database Setup

```bash
npm run seed
# or: node scripts/seedData.js -i
```

#### 4. Run the Server

```bash
# Development
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:5000`

### API Endpoints

#### Authentication — `/api/auth`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/register` | Register new user | Public |
| `POST` | `/login` | User login | Public |
| `POST` | `/logout` | User logout | Private |
| `GET` | `/me` | Get current user | Private |
| `PUT` | `/updatedetails` | Update profile | Private |
| `PUT` | `/updatepassword` | Change password | Private |
| `GET` | `/status` | Check auth status | Public |

#### Team — `/api/team`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/` | Get all members | Public |
| `GET` | `/:id` | Get single member | Public |
| `GET` | `/role/:role` | Get by role | Public |
| `POST` | `/` | Create member | Admin |
| `PUT` | `/:id` | Update member | Admin |
| `DELETE` | `/:id` | Delete member | Admin |

#### Projects — `/api/projects`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/` | Get all projects | Public |
| `GET` | `/featured` | Featured projects | Public |
| `GET` | `/category/:category` | Get by category | Public |
| `GET` | `/:id` | Get single project | Public |
| `POST` | `/` | Create project | Admin |
| `PUT` | `/:id` | Update project | Admin |
| `DELETE` | `/:id` | Delete project | Admin |

#### Contact — `/api/contact`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/` | Submit message | Public |
| `GET` | `/` | Get all messages | Admin |
| `GET` | `/:id` | Get single message | Admin |
| `PUT` | `/:id/status` | Update status | Admin |
| `POST` | `/:id/notes` | Add internal note | Admin |

#### Health Check

```http
GET /health
```

```json
{
  "success": true,
  "message": "Server is running successfully",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development",
  "uptime": 3600
}
```

### Security

| Measure | Details |
|---------|---------|
| Rate Limiting | General API: 100 req / 15 min · Auth: 5 / 15 min · Contact: 3 / hour |
| Passwords | bcrypt with cost factor 12 |
| Protection | Helmet · CORS · XSS · NoSQL Sanitize · HPP |
| Validation | express-validator on all inputs |

### Available Scripts

```bash
npm run dev      # Start with nodemon
npm start        # Production mode
npm test         # Run tests
npm run seed     # Seed database
npm run create-admin   # Create admin user from .env
node scripts/seedData.js -d   # Delete all data
```

### Deployment with Docker

#### Prerequisites

- Docker & Docker Compose installed on your server
- A domain pointing to your server (for production)
- MongoDB Atlas (recommended) or Docker MongoDB container

#### Environment Files

| File | Purpose | Tracked in Git |
|------|---------|----------------|
| `.env.example` | Safe template for local dev | Yes |
| `.env.production.example` | Safe template for production | Yes |
| `.env` | Local dev secrets (copy from `.env.example`) | No (in `.gitignore`) |
| `.env.production` | Production secrets on the server | No (in `.gitignore`) |

#### Required Environment Variables (Production)

| Variable | Description | Required |
|---------|-------------|----------|
| `NODE_ENV` | `production` | Yes |
| `PORT` | `5000` | Yes |
| `MONGODB_URI` | MongoDB connection string (see URI notes below) | Yes |
| `JWT_SECRET` | JWT secret (≥ 32 random characters) | Yes |
| `JWT_EXPIRE` | `7d` | Yes |
| `FRONTEND_URL` | Frontend URL (e.g. `https://example.com`) | Yes |
| `RATE_LIMIT_WINDOW_MS` | `900000` (15 min) | No |
| `RATE_LIMIT_MAX` | Max requests per IP (default: 100) | No |
| `ADMIN_EMAIL` | Admin email for create-admin script | No |
| `ADMIN_PASSWORD` | Admin password for create-admin script | No |
| `EMAIL_HOST` | SMTP host | No |
| `EMAIL_PORT` | SMTP port (`587`) | No |
| `EMAIL_USER` | SMTP username | No |
| `EMAIL_PASS` | SMTP password | No |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | No |
| `CLOUDINARY_API_KEY` | Cloudinary API key | No |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | No |

> **Important:** Never put real secrets in `.env.example` or within the codebase. Production secrets go only into `.env.production` on the server or CI/CD secrets.

#### Docker Setup (Step by Step)

##### 1. Prepare `.env.production` on the server

```bash
cp .env.production.example .env.production
nano .env.production   # Fill in your real secrets
```

##### 2. Build and start containers

```bash
docker compose --env-file .env.production build
docker compose --env-file .env.production up -d
```

##### 3. Verify containers are running

```bash
docker compose ps
docker compose logs -f backend
```

##### 4. Test the health endpoint

```bash
curl http://localhost:5000/health
```

##### 5. Create an admin user

```bash
docker compose --env-file .env.production exec backend npm run create-admin
```

> ⚠️  After creation, log in and change the admin password immediately.

#### Useful Docker Commands

> ⚠️  Variables can come from:
> 1. A `.env` file (auto-detected by Docker Compose)
> 2. `--env-file` flag
> 3. Coolify or server environment variables (injected directly)

```bash
# ── Method 1: Use .env file (auto-detected) ──
cp .env.production.example .env
docker compose up -d              # Docker reads .env automatically

# ── Method 2: Use --env-file ──
docker compose --env-file .env.production build
docker compose --env-file .env.production up -d

# ── General commands ──
docker compose down                         # Stop containers
docker compose ps                           # List container status
docker compose logs -f backend              # Follow backend logs
docker compose restart backend              # Restart backend
docker compose exec backend npm run create-admin   # Create admin
```

#### VPS Deployment (Docker Compose)

> If using Coolify, skip to the [Coolify Deployment Notes](#coolify-deployment-notes) section below.

1. **Prepare the server:**
   ```bash
   ssh root@your-server
   apt update && apt upgrade -y
   apt install docker.io docker-compose-plugin -y
   ```

2. **Clone the project:**
   ```bash
   git clone https://github.com/your-username/versionx-backend.git
   cd versionx-backend
   ```

3. **Set up environment files:**
   ```bash
   cp .env.production.example .env
   nano .env
   ```
   Fill in all required values (MONGODB_URI, JWT_SECRET, FRONTEND_URL, etc.).

4. **Set MongoDB credentials (for self-hosted MongoDB only):**
   ```bash
   echo "MONGO_ROOT_USERNAME=backend_user" >> .env
   echo "MONGO_ROOT_PASSWORD=$(openssl rand -base64 32)" >> .env
   ```

5. **Build and start (MongoDB profile is included by default):**
   ```bash
   docker compose up -d
   ```

6. **Set up a reverse proxy:**
   Use Nginx, Caddy, or Traefik to proxy from port 5000 to your domain with HTTPS (e.g., via Let's Encrypt).

7. **Create admin:**
   ```bash
   docker compose exec backend npm run create-admin
   ```

> ⚠️  `docker compose` auto-reads variables from a `.env` file, so `--env-file` is not required.

#### Coolify Deployment Notes

If you're deploying with **Coolify**, follow these instructions instead of the VPS manual steps.

**Required Environment Variables (set in Coolify UI):**

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Always `production` | `production` |
| `PORT` | Backend port | `5000` |
| `MONGODB_URI` | Full MongoDB connection string | `mongodb://user:pass@host:27017/versionx?authSource=admin` |
| `JWT_SECRET` | 32–64 random characters | `openssl rand -base64 48` |
| `JWT_EXPIRE` | Token expiry | `7d` |
| `FRONTEND_URL` | Frontend domain with protocol | `https://your-frontend.com` |

**Deployment Steps:**

1. In Coolify, create a new **Docker Compose** resource (not a single service)
2. Point it to your Git repository
3. Set the **Compose file path** to `docker-compose.yml`
4. Add the 6 required environment variables above
5. Set **Build pack** to `dockercompose`
6. Deploy

**Important Notes for Coolify:**

- The MongoDB service in `docker-compose.yml` has `profiles: [selfhosted]`, so it will **not** start automatically in Coolify (you must provide your own MongoDB — e.g., Coolify's database service or MongoDB Atlas)
- Coolify injects environment variables directly, so `env_file` is not needed
- If using a Coolify database service or external MongoDB, set `MONGODB_URI` to that service's connection string
- The backend service's image will be built from the `Dockerfile` in the repository

#### MongoDB Docker Setup (Self-Hosted)

The MongoDB service in `docker-compose.yml` is under `profiles: [selfhosted]`. It only runs when explicitly included.

To start MongoDB alongside the backend:

```bash
docker compose --profile selfhosted up -d
```

The container is created with:

- **Username**: from `MONGO_ROOT_USERNAME` env variable
- **Password**: from `MONGO_ROOT_PASSWORD` env variable
- **Database**: `versionx_production` (default)
- **Volume**: `mongo-data` for persistent storage
- **Port**: internal Docker network only (not exposed to the internet)

To set these, create a `.env` file:

```bash
echo "MONGO_ROOT_USERNAME=backend_user" >> .env
echo "MONGO_ROOT_PASSWORD=$(openssl rand -base64 48)" >> .env
```

> Note: Docker Compose automatically reads variables from a `.env` file in the same directory.

#### MongoDB URI Notes

| Context | Correct Value |
|---------|---------------|
| **Local development** | `mongodb://localhost:27017/versionx` |
| **Docker (MongoDB in container, self-hosted)** | `mongodb://backend_user:PASSWORD@mongo:27017/versionx_production?authSource=admin` |
| **Coolify (external DB service)** | Provided by Coolify — use the connection string from Coolify's database service UI |
| **MongoDB Atlas** | `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/versionx?retryWrites=true&w=majority` |

**Why `mongo` instead of `localhost`?**

- Inside Docker, each service gets a hostname matching its service name.
- `mongo` is the MongoDB service name in `docker-compose.yml`.
- `localhost` inside a backend container refers to the container itself, not the MongoDB container.
- So inside Docker, use `mongo` as the hostname, **never** `localhost`.

#### Create Admin Manually

The `scripts/createAdmin.js` script reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from the environment:

```bash
# Locally
npm run create-admin

# Inside Docker
docker compose --env-file .env.production exec backend npm run create-admin
```

> ⚠️  After creation, change the password immediately via the user interface.

#### Security Notes

- ✅ `.env` and `.env.production` are excluded from Git via `.gitignore`
- ✅ Docker image does **not** contain `.env` (excluded via `.dockerignore`)
- ✅ Container runs as `node` user (not root)
- ✅ `node_modules` is not copied into the Docker image (built inside)
- ✅ MongoDB port is bound to `127.0.0.1` only (not exposed to the internet)
- ✅ Stack trace is hidden from users in production
- ✅ CORS allows only `FRONTEND_URL` in production
- ✅ Rate limit is configurable via environment variables
- ✅ `JWT_SECRET` is required and must be ≥ 32 characters in production
- ✅ Admin password is not hardcoded (read from environment)

#### Backup

> ⚠️  Backups must be copied off the server (to S3, Google Drive, or another server). Containers and servers can fail.

**Backup (self-hosted Docker MongoDB):**

```bash
docker exec versionx-mongo mongodump \
  --username "$MONGO_ROOT_USERNAME" \
  --password "$MONGO_ROOT_PASSWORD" \
  --authenticationDatabase admin \
  --out /backup/$(date +%Y-%m-%d)

# Copy backup off the server
scp -r root@your-server:/backup/2026-01-01 ./local-backup/
```

**Backup (external MongoDB — Atlas / Coolify DB):**

Use the provider's native backup tool (e.g., Atlas backup snapshots) or connect with `mongodump` using the full `MONGODB_URI`:

```bash
mongodump --uri="mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/versionx" --out ./backup-$(date +%Y-%m-%d)
```

---

### ✅ Final Production Deployment Checklist

- [ ] Verify `.env` is not tracked in Git (`git check-ignore .env` should return the path)
- [ ] If `.env` was ever committed, rotate **all** secrets immediately
- [ ] Create `.env.production` only on the server (never in Git or Docker image)
- [ ] Use `JWT_SECRET` of 32–64 random characters (not the example value)
- [ ] `NODE_ENV=production`
- [ ] `FRONTEND_URL` is the real frontend domain (with `https://`)
- [ ] If self-hosted Docker: `MONGODB_URI` uses `mongo` as hostname (not `localhost`)
- [ ] If Coolify: `MONGODB_URI` points to Coolify's database service or Atlas (not `mongo`)
- [ ] MongoDB port is **not** exposed to the internet (`ports` removed in `docker-compose.yml`)
- [ ] Never run `npm run seed` in production (the script is blocked in `NODE_ENV=production`)
- [ ] Run `create-admin` manually only via `docker compose exec backend`
- [ ] Change the admin password immediately after creation
- [ ] Set up a reverse proxy with HTTPS (Nginx, Caddy, Traefik) or let Coolify handle it
- [ ] Configure periodic MongoDB backups and copy them off-server
- [ ] Monitor logs after deployment: `docker compose logs -f backend`
- [ ] Test `/health` endpoint: `curl http://localhost:5000/health`
- [ ] Test CORS from the browser (ensure `FRONTEND_URL` is allowed)

---



## 🤝 Contributing / المساهمة

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License / الترخيص

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

**VersionX Team** — Professional Web Development

📧 [info@versionx.com](mailto:info@versionx.com)

</div>
