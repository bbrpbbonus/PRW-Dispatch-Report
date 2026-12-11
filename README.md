<div align="center">

# 🚚 Daily Dispatch Report Dashboard & Automation (v4)

**Zero-Dependency Offline HTML Dashboard สำหรับสรุปข้อมูลการจ่ายสินค้าประจำวัน (Dispatch) รองรับ 2 โรงงาน (PRW แปดริ้ว / บางคล้า),  
เรนเดอร์รายงานภาพความละเอียดสูงครบ 5 รูปแบบ, เก็บฐานประวัติ History แยกอิสระ และส่งเข้า LINE Group แบบ Flex Carousel ในคลิกเดียว**

<p>
  <img src="https://img.shields.io/badge/ZERO--DEPENDENCY-SINGLE%20HTML-0E6B47?style=for-the-badge" alt="Zero-Dependency Single HTML" />
  <img src="https://img.shields.io/badge/OFFLINE--FIRST-BROWSER%20ENGINE-1A2420?style=for-the-badge" alt="Offline-First Browser Engine" />
  <img src="https://img.shields.io/badge/MULTI--PLANT-PRW%20%26%20BANGKLA-1E5A8A?style=for-the-badge" alt="Multi-Plant PRW & Bangkla" />
  <img src="https://img.shields.io/badge/STREAMING%20XLSX-60MB%2B%20IN%20%3C1S-2E8B67?style=for-the-badge" alt="Streaming XLSX Parser" />
</p>
<p>
  <img src="https://img.shields.io/badge/LINE-FLEX%20CAROUSEL%20%2B%20AUTO--SEND-06C755?style=for-the-badge&logo=line&logoColor=white" alt="LINE Flex Carousel + Auto-Send" />
  <img src="https://img.shields.io/badge/PLATFORM-MACOS%20%26%20WINDOWS-C5A059?style=for-the-badge" alt="Platform macOS & Windows" />
</p>

</div>

---

## ✨ จุดเด่นของโปรเจกต์ (Key Highlights)

- ⚡ **Zero-Dependency Standalone HTML** — ไม่ต้องติดตั้ง Node.js, Python หรือ Backend Server แค่ดับเบิลคลิกเปิดไฟล์ `.html` บน Chrome / Edge / Safari (รองรับทั้ง **macOS** และ **Windows**)
- 📦 **High-Speed Streaming `.xlsx` Parser** — อ่านไฟล์ Excel ขนาดใหญ่ (**60MB+ / 35,000+ แถว**) แบบสตรีมในเบราว์เซอร์ภายในไม่ถึง 1 วินาที โดยไม่ค้าง รองรับทั้งไฟล์ชีต `data_คำสั่งซื้อ` เดี่ยวๆ และไฟล์รวมหลายชีต พร้อมระบบกู้ค่าน้ำหนัก/ชั่วโมงอัตโนมัติและดักเคสข้ามปีใหม่
- 🎨 **Executive Visual Reports (2x Retina Canvas)** — เรนเดอร์ตารางและกราฟความละเอียดสูงด้วย **Dual-Plant Design System** แยกธีมสี **PRW แปดริ้ว (Emerald Green)** กับ **บางคล้า (Royal Navy / Purple / Amber)** ชัดเจน 100% พร้อมสเกลแกน Y อัตโนมัติตามข้อมูลจริง:
  - **รูปที่ 1: ตารางสรุปปริมาณการจ่ายสินค้าประจำวัน (ตั้งแต่วันที่ 1 – วันตัดยอด)** — 4 การ์ด KPI ยอดสะสมทั้งเดือน (ครบ `% Chill / Frozen`) + ตารางลอยซ้าย–ขวา ไฮไลต์สีเหลืองอ่อนคั่นสัปดาห์ทุกวันที่ `7, 14, 21, 28`, แถววันล่าสุดสีโทนประจำโรงงาน, แสดงช่องว่างเมื่อค่าเป็น `0` และแสดงทศนิยม `0.1–0.9`
  - **รูปที่ 2: กราฟปริมาณการจ่ายสินค้าประจำวันแยกตามกลุ่มสินค้า (7 วันล่าสุด)** — การ์ด KPI สมดุล 3 ใบ (น้ำหนักเฉลี่ย/วัน, ใบสั่งซื้อเฉลี่ย/วัน, สัดส่วน Chill/Frozen), แท่งซ้อน 3 มิติ (แสดงแถบสีขั้นต่ำ `6 px` + ป้าย `Frozen ≥ 1` ทุกค่า) คู่กับเส้น `ปริมาณใบสั่งซื้อ` และเส้นประค่าเฉลี่ยพร้อมป้าย Tag ชี้บนแกน Y ซ้าย
  - **รูปที่ 3: รายงาน Service Level รวมประจำวัน (7 วันล่าสุด)** — การ์ด KPI 2 ใบ (`% SL สะสม` + คอลัมน์ย่อย `จัดให้ / จ่ายจริง / Diff`), แท่งคู่ 3 มิติ พร้อมเส้น `% Service Level` ตามสเกลแกน Y ขวาจริง และเส้นประเฉลี่ย `% SL` พร้อมป้าย Tag ชี้บนแกน Y ขวา
  - **รูปที่ 4: รายงาน Service Level ตามช่องทางขาย (แยกตามวัน)** — การ์ด KPI 2 ใบ (`จัดให้ / จ่ายจริง / Diff` + `ช่องทางที่ขาดจ่ายมากสุดเป็นตัน`), จัดอันดับช่องทางจากมากไปน้อย คู่กับเส้น `% Service Level` สีเทาเข้ม
  - **รูปที่ 5: รายงานการจ่ายสินค้ารายชั่วโมง (แยกตามวัน + กรองช่องทาง)** — การ์ด KPI 3 ใบ (`น้ำหนักจ่ายรวม`, **`อัตราจ่ายเฉลี่ยต่อชั่วโมง (ตัน/ชม.)`**, `จำนวนรถขนส่งรวม`) พร้อมกราฟแท่งและตารางสรุปด้านล่างครบ 24 ชั่วโมง
- 🏭 **Multi-Plant Support & 1-Click Card Flip (PRW แปดริ้ว & บางคล้า)** — สลับโรงงานได้ทั้งจาก Topbar และปุ่ม **`↻ บางคล้า / PRW`** บนหัวการ์ดทุกรูป (ล็อกตำแหน่ง Scroll เดิม + จำติ๊กเลือกรูปไว้ครบ) แยกฐาน `History`, โทนสี, ชื่อหัวข้อรายงาน และชื่อไฟล์ Export อิสระ 100%
- 💾 **Safe Startup + History Snapshot & Auto-Save** — เปิดหน้าเว็บเป็นหน้าว่างเสมอเพื่อกันเผลอส่งข้อมูลเมื่อวาน พร้อมปุ่ม **`📂 เปิดดูข้อมูลล่าสุดจาก History`** และแถบแจ้งเตือนพร้อมปุ่ม **`✕ ปิดหน้าดู History`** บันทึกฐานประวัติแบบบีบอัดแยกตามโรงงาน (~40 KB) พร้อม `Auto-Save` และ `Export / Import .json`
- 📲 **LINE Flex Carousel, 2-Row Topbar & Default Room Presets** — จัดแถบปุ่ม 2 แถวแยกปุ่ม Action หลักกับกล่อง `💬 ตัวเลือกก่อนส่ง LINE` (`ห้องปลายทาง` + `Carousel / แยกทีละรูป`) ชัดเจน พร้อม **Multi-Select Checkbox Dropdown** ซิงก์ 2 ทาง และปุ่ม **`📋 Copy รูป`** ลง Clipboard ใน 1 คลิก

---

## 🧭 สถาปัตยกรรมและขั้นตอนการทำงาน (Architecture)

```mermaid
flowchart LR
    A["📄 Excel (.xlsx)<br/>data_คำสั่งซื้อ"] --> B["⚡ Streaming ZIP & XML Parser<br/>(Zero-Dependency in Browser)"]
    B --> C["💾 History Merge Engine<br/>(Overlay + Auto-Save JSON)"]
    H["🗂️ Local History<br/>(localStorage / .json)"] --> C
    C --> D["🎨 2x Retina Canvas Renderer<br/>(Reports 1–5)"]
    D --> E["📋 Copy to Clipboard"]
    D --> F["📦 Export PNG / JPG / ZIP"]
    D --> G["💬 LINE Messaging API<br/>(Flex Carousel / Images)"]
```

---

## 🗂️ ประวัติการพัฒนาเวอร์ชัน (Version Roadmap)

| เวอร์ชัน | ไฟล์ | ความสามารถที่เพิ่มเข้ามา |
|---|---|---|
| **v1** | `PRW_Dispatch_Report.html` | Streaming `.xlsx` Parser, สร้างรายงานครบ 5 รูป (รูป 1–3 รวม 7 วันล่าสุด / รูป 4–5 แยกตามวัน), ระบบดัก/กู้ค่าสูตรพังและข้ามปี, Export PNG/JPG/ZIP, ส่ง LINE อัตโนมัติ |
| **v2** | `PRW_Dispatch_Report_v2.html` | เพิ่มระบบ **History Snapshot** (`localStorage` + `.json`), รองรับ **LINE Flex Carousel** พร้อมตัวเลือกสลับโหมดบน Topbar, ปรับรูปที่ 1 เป็นการ์ดลอยซ้าย–ขวา, แยกโทนสีกราฟ 3–5 และขยายสเกลแท่งกราฟ |
| **v3** | `PRW_Dispatch_Report_v3.html` | เพิ่มปุ่ม **`📋 Copy รูป`** ลง Clipboard, **Dropdown ติ๊กเลือกรูป** ที่จะส่ง LINE/Export, **ตั้งห้อง LINE Default & สลับหลายห้อง**, **Auto-Save History**, กรอบ 3 มิติครบทุกกราฟ และปรับสีไฮไลต์วันล่าสุดเต็มบรรทัด |
| **v4 (แนะนำ)** | `PRW_Dispatch_Report_v4.html` | รองรับ **2 โรงงาน (PRW แปดริ้ว / บางคล้า)** แยกธีมสี (Emerald vs Royal Navy/Purple/Amber) และ History อิสระ 100%, ปุ่มสลับโรงงาน **`↻`** บนหัวการ์ดทุกรูป, Topbar 2 แถว, เปิดหน้าว่างแบบปลอดภัยพร้อมปุ่มเปิด–ปิดดู History, ตารางรูป 1 เริ่มวันที่ 1 + ไฮไลต์สัปดาห์ (`7/14/21/28`) + ช่องว่างค่า `0` / ทศนิยม `0.1–0.9`, ปรับ KPI การ์ดสมดุลครบ 5 รูป, เส้น `% SL` แกนขวาจริง + ป้าย Tag ค่าเฉลี่ยบนแกน Y และสเกลแกน Y อัตโนมัติ |

---

## 🚀 วิธีใช้งาน (Quick Start)

1. ดาวน์โหลดและดับเบิลคลิกเปิดไฟล์ **`PRW_Dispatch_Report_v4.html`** ด้วย Chrome / Microsoft Edge / Safari
2. เลือกโรงงานที่ต้องการ (**`PRW (แปดริ้ว)`** หรือ **`บางคล้า`**) จากแถบด้านบน
3. ลากไฟล์ `data_คำสั่งซื้อ (.xlsx)` มาวางในกรอบอัปโหลด *(รองรับทั้งโหมด Replace และ Append หรือกด **`📂 เปิดดูข้อมูลล่าสุดจาก History`** หากต้องการดูย้อนหลังโดยไม่อัปไฟล์ใหม่)*
4. เลือกช่วงวันที่, กดสลับเทียบ 2 โรงงานด้วยปุ่ม **`↻`** บนหัวการ์ด หรือติ๊กรูปที่ต้องการจาก Dropdown แล้วกด **`📋 Copy รูป`**, **`Export PNG / JPG`** หรือ **`ส่งเข้า LINE`** ได้ทันที

---

## 💬 การตั้งค่าส่งเข้า LINE (Google Apps Script Relay)

1. นำไฟล์ **`LINE_Relay_AppsScript_v2.gs`** ไปวางใน [Google Apps Script](https://script.google.com/) และใส่ค่า `CONFIG` ของคุณ (`LINE_CHANNEL_ACCESS_TOKEN`, `SHARED_SECRET`, `DEFAULT_TARGET_ID`)
2. กด **Deploy → New deployment (หรือ Manage deployments → New version) → Web app** (`Execute as: Me`, `Who has access: Anyone`)
3. นำ Web App URL (`/exec`) มาใส่ในปุ่ม **`ตั้งค่า LINE`** บนหน้าเว็บ และเพิ่มรายการห้อง LINE ปลายทาง (เช่น `ห้องเทส`, `ห้องทีมจ่ายสินค้า`) เพื่อสลับเลือกใช้งานจากแถบด้านบนได้ทันที

---

## 🔒 ความปลอดภัยและความเป็นส่วนตัว (Security & Privacy)

- ประมวลผลไฟล์ Excel **ภายในเครื่องของผู้ใช้ 100%** (ไม่ส่งไฟล์ดิบขึ้นเซิร์ฟเวอร์ภายนอก)
- ไม่มี Token, Group ID, รหัสลับ หรือข้อมูลจริงใดๆ เก็บไว้ใน Repository นี้ — ค่าการเชื่อมต่อทั้งหมดถูกจัดเก็บเฉพาะใน `localStorage` บนเบราว์เซอร์ของผู้ใช้เอง
