# AL BASHA – الباشا

منصة المحافظ الإلكترونية والخدمات المالية الرقمية للسوق السوري (USD أساسي، SYP ثانوي)، مبنية بـ **Next.js 15 + TypeScript + Tailwind CSS + Supabase (PostgreSQL / Auth / Realtime / RLS)**.

## الحالة الحالية
- **قاعدة البيانات (Supabase)**: المشروع `al-basha` (`lboprkhldxhkmwqwqecf` — منطقة `eu-central-1`) ومُطبّقة عليه 8 migrations أساسية تشمل:
  - الهوية والمحافظ وأرقام `SU` + 24 رقماً.
  - نظام القيد المزدوج (`ledger_accounts`, `transactions`, `transaction_entries`) ومفاتيح منع التكرار (`idempotency_records`).
  - الخدمات الديناميكية (`service_categories`, `services`, `service_packages`, `service_orders`).
  - صلاحيات الإدارة (`admin_roles`, `admin_permissions`, `admin_users`) و RLS على الجداول الحساسة.
- **الاستضافة (Vercel)**: المشروع `al-basha` (`prj_vT91FiuH3N0GDq6pFI3rLO6nSekw`) ومضبوطة فيه متغيرات البيئة العامة.
- **GitHub**: يتطلب ربط مستودع `alrfah1/al-basha` يدوياً لأن أداة GitHub غير مدعومة في هذه الجلسة.

## التشغيل المحلي
```bash
npm install
cp .env.example .env.local
# أضف NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev
```

## تنبيه قانوني وتشغيلي
النظام يعمل حالياً في وضع **Sandbox / Demo Mode** بدون تحريك أموال حقيقية، لحين استكمال التراخيص القانونية وتكامل مزودي الدفع المعتمدين.
