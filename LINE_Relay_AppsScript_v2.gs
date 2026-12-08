/**
 * LINE_Relay_AppsScript_v2.gs
 * รองรับทั้ง:
 *  - sendMode = "carousel" : ส่งรูปทั้งหมดเป็น LINE Flex Message Carousel (ปัดซ้าย-ขวา ใน 1 ข้อความเดียว, สูงสุด 12 รูป/ข้อความ)
 *  - sendMode = "images"   : ส่งแยกทีละรูปเหมือนเดิม (เข้ากันได้ 100% กับ PRW_Report_Dashboard_v9.html และ PRW_Dispatch_Report.html)
 *
 * วิธีอัปเดตใน Google Apps Script:
 *  1. นำค่า CONFIG เดิมของคุณมาใส่ด้านล่าง (LINE_CHANNEL_ACCESS_TOKEN, SHARED_SECRET, DEFAULT_TARGET_ID, DRIVE_FOLDER_ID)
 *  2. กด Deploy > Manage deployments > แก้ไข (ไอคอนดินสอ) > Version: New version > Deploy
 *     (URL เดิมใช้ต่อได้เลย ไม่ต้องเปลี่ยนในหน้าเว็บ)
 */

const CONFIG = {
  LINE_CHANNEL_ACCESS_TOKEN: "YOUR_LINE_CHANNEL_ACCESS_TOKEN",
  SHARED_SECRET: "YOUR_SHARED_SECRET",
  DEFAULT_TARGET_ID: "", // ใส่ Group ID หรือ User ID ค่าเริ่มต้น (เว้นว่างได้ถ้าส่งมาจากหน้าเว็บ)
  DRIVE_FOLDER_ID: "",   // ใส่ Folder ID ใน Google Drive สำหรับเก็บรูป (เว้นว่าง = สร้างโฟลเดอร์ PRW_LINE_Reports ให้อัตโนมัติ)
};

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    if (CONFIG.SHARED_SECRET && body.secret !== CONFIG.SHARED_SECRET) {
      return jsonOut_({ ok: false, error: "Shared Secret ไม่ถูกต้อง" });
    }

    if (body.action === "upload_image") {
      return jsonOut_(handleUploadImage_(body));
    }
    if (body.action === "upload_xlsx") {
      return jsonOut_(handleUploadXlsx_(body));
    }
    if (body.action === "push_line") {
      return jsonOut_(handlePushLine_(body));
    }
    return jsonOut_({ ok: false, error: "ไม่รู้จัก action: " + body.action });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function getTargetFolder_() {
  if (CONFIG.DRIVE_FOLDER_ID) {
    return DriveApp.getFolderById(CONFIG.DRIVE_FOLDER_ID);
  }
  const it = DriveApp.getFoldersByName("PRW_LINE_Reports");
  if (it.hasNext()) return it.next();
  return DriveApp.createFolder("PRW_LINE_Reports");
}

function handleUploadImage_(body) {
  const bytes = Utilities.base64Decode(body.base64 || "");
  const mime = body.mimeType || "image/jpeg";
  const filename = body.filename || ("report_" + Date.now() + ".jpg");
  const blob = Utilities.newBlob(bytes, mime, filename);
  const folder = getTargetFolder_();
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const fileId = file.getId();
  // ใช้ lh3.googleusercontent.com เพื่อโหลดภาพความละเอียดสูงใน LINE ได้เร็วและไม่ติดหน้า virus scan
  const imageUrl = "https://lh3.googleusercontent.com/d/" + fileId + "=w2000";
  return { ok: true, fileId: fileId, imageUrl: imageUrl };
}

function handleUploadXlsx_(body) {
  const bytes = Utilities.base64Decode(body.base64 || "");
  const mime = body.mimeType || "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  const filename = body.filename || ("report_" + Date.now() + ".xlsx");
  const blob = Utilities.newBlob(bytes, mime, filename);
  const folder = getTargetFolder_();
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const fileId = file.getId();
  return {
    ok: true,
    fileId: fileId,
    downloadUrl: "https://drive.google.com/uc?export=download&id=" + fileId,
    viewUrl: "https://drive.google.com/file/d/" + fileId + "/view",
  };
}

function handlePushLine_(body) {
  const to = (body.targetId || CONFIG.DEFAULT_TARGET_ID || "").trim();
  if (!to) throw new Error("ไม่พบ LINE targetId (Group ID / User ID)");

  const images = (body.images || []).slice().sort(function (a, b) {
    return (a.order || 0) - (b.order || 0);
  });
  const title = body.title || "รายงานสรุปประจำวัน";
  const sendMode = body.sendMode || "images";

  let messages = [];
  if (sendMode === "carousel" && images.length > 0) {
    messages = buildFlexCarouselMessages_(title, images);
  } else {
    for (let i = 0; i < images.length; i++) {
      messages.push({
        type: "image",
        originalContentUrl: images[i].url,
        previewImageUrl: images[i].url,
      });
    }
  }

  // รองรับการ์ดไฟล์ .xlsx เดิมของ v9 ด้วย (ถ้ามีส่งมา)
  if (body.xlsx && (body.xlsx.oneDriveUrl || body.xlsx.downloadUrl || body.xlsx.viewUrl)) {
    const linkUrl = body.xlsx.oneDriveUrl || body.xlsx.viewUrl || body.xlsx.downloadUrl;
    messages.push({
      type: "flex",
      altText: "ดาวน์โหลดไฟล์ " + (body.xlsx.filename || "รายงาน.xlsx"),
      contents: {
        type: "bubble",
        size: "kilo",
        body: {
          type: "box",
          layout: "vertical",
          spacing: "sm",
          contents: [
            { type: "text", text: "ไฟล์รายงาน Excel", size: "xs", color: "#0E6B47", weight: "bold" },
            { type: "text", text: body.xlsx.filename || "รายงาน.xlsx", size: "sm", weight: "bold", wrap: true },
          ],
        },
        footer: {
          type: "box",
          layout: "vertical",
          contents: [
            {
              type: "button",
              style: "primary",
              color: "#0E6B47",
              height: "sm",
              action: { type: "uri", label: "เปิดดูไฟล์รายงาน", uri: linkUrl },
            },
          ],
        },
      },
    });
  }

  // LINE Messaging API จำกัดสูงสุด 5 messages ต่อ 1 push request
  for (let i = 0; i < messages.length; i += 5) {
    const chunk = messages.slice(i, i + 5);
    pushLineBatch_(to, chunk);
  }

  return { ok: true, sentMessages: messages.length, mode: sendMode };
}

/**
 * สร้าง LINE Flex Message Carousel (สูงสุด 12 การ์ดต่อ 1 ข้อความ)
 * ปัดซ้าย-ขวาได้ในแชตเดียว + กดที่รูปหรือปุ่มเพื่อเปิดดูภาพเต็มความละเอียดสูง (HD)
 */
function buildFlexCarouselMessages_(title, images) {
  const total = images.length;
  const flexMessages = [];

  for (let start = 0; start < total; start += 12) {
    const slice = images.slice(start, start + 12);
    const bubbles = slice.map(function (img, idx) {
      const seq = start + idx + 1;
      const caption = img.caption || ("รูปที่ " + seq);
      return {
        type: "bubble",
        size: "mega",
        hero: {
          type: "image",
          url: img.url,
          size: "full",
          aspectRatio: "16:10",
          aspectMode: "fit",
          backgroundColor: "#FFFFFF",
          action: {
            type: "uri",
            label: "ดูรูปเต็ม",
            uri: img.url,
          },
        },
        body: {
          type: "box",
          layout: "vertical",
          spacing: "xs",
          paddingAll: "12px",
          backgroundColor: "#F8FAF9",
          contents: [
            {
              type: "text",
              text: "รูปที่ " + seq + " / " + total,
              size: "xs",
              color: "#0E6B47",
              weight: "bold",
            },
            {
              type: "text",
              text: caption,
              size: "sm",
              weight: "bold",
              color: "#1A2420",
              wrap: true,
            },
          ],
        },
        footer: {
          type: "box",
          layout: "vertical",
          paddingAll: "10px",
          backgroundColor: "#FFFFFF",
          contents: [
            {
              type: "button",
              style: "primary",
              color: "#0E6B47",
              height: "sm",
              action: {
                type: "uri",
                label: "เปิดดูรูปเต็ม (HD)",
                uri: img.url,
              },
            },
          ],
        },
      };
    });

    flexMessages.push({
      type: "flex",
      altText: String(title + " (" + total + " รูป)").slice(0, 400),
      contents: {
        type: "carousel",
        contents: bubbles,
      },
    });
  }

  return flexMessages;
}

function pushLineBatch_(to, messages) {
  const resp = UrlFetchApp.fetch("https://api.line.me/v2/bot/message/push", {
    method: "post",
    contentType: "application/json",
    headers: {
      Authorization: "Bearer " + CONFIG.LINE_CHANNEL_ACCESS_TOKEN,
    },
    payload: JSON.stringify({ to: to, messages: messages }),
    muteHttpExceptions: true,
  });
  const code = resp.getResponseCode();
  if (code < 200 || code >= 300) {
    throw new Error("LINE API Error (" + code + "): " + resp.getContentText());
  }
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
