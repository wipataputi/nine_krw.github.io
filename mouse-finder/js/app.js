const MICE_DATA = [
      { id: "rog-gladius-4-ace", brand: "ASUS ROG", model: "ROG Gladius IV Ace", is2026: true, released: "2026-10", sensor: "ROG AimPoint Pro 65K", sensorTags: ["rog_aimpoint", "paw3955"], shape: "Ergo", hump: "front", length: 127.5, width: 67.7, gripWidth: 61.0, gripEst: true, height: 44.15, weight: 56, weightLabel: "56g", polling: "8,000 Hz", price: 5490, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "รุ่นใหม่ปลายปี 2026 ทรง Ergo เต็มมือสำหรับมือกลาง-ใหญ่ ปรับน้ำหนักถ่วงได้" },
      { id: "rog-harpe-2-ace", brand: "ASUS ROG", model: "ROG Harpe II Ace", is2026: false, released: "2025-07", sensor: "ROG AimPoint Pro 42K", sensorTags: ["rog_aimpoint", "paw3950_all"], shape: "Sym", hump: "mid", length: 126.1, width: 63.9, gripWidth: 59.2, gripEst: false, height: 39.7, weight: 48, weightLabel: "48g", polling: "8,000 Hz", price: 4990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "ยาว 126 มม. เบา 48g เด่นเรื่อง Claw มือกลาง-ใหญ่" },
      { id: "rog-harpe-ace-mini", brand: "ASUS ROG", model: "ROG Harpe Ace Mini", is2026: false, released: "2024-08", sensor: "ROG AimPoint Pro 42K", sensorTags: ["rog_aimpoint", "paw3950_all"], shape: "Sym", hump: "mid", length: 118.2, width: 61.3, gripWidth: 58.0, gripEst: false, height: 40.2, weight: 47, weightLabel: "47g", polling: "8,000 Hz", price: 4290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ไซซ์เล็กโหนกกลางสูงกว่า Mini ทั่วไปเล็กน้อย" },
      { id: "rog-keris-2-ace", brand: "ASUS ROG", model: "ROG Keris II Ace", is2026: false, released: "2024-04", sensor: "ROG AimPoint Pro 42K", sensorTags: ["rog_aimpoint", "paw3950_all"], shape: "Ergo", hump: "front", length: 121.0, width: 67.0, gripWidth: 60.0, gripEst: false, height: 42.0, weight: 54, weightLabel: "54g", polling: "4K / 8K", price: 4490, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: ["Claw"] }, note: "Ergo ขนาดกะทัดรัดพอดีมือกลาง" },
      { id: "zowie-ec1-dw", brand: "BenQ ZOWIE", model: "EC1-DW", is2026: false, released: "2025-07", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 129.4, width: 69.0, gripWidth: 62.2, gripEst: true, height: 42.3, weight: 63, weightLabel: "63g", polling: "4,000 Hz", price: 5490, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "ไซซ์ใหญ่สุดตระกูล EC มือกลางจับได้แค่ Palm" },
      { id: "zowie-ec2-dw", brand: "BenQ ZOWIE", model: "EC2-DW", is2026: false, released: "2025-07", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 123.0, width: 65.0, gripWidth: 58.9, gripEst: false, height: 42.0, weight: 60, weightLabel: "60g", polling: "4,000 Hz", price: 5490, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "มาตรฐานทองคำสำหรับมือกลาง ส่วนมือใหญ่จับได้เฉพาะ Claw" },
      { id: "zowie-ec3-dw", brand: "BenQ ZOWIE", model: "EC3-DW", is2026: false, released: "2025-07", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 118.4, width: 61.3, gripWidth: 59.5, gripEst: false, height: 41.1, weight: 59, weightLabel: "59g", polling: "4,000 Hz", price: 5490, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw"], ml: ["Claw"], l: [] }, note: "สั้น 118.4 มม. มือกลางจับ Palm ไม่เต็ม เหมาะ Claw" },
      { id: "zowie-u2-dw", brand: "BenQ ZOWIE", model: "U2-DW", is2026: false, released: "2025-02", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 123.3, width: 60.0, gripWidth: 55.8, gripEst: true, height: 38.1, weight: 60, weightLabel: "60g", polling: "4,000 Hz", price: 5490, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Claw"], m: ["Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "เอวเว้าลึก ออกแบบมาเพื่อ Claw Grip โดยเฉพาะ" },
      { id: "zowie-fk2-dw", brand: "BenQ ZOWIE", model: "FK2-DW", is2026: false, released: "2024-11", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "flat", length: 125.1, width: 64.9, gripWidth: 58.5, gripEst: false, height: 36.4, weight: 65, weightLabel: "65g", polling: "4,000 Hz", price: 5490, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "โหนกเตี้ยมาก (36.4 มม.) ไม่เหมาะวางเต็มฝ่ามือ (Palm)" },
      { id: "zowie-s2-dw", brand: "BenQ ZOWIE", model: "S2-DW", is2026: false, released: "2025-04", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 120.0, width: 60.9, gripWidth: 57.1, gripEst: false, height: 38.1, weight: 65, weightLabel: "65g", polling: "4,000 Hz", price: 5490, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "ทรงสั้นท้ายรับอุ้งมือสำหรับ Claw มือกลาง" },
      { id: "xtrfy-m64-pro", brand: "CHERRY XTRFY", model: "M64 Pro Wireless", is2026: false, released: "2024-05", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Ergo", hump: "front", length: 119.6, width: 68.0, gripWidth: 58.0, gripEst: false, height: 39.0, weight: 55, weightLabel: "55g", polling: "8,000 Hz", price: 4290, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: ["Claw"] }, note: "Ergo หน้าต่ำ (Low Front) กดนิ้วชี้ถนัด" },
      { id: "xtrfy-m8", brand: "CHERRY XTRFY", model: "M8 Wireless", is2026: false, released: "2022-11", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 118.0, width: 60.5, gripWidth: 56.6, gripEst: false, height: 38.5, weight: 55, weightLabel: "55g", polling: "1,000 Hz", price: 2990, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "หัวเมาส์เตี้ยเป็นเอกลักษณ์" },
      { id: "corsair-sabre-v3-pro", brand: "Corsair", model: "Sabre v3 Pro PureVector Ergo", is2026: true, released: "2026-10", sensor: "Corsair Marksman X", sensorTags: ["custom_pro", "paw3955"], shape: "Ergo", hump: "front", length: 119.0, width: 64.5, gripWidth: 58.2, gripEst: true, height: 41.0, weight: 41, weightLabel: "37–41g", polling: "8,000 Hz", price: 4690, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: [] }, note: "รุ่นใหม่ปลายปี 2026 ทรง Ergo เบา 41g (119×64.5×41 mm) + เทคโนโลยี PureVector ร่วมกับ Aimlabs" },
      { id: "corsair-sabre-v2-pro", brand: "Corsair", model: "Sabre v2 Pro Ultralight", is2026: false, released: "2025-09", sensor: "Corsair Marksman S 33K", sensorTags: ["custom_pro", "paw3950_all"], shape: "Sym", hump: "mid", length: 119.3, width: 62.6, gripWidth: 57.4, gripEst: false, height: 38.2, weight: 36, weightLabel: "36g", polling: "8,000 Hz", price: 3790, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ทรงสมมาตร 36g น้ำหนักเบาพิเศษ" },
      { id: "corsair-m75-air", brand: "Corsair", model: "M75 Air Wireless", is2026: false, released: "2023-10", sensor: "Corsair Marksman 26K", sensorTags: ["custom_pro", "paw3395"], shape: "Sym", hump: "mid", length: 128.0, width: 65.0, gripWidth: 60.0, gripEst: true, height: 41.6, weight: 60, weightLabel: "60g", polling: "1,000 Hz", price: 3290, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "ยาว 128 มม. โหนกสูง 41.6 มม. มือใหญ่จับ Palm ได้" },
      { id: "corsair-scimitar-se", brand: "Corsair", model: "Scimitar Elite Wireless SE", is2026: false, released: "2025-05", sensor: "Corsair Marksman S 33K", sensorTags: ["custom_pro", "paw3950_all"], shape: "Ergo", hump: "front", length: 119.2, width: 73.5, gripWidth: 71.0, gripEst: false, height: 42.2, weight: 114, weightLabel: "114g+", polling: "1,000 Hz", price: 4990, coating: "dry", switchType: "optical", sideButtons: "multi", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm"], l: ["Palm", "Claw"] }, sizeOverride: "l", bulky: true, note: "เมาส์ MMO 12 ปุ่ม กว้างมาก (73.5 มม.) เน้นวางเต็มมือ (Palm)" },
      { id: "egg-op1-v2", brand: "Endgame Gear", model: "OP1 8k v2 / OP1w 4k v2", is2026: false, released: "2025-07", sensor: "PAW3950 (Custom)", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 118.2, width: 60.5, gripWidth: 55.0, gripEst: false, height: 37.2, weight: 50, weightLabel: "50g / 60g", polling: "8K / 4K", price: 3690, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ข้างแคบแบน ล็อกนิ้วแม่นยำ ตัวท็อปสาย Claw มือกลาง ผิวหนึบมาก" },
      { id: "egg-xm2-v2", brand: "Endgame Gear", model: "XM2 8k v2 / XM2w 4k v2", is2026: false, released: "2025-07", sensor: "PAW3950 (Custom)", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 122.0, width: 66.0, gripWidth: 60.6, gripEst: false, height: 38.0, weight: 52, weightLabel: "52g / 62g", polling: "8K / 4K", price: 3890, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Claw"], m: ["Claw"], ml: ["Claw"], l: ["Claw"] }, note: "โหนกหลังกว้างรับอุ้งมือสำหรับ Claw Grip โดยเฉพาะ ผิวหนึบระดับท็อป" },
      { id: "fm-slx", brand: "Finalmouse", model: "Starlight X (SLX)", is2026: true, released: "2026-06", sensor: "Finalmouse F1 (PAW3955)", sensorTags: ["custom_pro", "paw3955"], shape: "Sym", hump: "back", length: 124.8, width: 58.9, gripWidth: 55.5, gripEst: true, height: 39.5, weight: 38, weightLabel: "38g", polling: "8,000 Hz", price: 7590, coating: "exotic", switchType: "magnetic", sideButtons: "small", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "รุ่นใหม่ล่าสุดปี 2026 ทรงใหม่ในรอบ 11 ปี โหนกหลังเต็มขึ้น + สวิตช์แม่เหล็ก TMR" },
      { id: "fm-ulx-s", brand: "Finalmouse", model: "ULX Frostlord / Prophecy (Small - Cheetah)", is2026: true, released: "2026-01", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "flat", length: 115.6, width: 54.1, gripWidth: 53.0, gripEst: false, height: 35.2, weight: 33, weightLabel: "31–33g", polling: "8,000 Hz", price: 6990, coating: "exotic", switchType: "mechanical", sideButtons: "small", fit: { s: ["Claw", "Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ULX คาร์บอนไฟเบอร์ ไซซ์เล็ก 33g เน้น Fingertip หรือมือเล็ก" },
      { id: "fm-ulx-m", brand: "Finalmouse", model: "ULX Frostlord / Prophecy (Medium - Lion)", is2026: true, released: "2026-01", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "flat", length: 121.3, width: 56.8, gripWidth: 56.6, gripEst: false, height: 37.0, weight: 36, weightLabel: "35–38g", polling: "8,000 Hz", price: 6990, coating: "exotic", switchType: "mechanical", sideButtons: "small", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "ULX คาร์บอนไฟเบอร์ ไซซ์กลาง เตี้ย 37 มม. เด่นมากกับ Relaxed Claw และ Fingertip" },
      { id: "fm-ulx-l", brand: "Finalmouse", model: "ULX Frostlord / Prophecy (Classic - Tiger)", is2026: true, released: "2026-01", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 126.0, width: 59.0, gripWidth: 58.2, gripEst: true, height: 38.4, weight: 38, weightLabel: "37–38g", polling: "8,000 Hz", price: 6990, coating: "exotic", switchType: "mechanical", sideButtons: "small", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ULX คาร์บอนไฟเบอร์ ไซซ์ใหญ่ ยาว 126 มม. หนักเพียง 38g" },
      { id: "gw-fenrir", brand: "G-Wolves", model: "Fenrir Pro 8K / Max 8K", is2026: true, released: "2026-06", sensor: "PixArt PAW3955", sensorTags: ["paw3955"], shape: "Sym", hump: "flat", length: 81.7, width: 61.2, gripWidth: 57.5, gripEst: true, height: 28.3, weight: 19, weightLabel: "18.9–22.4g", polling: "8,000 Hz", price: 5990, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ปี 2026 เบาสุดในโลกเพียง 18.9g เฉพาะ Fingertip 100%" },
      { id: "gw-hsk-pro", brand: "G-Wolves", model: "HSK Pro 4K / v2.0 8K", is2026: false, released: "2024-06", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "flat", length: 73.7, width: 56.0, gripWidth: 53.0, gripEst: false, height: 29.0, weight: 29, weightLabel: "29g", polling: "4K–8K", price: 5490, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ตัวถังสั้น 73.7 มม. ตัดท้ายทิ้ง สำหรับ Fingertip เท่านั้น" },
      { id: "gw-htr-pro", brand: "G-Wolves", model: "HTR Pro 8K", is2026: false, released: "2024-12", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "flat", length: 91.0, width: 57.0, gripWidth: 54.7, gripEst: false, height: 33.0, weight: 25, weightLabel: "25.3g", polling: "8,000 Hz", price: 5290, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Claw", "Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ตัวถังสั้นพิเศษ 91 มม. สำหรับสาย Fingertip" },
      { id: "gw-htx-mini", brand: "G-Wolves", model: "HTX Mini 8K", is2026: false, released: "2024-11", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "flat", length: 109.0, width: 60.0, gripWidth: 55.7, gripEst: false, height: 35.0, weight: 36, weightLabel: "36g", polling: "8,000 Hz", price: 4890, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Claw", "Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "สั้น 109 มม. มือกลางขึ้นไปเน้น Fingertip" },
      { id: "gw-warg", brand: "G-Wolves", model: "Warg 8K", is2026: true, released: "2026-08", sensor: "PixArt PAW3955", sensorTags: ["paw3955"], shape: "Sym", hump: "mid", length: 117.0, width: 61.0, gripWidth: 57.2, gripEst: true, height: 40.0, weight: 29, weightLabel: "28.9g", polling: "8,000 Hz", price: 5690, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ปี 2026 เปลือกทึบไร้รู 28.9g โหนกสูง 40 มม. + สวิตช์ SPDT" },
      { id: "gw-lycan", brand: "G-Wolves", model: "Lycan 8K", is2026: true, released: "2026-05", sensor: "PixArt PAW3955", sensorTags: ["paw3955"], shape: "Sym", hump: "back", length: 119.5, width: 63.2, gripWidth: 59.4, gripEst: false, height: 35.4, weight: 29, weightLabel: "28.8g", polling: "8,000 Hz", price: 5490, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ปี 2026 เปลือกทึบไร้รู 28.8g โหนกค่อนหลังเตี้ย 35.4 มม. (วัดคาลิปเปอร์ TechPowerUp) เด่น Aggressive/Pincer Claw" },
      { id: "gw-htx-ultra", brand: "G-Wolves", model: "HTX Ultra 8K", is2026: false, released: "2025-12", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "flat", length: 119.7, width: 64.1, gripWidth: 57.8, gripEst: false, height: 37.1, weight: 32, weightLabel: "32.1g", polling: "8,000 Hz", price: 5190, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "HTX รุ่นใหม่ 32.1g เตี้ยคล่องมือ" },
      { id: "gw-hts-ultra", brand: "G-Wolves", model: "HTS Ultra 8K / Plus 8K", is2026: false, released: "2025-06", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 115.0, width: 61.0, gripWidth: 55.6, gripEst: false, height: 40.0, weight: 33, weightLabel: "28–38g", polling: "8,000 Hz", price: 4990, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "สั้นแต่โหนกกลางสูง 40 มม. มือกลาง Claw สั้น ๆ ได้" },
      { id: "gw-vuk", brand: "G-Wolves", model: "VUK 8K Dual Sensor", is2026: false, released: "2025-10", sensor: "Dual PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 124.8, width: 64.6, gripWidth: 59.3, gripEst: false, height: 38.1, weight: 35, weightLabel: "35g", polling: "8,000 Hz", price: 6290, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "เซนเซอร์คู่หน้า-กลาง ไซซ์กลาง-ใหญ่ เบาเพียง 35g" },
      { id: "gw-htm-plus", brand: "G-Wolves", model: "HTM Plus 8K", is2026: false, released: "2025-03", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "flat", length: 127.0, width: 63.0, gripWidth: 58.0, gripEst: true, height: 37.3, weight: 34, weightLabel: "33.5–40g", polling: "8,000 Hz", price: 4990, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ตัวยาว 127 มม. เบาจัด 34g" },
      { id: "glorious-o2-pro", brand: "Glorious", model: "Model O 2 Pro (4K/8K)", is2026: false, released: "2023-09", sensor: "BAMF 2.0 (PAW3395)", sensorTags: ["paw3395"], shape: "Sym", hump: "flat", length: 128.0, width: 66.0, gripWidth: 59.7, gripEst: false, height: 38.0, weight: 59, weightLabel: "57–61g", polling: "4K / 8K", price: 3290, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ทรง FK1 ยาว 128 มม. หลังเตี้ย 38 มม." },
      { id: "glorious-o2-mini", brand: "Glorious", model: "Model O 2 Mini Wireless", is2026: false, released: "2024-06", sensor: "BAMF 2.0 (PAW3395)", sensorTags: ["paw3395"], shape: "Sym", hump: "flat", length: 120.0, width: 62.0, gripWidth: 56.5, gripEst: true, height: 36.0, weight: 57, weightLabel: "57g", polling: "1,000 Hz", price: 2990, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "เตี้ย 36 มม. เหมาะ Relaxed Claw และ Fingertip" },
      { id: "glorious-d2-pro", brand: "Glorious", model: "Model D 2 Pro (4K/8K)", is2026: false, released: "2023-09", sensor: "BAMF 2.0 (PAW3395)", sensorTags: ["paw3395"], shape: "Ergo", hump: "front", length: 128.0, width: 67.0, gripWidth: 59.9, gripEst: false, height: 42.0, weight: 62, weightLabel: "60–64g", polling: "4K / 8K", price: 3290, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "Ergo ไซซ์กลาง-ใหญ่ เน้นความสบายฝ่ามือ" },
      { id: "hitscan-hyperlight-x", brand: "Hitscan", model: "Hyperlight X", is2026: true, released: "2026-10", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 118.0, width: 61.0, gripWidth: 57.0, gripEst: false, height: 38.0, weight: 37, weightLabel: "35–38g", polling: "8,000 Hz", price: 3990, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่นอัปเกรด ต.ค. 2026 ใช้สวิตช์ SPDT ตอบสนองไวมาก + PAW3950 + 8K ในกล่อง" },
      { id: "hitscan-hyperlight", brand: "Hitscan", model: "Hyperlight", is2026: false, released: "2024-11", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 118.0, width: 61.0, gripWidth: 57.0, gripEst: false, height: 38.0, weight: 39, weightLabel: "39g", polling: "8,000 Hz", price: 3490, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ทรง Viper Mini ผสม Maya ด้านข้างตรง เหมาะ Claw มือเล็ก-กลาง" },
      { id: "hyperx-haste2", brand: "HyperX", model: "Pulsefire Haste 2 Wireless", is2026: false, released: "2023-04", sensor: "HyperX 26K (PAW3395)", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 124.3, width: 66.8, gripWidth: 61.5, gripEst: false, height: 38.2, weight: 60, weightLabel: "60–61g", polling: "1,000 Hz", price: 2490, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ด้านข้างแบนตรง จับง่าย ไม่บีบมือ" },
      { id: "hyperx-haste2-mini", brand: "HyperX", model: "Pulsefire Haste 2 Mini", is2026: false, released: "2024-01", sensor: "HyperX 26K (PAW3395)", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 116.6, width: 61.9, gripWidth: 58.0, gripEst: true, height: 36.5, weight: 59, weightLabel: "59g", polling: "1,000 Hz", price: 2290, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่นเล็กสำหรับมือเล็ก หรือสาย Fingertip" },
      { id: "hyperx-saga-pro", brand: "HyperX", model: "Pulsefire Saga Pro", is2026: false, released: "2025-02", sensor: "HyperX 26K (PAW3395)", sensorTags: ["paw3395"], shape: "Ergo", hump: "front", length: 119.7, width: 67.2, gripWidth: 60.5, gripEst: true, height: 39.8, weight: 72, weightLabel: "72g", polling: "4,000 Hz", price: 3990, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: [] }, note: "เปลี่ยนเปลือกและทรงด้านข้างแบบ Modular ได้" },
      { id: "keychron-m4", brand: "Keychron", model: "M4 Wireless (4K / 8K)", is2026: false, released: "2023-12", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Ergo", hump: "flat", length: 86.0, width: 54.0, gripWidth: 50.5, gripEst: true, height: 32.0, weight: 35, weightLabel: "35g", polling: "4K / 8K", price: 1990, coating: "dry", switchType: "mechanical", sideButtons: "small", fit: { s: ["Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "เมาส์ Super Mini ยาว 8.6 ซม. สำหรับ Fingertip และพกพา" },
      { id: "keychron-g3-ul", brand: "Keychron", model: "G3 Ultra Light", is2026: true, released: "2026-04", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 120.0, width: 63.0, gripWidth: 58.2, gripEst: true, height: 38.3, weight: 44, weightLabel: "44g", polling: "8,000 Hz", price: 2490, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่นปี 2026 เบา 44g ทรงคล่องตัวสาย Claw/Fingertip" },
      { id: "keychron-g6-he", brand: "Keychron", model: "G6 HE 8K", is2026: true, released: "2026-10", sensor: "PixArt PAW3955", sensorTags: ["paw3955"], shape: "Sym", hump: "mid", length: 123.7, width: 63.0, gripWidth: 58.5, gripEst: true, height: 41.0, weight: 42, weightLabel: "42–49g", polling: "8,000 Hz", price: 3290, coating: "dry", switchType: "magnetic", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "ปี 2026 สวิตช์แม่เหล็ก MagOptic (Rapid Trigger) โหนกสูง 41 มม. ถอดเปลี่ยนแบตได้" },
      { id: "keychron-m6-8k", brand: "Keychron", model: "M6 (PAW3950 8K)", is2026: false, released: "2025-08", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 122.5, width: 75.4, gripWidth: 64.5, gripEst: true, height: 50.0, weight: 78, weightLabel: "78–86g", polling: "8,000 Hz", price: 2490, coating: "dry", switchType: "mechanical", sideButtons: "multi", fit: { s: [], sm: ["Palm"], m: ["Palm"], ml: ["Palm"], l: ["Palm"] }, sizeOverride: "l", bulky: true, note: "ทรงไฮบริดทำงาน+เกม โหนกสูงมาก 50 มม. มีล้อเลื่อนนิ้วโป้ง เน้น Palm 100%" },
      { id: "lamzu-orcus", brand: "Lamzu", model: "Orcus", is2026: true, released: "2026-08", sensor: "PixArt PAW NEXT I", sensorTags: ["paw3955"], shape: "Sym", hump: "flat", length: 92.0, width: 56.0, gripWidth: 53.5, gripEst: true, height: 35.0, weight: 38, weightLabel: "38g", polling: "8,000 Hz", price: 3990, coating: "sticky", switchType: "optical", sideButtons: "small", fit: { s: ["Claw", "Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ปี 2026 ทรงสั้นพิเศษ 92 มม. ออกแบบเพื่อ Fingertip Grip" },
      { id: "lamzu-maya-x", brand: "Lamzu", model: "Maya X (V2)", is2026: true, released: "2026-03", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 124.7, width: 64.9, gripWidth: 61.2, gripEst: false, height: 39.0, weight: 47, weightLabel: "47g", polling: "8,000 Hz", price: 4190, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "ทรงกลางอเนกประสงค์ 47g ยอดนิยมในโปร VALORANT" },
      { id: "lamzu-maya", brand: "Lamzu", model: "Maya (Standard)", is2026: false, released: "2023-10", sensor: "PixArt PAW3395 / 3950", sensorTags: ["paw3395", "paw3950"], shape: "Sym", hump: "mid", length: 118.6, width: 62.0, gripWidth: 59.2, gripEst: false, height: 38.0, weight: 45, weightLabel: "45g", polling: "8,000 Hz", price: 3790, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "เวอร์ชันขนาดกะทัดรัดของ Maya" },
      { id: "lamzu-inca", brand: "Lamzu", model: "Inca", is2026: false, released: "2025-02", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 122.0, width: 63.0, gripWidth: 56.9, gripEst: false, height: 40.0, weight: 40, weightLabel: "40g", polling: "8,000 Hz", price: 4190, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw"], m: ["Claw"], ml: ["Claw"], l: ["Claw"] }, note: "โหนกหลังยกสูงสไตล์ ZA13 น้ำหนัก 40g เพื่อ Claw Grip" },
      { id: "lamzu-atlantis-og", brand: "Lamzu", model: "Atlantis OG V2 Pro", is2026: false, released: "2023-07", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "back", length: 123.0, width: 66.0, gripWidth: 59.6, gripEst: false, height: 38.0, weight: 57, weightLabel: "57g", polling: "4,000 Hz", price: 3590, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Claw"], m: ["Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ทรงท้ายกว้างข้างเว้าสำหรับ Claw มือกลาง-ใหญ่" },
      { id: "lamzu-atlantis-mini", brand: "Lamzu", model: "Atlantis Mini (4K / Champions)", is2026: false, released: "2024-08", sensor: "PixArt PAW3950 / 3395", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Sym", hump: "back", length: 117.0, width: 63.0, gripWidth: 57.9, gripEst: false, height: 37.0, weight: 51, weightLabel: "51g", polling: "4K–8K", price: 3790, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ล็อกนิ้วแน่นสำหรับสาย Claw มือเล็ก-กลาง" },
      { id: "lamzu-thorn-v1", brand: "Lamzu", model: "Thorn (V1)", is2026: false, released: "2023-09", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Ergo", hump: "back", length: 119.0, width: 65.0, gripWidth: 59.5, gripEst: false, height: 42.0, weight: 52, weightLabel: "52g", polling: "4,000 Hz", price: 3590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: [], l: [] }, note: "Ergo ท้ายสูงสั้น จับถนัดมือเล็ก-กลาง" },
      { id: "lamzu-thorn-v2", brand: "Lamzu", model: "Thorn V2", is2026: true, released: "2026-07", sensor: "PixArt PAW NEXT I", sensorTags: ["paw3955"], shape: "Ergo", hump: "back", length: 124.0, width: 66.5, gripWidth: 60.5, gripEst: true, height: 42.0, weight: 55, weightLabel: "55g", polling: "8,000 Hz", price: 4290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "ขยายความยาวเป็น 124 มม. + เซนเซอร์ PAW NEXT I 50K DPI" },
      { id: "lamzu-paro", brand: "Lamzu", model: "Paro Aurora", is2026: false, released: "2025-03", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "mid", length: 120.0, width: 65.0, gripWidth: 59.0, gripEst: true, height: 40.0, weight: 48, weightLabel: "48g", polling: "8,000 Hz", price: 3990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw"], ml: ["Claw"], l: [] }, note: "Ergo โหนกกลางไม่สูงมาก มือกลางเด่นเรื่อง Claw" },
      { id: "loga-garuda-pro-mini", brand: "LOGA", model: "Garuda PRO Mini", is2026: false, released: "2023-10", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 118.0, width: 61.0, gripWidth: 56.8, gripEst: true, height: 38.0, weight: 39, weightLabel: "39g (SUNTUR 60g)", polling: "1K / 8K", price: 2190, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "แบรนด์ไทย! ไซซ์กะทัดรัด 118 มม. เบา 39g สวิตช์ Omron Optical" },
      { id: "loga-deva-4k", brand: "LOGA", model: "Deva 4K Wireless", is2026: false, released: "2024-08", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Ergo", hump: "front", length: 123.0, width: 65.0, gripWidth: 58.8, gripEst: true, height: 41.0, weight: 58, weightLabel: "~58g", polling: "4,000 Hz", price: 2390, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "แบรนด์ไทย! ทรง Ergo ออกแบบขนาดพอดีมือคนเอเชีย" },
      { id: "loga-garuda-2", brand: "LOGA", model: "Garuda 2 Wireless", is2026: true, released: "2026-02", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 125.5, width: 63.6, gripWidth: 59.0, gripEst: true, height: 40.0, weight: 49, weightLabel: "49g", polling: "8,000 Hz", price: 2590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "รุ่นใหม่ปี 2026 แบรนด์ไทย PAW3950 + 8K Dongle ในกล่อง 49g" },
      { id: "logi-x3-superstrike", brand: "Logitech G", model: "G Pro X3 Superstrike", is2026: true, released: "2026-10", sensor: "HERO 2 (48K)", sensorTags: ["hero2", "hero_all"], shape: "Sym", hump: "mid", length: 125.0, width: 63.5, gripWidth: 59.0, gripEst: false, height: 40.0, weight: 59, weightLabel: "59g", polling: "8,000 Hz", price: 6290, coating: "sticky", switchType: "magnetic", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "รุ่นล่าสุดปลายปี 2026 สวิตช์แม่เหล็ก HITS ปรับจุดตัดคลิกได้ แบต 135 ชม." },
      { id: "logi-x2-superstrike", brand: "Logitech G", model: "G Pro X2 Superstrike", is2026: true, released: "2026-03", sensor: "HERO 2 (44K)", sensorTags: ["hero2", "hero_all"], shape: "Sym", hump: "mid", length: 125.0, width: 63.5, gripWidth: 59.0, gripEst: false, height: 40.0, weight: 61, weightLabel: "61g", polling: "8,000 Hz", price: 5990, coating: "sticky", switchType: "magnetic", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "รุ่นแรกที่ใช้ระบบคลิก Haptic Inductive Trigger (HITS)" },
      { id: "logi-gpx2", brand: "Logitech G", model: "G Pro X Superlight 2", is2026: false, released: "2023-09", sensor: "HERO 2 (44K)", sensorTags: ["hero2", "hero_all"], shape: "Sym", hump: "mid", length: 125.0, width: 63.5, gripWidth: 59.0, gripEst: false, height: 39.9, weight: 60, weightLabel: "60g", polling: "8,000 Hz", price: 4990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "รุ่นมาตรฐานของโปรเพลเยอร์ทั่วโลก" },
      { id: "logi-gpx2c", brand: "Logitech G", model: "G Pro X Superlight 2c", is2026: false, released: "2025-09", sensor: "HERO 2 (44K)", sensorTags: ["hero2", "hero_all"], shape: "Sym", hump: "mid", length: 118.4, width: 61.2, gripWidth: 56.5, gripEst: true, height: 38.6, weight: 51, weightLabel: "51g", polling: "8,000 Hz", price: 4990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "เวอร์ชันย่อส่วน (Compact) สำหรับมือเล็ก หรือมือกลางจับ Claw" },
      { id: "logi-gpx2-dex", brand: "Logitech G", model: "G Pro X Superlight 2 DEX", is2026: false, released: "2024-09", sensor: "HERO 2 (44K)", sensorTags: ["hero2", "hero_all"], shape: "Ergo", hump: "front", length: 125.8, width: 67.7, gripWidth: 60.8, gripEst: true, height: 43.9, weight: 60, weightLabel: "60g", polling: "8,000 Hz", price: 4990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "ทรง Ergo โหนกสูง 43.9 มม. รองรับ Palm Grip เต็มฝ่ามือ" },
      { id: "logi-g305", brand: "Logitech G", model: "G305 Lightspeed / G305 X", is2026: true, released: "2026-06", sensor: "HERO 2 (44K) / 12K", sensorTags: ["hero2", "hero_all"], shape: "Sym", hump: "mid", length: 116.6, width: 62.1, gripWidth: 56.7, gripEst: false, height: 38.2, weight: 59, weightLabel: "99g / 59g (X)", polling: "1,000 Hz", price: 2490, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่น G305 X Superlight ปี 2026 เบา 59g + HERO 44K + Bluetooth" },
      { id: "logi-g502x", brand: "Logitech G", model: "G502 X Plus", is2026: false, released: "2022-09", sensor: "HERO 25K", sensorTags: ["hero_all"], shape: "Ergo", hump: "front", length: 131.4, width: 79.2, gripWidth: 63.0, gripEst: true, height: 41.1, weight: 106, weightLabel: "106g", polling: "1,000 Hz", price: 5290, coating: "dry", switchType: "optical", sideButtons: "multi", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, bulky: true, note: "ยาวและมีพักนิ้วโป้ง มือกลางเหมาะวางเต็มมือ (Palm) เท่านั้น" },
      { id: "mchose-l7-ultra", brand: "MCHOSE", model: "MCHOSE L7 Ultra", is2026: false, released: "2025-02", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 115.6, width: 60.6, gripWidth: 57.5, gripEst: false, height: 36.0, weight: 39, weightLabel: "39g", polling: "8,000 Hz", price: 1890, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "เล็กเบา 39g สั้น 115.6 มม." },
      { id: "mchose-l7-plus", brand: "MCHOSE", model: "MCHOSE L7 Ultra+", is2026: false, released: "2025-05", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 119.6, width: 62.9, gripWidth: 58.5, gripEst: true, height: 38.1, weight: 48, weightLabel: "48g", polling: "8,000 Hz", price: 2190, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ขยายขนาดจาก L7 ให้เหมาะกับ Claw มือกลางมากขึ้น" },
      { id: "mchose-a5-v3", brand: "MCHOSE", model: "MCHOSE A5 V3", is2026: false, released: "2025-11", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 121.6, width: 61.5, gripWidth: 56.0, gripEst: false, height: 37.7, weight: 54, weightLabel: "54g", polling: "8,000 Hz", price: 1490, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "ทรง GPX ย่อขนาดลงเล็กน้อย (121.6 มม.)" },
      { id: "mchose-a7-v3", brand: "MCHOSE", model: "MCHOSE A7 V3 Ultra+", is2026: true, released: "2026-09", sensor: "PixArt PAW3955 TI", sensorTags: ["paw3955"], shape: "Sym", hump: "mid", length: 125.8, width: 63.2, gripWidth: 59.4, gripEst: false, height: 39.8, weight: 59, weightLabel: "59g", polling: "8,000 Hz", price: 2290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "รุ่นอัปเกรด ก.ย. 2026 ทรง GPX2 + เซนเซอร์ PAW3955 TI + แท่นชาร์จแม่เหล็ก" },
      { id: "mchose-a7x", brand: "MCHOSE", model: "MCHOSE A7X Ultra", is2026: false, released: "2025-08", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 126.0, width: 63.0, gripWidth: 59.4, gripEst: false, height: 40.0, weight: 53, weightLabel: "53g", polling: "8,000 Hz", price: 2890, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "โครงแมกนีเซียมอัลลอยทรง GPX เบา 53g" },
      { id: "mchose-k7-v2", brand: "MCHOSE", model: "MCHOSE K7 V2 Ultra+", is2026: true, released: "2026-08", sensor: "PixArt PAW3955 TI", sensorTags: ["paw3955"], shape: "Sym", hump: "mid", length: 127.3, width: 63.8, gripWidth: 59.8, gripEst: true, height: 39.9, weight: 59, weightLabel: "59g", polling: "8,000 Hz", price: 2490, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "รุ่นปี 2026 ทรงใกล้เคียง Viper V4 Pro + เซนเซอร์ PAW3955 TI" },
      { id: "mchose-v7", brand: "MCHOSE", model: "MCHOSE V7", is2026: true, released: "2026-06", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Ergo", hump: "front", length: 127.4, width: 72.3, gripWidth: 62.5, gripEst: true, height: 42.9, weight: 59, weightLabel: "59g", polling: "1,000 Hz", price: 1490, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "ปี 2026 Ergo ไซซ์กลาง-ใหญ่ ทรงกว้าง 72.3 มม." },
      { id: "mchose-g3-v2", brand: "MCHOSE", model: "MCHOSE G3 V2 Pro", is2026: true, released: "2026-04", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 120.0, width: 65.0, gripWidth: 57.5, gripEst: true, height: 40.0, weight: 59, weightLabel: "59g", polling: "1,000 Hz", price: 1190, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "อัปเกรดปี 2026 ทรง G305 น้ำหนักเบาลงเหลือ 59g" },
      { id: "ninjutso-sora", brand: "Ninjutso", model: "Sora V2 / Sora V3", is2026: true, released: "2026-02", sensor: "AIMNINJA 2 Pro 45K", sensorTags: ["custom_pro", "paw3955"], shape: "Sym", hump: "back", length: 119.2, width: 62.0, gripWidth: 56.4, gripEst: true, height: 37.3, weight: 41, weightLabel: "39–43g", polling: "8,000 Hz", price: 3790, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "Sora V3 ปี 2026 ใช้ AIMNINJA 2 Pro 45K ประหยัดไฟกว่า 3950 ถึง 52% โหนกค่อนท้ายลาดนุ่ม" },
      { id: "ninjutso-ten", brand: "Ninjutso", model: "Ten / Ten Air", is2026: false, released: "2025-09", sensor: "AimNinja (PAW3950)", sensorTags: ["custom_pro", "paw3950_all"], shape: "Sym", hump: "mid", length: 124.5, width: 63.9, gripWidth: 59.1, gripEst: true, height: 39.0, weight: 45, weightLabel: "45–53g", polling: "8,000 Hz", price: 3690, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ไซซ์กลาง-ใหญ่ ใกล้เคียง GPX2" },
      { id: "pulsar-x2f", brand: "Pulsar", model: "X2F CrazyLight", is2026: true, released: "2026-09", sensor: "Pulsar XS-2 (42K)", sensorTags: ["pulsar_xs"], shape: "Sym", hump: "flat", length: 87.5, width: 61.1, gripWidth: 56.5, gripEst: true, height: 31.6, weight: 29, weightLabel: "29g", polling: "8,000 Hz", price: 4690, coating: "sticky", switchType: "optical", sideButtons: "small", fit: { s: ["Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "เปิดตัว ก.ย. 2026 ตัดท้ายออกหมด หนัก 29g เพื่อ Fingertip เท่านั้น" },
      { id: "pulsar-la2-cl-m", brand: "Pulsar", model: "LA-2 CrazyLight Medium", is2026: true, released: "2026-11", sensor: "Pulsar XS-2 (42K)", sensorTags: ["pulsar_xs"], shape: "Sym", hump: "back", length: 121.0, width: 63.0, gripWidth: 57.0, gripEst: true, height: 37.5, weight: 44, weightLabel: "44g (42g Dot Feet)", polling: "8,000 Hz", price: 4590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "เปิดตัว พ.ย. 2026 พัฒนาร่วมกับ LGG ต่อยอดทรง LA-1 เอวเรียว 57 มม. โหนกค่อนท้าย + XS-2 42K + 44g (42g เมื่อใช้ Dot Skates)" },
      { id: "pulsar-x2n-mini", brand: "Pulsar", model: "X2N CrazyLight (Mini)", is2026: true, released: "2026-07", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Sym", hump: "mid", length: 118.4, width: 62.4, gripWidth: 56.2, gripEst: true, height: 38.2, weight: 38, weightLabel: "38–40g", polling: "8,000 Hz", price: 4290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่นใหม่ปี 2026 เอวเรียวกว่า X2 ปกติ" },
      { id: "pulsar-x2n-med", brand: "Pulsar", model: "X2N CrazyLight (Medium)", is2026: true, released: "2026-07", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Sym", hump: "mid", length: 124.0, width: 65.5, gripWidth: 58.7, gripEst: false, height: 40.0, weight: 43, weightLabel: "43–45g", polling: "8,000 Hz", price: 4290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "รุ่นใหม่ปี 2026 ยาว 124 มม. เอวเรียว 43g" },
      { id: "pulsar-x2-med", brand: "Pulsar", model: "X2 v2 / v3 (Medium)", is2026: false, released: "2024-12", sensor: "Pulsar XS-1 / PAW3395", sensorTags: ["pulsar_xs", "paw3950_all", "paw3395"], shape: "Sym", hump: "mid", length: 120.0, width: 63.0, gripWidth: 60.2, gripEst: false, height: 38.0, weight: 53, weightLabel: "53g", polling: "1K / 8K", price: 3690, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "ด้านข้างตรง ขวัญใจสาย Claw & Fingertip" },
      { id: "pulsar-x2-mini", brand: "Pulsar", model: "X2 v2 / v3 / CrazyLight (Mini)", is2026: false, released: "2024-12", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Sym", hump: "flat", length: 116.0, width: 61.0, gripWidth: 57.9, gripEst: false, height: 37.0, weight: 36, weightLabel: "36–51g", polling: "8,000 Hz", price: 4290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "สั้น 116 มม. มือกลางขึ้นไปเน้น Fingertip" },
      { id: "pulsar-x2h-med", brand: "Pulsar", model: "X2H v3 (Medium)", is2026: false, released: "2024-11", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Sym", hump: "back", length: 120.4, width: 65.0, gripWidth: 59.7, gripEst: false, height: 39.0, weight: 53, weightLabel: "53g", polling: "8,000 Hz", price: 3890, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw"], m: ["Claw"], ml: ["Claw"], l: ["Claw"] }, note: "โหนกหลังยกสูงมาก ออกแบบเพื่อ Claw Grip โดยตรง" },
      { id: "pulsar-susanto-m", brand: "Pulsar", model: "Susanto-X 2.0 (Medium)", is2026: true, released: "2026-09", sensor: "Pulsar XS-2 (42K)", sensorTags: ["pulsar_xs"], shape: "Sym", hump: "mid", length: 118.7, width: 62.3, gripWidth: 57.3, gripEst: false, height: 38.6, weight: 51, weightLabel: "51g", polling: "8,000 Hz", price: 4590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่นซิกเนเจอร์ 2.0 ไซซ์กลางกะทัดรัด ใช้ XS-2 42K" },
      { id: "pulsar-susanto-l", brand: "Pulsar", model: "Susanto-X 2.0 (Large)", is2026: true, released: "2026-09", sensor: "Pulsar XS-2 (42K)", sensorTags: ["pulsar_xs"], shape: "Sym", hump: "mid", length: 124.0, width: 65.3, gripWidth: 60.2, gripEst: true, height: 40.2, weight: 53, weightLabel: "53g", polling: "8,000 Hz", price: 4590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "รุ่นซิกเนเจอร์ 2.0 ไซซ์ใหญ่สำหรับมือกลาง-ใหญ่ ใช้ XS-2 42K" },
      { id: "pulsar-vaxee-fs1", brand: "Pulsar", model: "Pulsar × VAXEE eS FS-1", is2026: true, released: "2026-03", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Sym", hump: "flat", length: 124.2, width: 64.0, gripWidth: 57.7, gripEst: false, height: 36.0, weight: 56, weightLabel: "56g", polling: "8,000 Hz", price: 4990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Claw", "Fingertip"], m: ["Palm", "Claw", "Fingertip"], ml: ["Palm", "Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ปี 2026 ร่วมพัฒนากับ VAXEE โหนกเตี้ย 36.0 มม. (แนว FK+XE) คุม Palm และ Relaxed Claw เสถียร" },
      { id: "pulsar-vaxee-xlite", brand: "Pulsar", model: "Pulsar × VAXEE eS Xlite", is2026: true, released: "2026-10", sensor: "Pulsar XS-2 (42K)", sensorTags: ["pulsar_xs"], shape: "Ergo", hump: "back", length: 123.5, width: 66.3, gripWidth: 58.6, gripEst: true, height: 42.1, weight: 51, weightLabel: "51g", polling: "8,000 Hz", price: 4990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "ปลายปี 2026 เอวคอดลงและโหนกหลังสูงขึ้น + XS-2 42K เพื่อ Palm/Claw" },
      { id: "pulsar-zywoo-med", brand: "Pulsar", model: "ZywOo The Chosen Gen.2 (Medium)", is2026: true, released: "2026-03", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Ergo", hump: "back", length: 119.4, width: 67.5, gripWidth: 59.8, gripEst: false, height: 43.5, weight: 62, weightLabel: "62g", polling: "8,000 Hz", price: 4590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: ["Claw"] }, note: "ท้ายอวบสูง 43.5 มม. มือกลางจับ Palm/Claw เต็มอุ้งมือ" },
      { id: "pulsar-zywoo-mini", brand: "Pulsar", model: "ZywOo The Chosen Gen.2 (Mini)", is2026: true, released: "2026-03", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Ergo", hump: "back", length: 114.5, width: 64.8, gripWidth: 56.8, gripEst: false, height: 41.8, weight: 55, weightLabel: "55–59g", polling: "8,000 Hz", price: 4590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw"], m: ["Claw"], ml: [], l: [] }, note: "สั้น 114.5 มม. มือกลางจับ Palm ไม่ได้ (นิ้วล้น) ได้เฉพาะ Claw" },
      { id: "pulsar-xlite-mini", brand: "Pulsar", model: "Xlite V3 / V4 (Mini)", is2026: false, released: "2024-11", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Ergo", hump: "front", length: 115.6, width: 63.4, gripWidth: 55.5, gripEst: false, height: 40.7, weight: 52, weightLabel: "52g", polling: "4K / 8K", price: 3790, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw"], m: ["Claw"], ml: [], l: [] }, note: "Ergo ไซซ์เล็ก สำหรับมือเล็กหรือมือกลางที่ชอบ Claw" },
      { id: "pulsar-xlite-med", brand: "Pulsar", model: "Xlite V3 / V4 / CrazyLight (Med)", is2026: false, released: "2025-06", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Ergo", hump: "front", length: 122.0, width: 66.0, gripWidth: 58.4, gripEst: false, height: 43.0, weight: 46, weightLabel: "45–55g", polling: "8,000 Hz", price: 4290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "Ergo ไซซ์กลางมาตรฐาน" },
      { id: "pulsar-xlite-large", brand: "Pulsar", model: "Xlite V3 / V4 (Large)", is2026: false, released: "2024-11", sensor: "Pulsar XS-1 (PAW3950)", sensorTags: ["pulsar_xs", "paw3950_all"], shape: "Ergo", hump: "front", length: 126.6, width: 69.5, gripWidth: 61.3, gripEst: false, height: 44.5, weight: 59, weightLabel: "59g", polling: "4K / 8K", price: 3790, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "Ergo ไซซ์ใหญ่เต็มมือ มือกลางเหมาะแค่ Palm" },
      { id: "pulsar-feinmann-noctua", brand: "Pulsar", model: "Feinmann F01 Noctua Edition", is2026: true, released: "2026-07", sensor: "Pulsar XS-2 (42K)", sensorTags: ["pulsar_xs"], shape: "Ergo", hump: "front", length: 121.7, width: 66.5, gripWidth: 59.0, gripEst: true, height: 43.3, weight: 73, weightLabel: "73g", polling: "8,000 Hz", price: 6590, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: ["Claw"] }, note: "รุ่นพิเศษ ก.ค. 2026 มีพัดลม Noctua ระบายเหงื่อในตัว + XS-2 42K" },
      { id: "pwnage-trinity-cf", brand: "Pwnage", model: "Trinity CF (Carbon Fiber)", is2026: false, released: "2024-11", sensor: "Pwnage XERO (PAW3950)", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 118.0, width: 60.0, gripWidth: 56.3, gripEst: false, height: 39.0, weight: 39, weightLabel: "37–41g", polling: "8,000 Hz", price: 4890, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "คาร์บอนไฟเบอร์ 39g ปรับตำแหน่งเซนเซอร์ได้ ทรง Viper Mini" },
      { id: "pwnage-stormbreaker", brand: "Pwnage", model: "StormBreaker (Magnesium)", is2026: false, released: "2023-05", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Ergo", hump: "front", length: 122.0, width: 64.0, gripWidth: 58.1, gripEst: false, height: 42.0, weight: 49, weightLabel: "49g", polling: "4K / 8K", price: 4990, coating: "exotic", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "Ergo แมกนีเซียมไซซ์กลาง ปรับตำแหน่งเซนเซอร์ได้" },
      { id: "pwnage-stormbreaker-max", brand: "Pwnage", model: "StormBreaker Max CF", is2026: false, released: "2024-12", sensor: "Pwnage XERO (PAW3950)", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 128.0, width: 68.0, gripWidth: 61.5, gripEst: true, height: 44.0, weight: 45, weightLabel: "45–47g", polling: "8,000 Hz", price: 5490, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "Ergo คาร์บอนไฟเบอร์ไซซ์ใหญ่ 128 มม. ที่เบาเพียง 45g" },
      { id: "rapoo-vt0-max-gen2", brand: "Rapoo", model: "VT0 / VT0 MAX Gen-2", is2026: false, released: "2025-12", sensor: "PAW3950 Ultimate / PAW3398", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Sym", hump: "back", length: 119.0, width: 63.0, gripWidth: 57.2, gripEst: true, height: 38.0, weight: 49, weightLabel: "49g", polling: "8,000 Hz", price: 1690, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "ทรงสมมาตรกะทัดรัดโหนกหลัง (แนว Sora V2 ผสม X2H) เบา 49g + แบต 800mAh อึดมาก คุ้มค่าสุดๆ" },
      { id: "rapoo-vt1-max-gen2", brand: "Rapoo", model: "VT1 / VT1 MAX Gen-2", is2026: false, released: "2025-10", sensor: "PAW3950 Ultimate / PAW3398", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Sym", hump: "mid", length: 119.0, width: 62.0, gripWidth: 57.5, gripEst: true, height: 38.0, weight: 49, weightLabel: "49g", polling: "8,000 Hz", price: 1590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ไซซ์เล็ก-กลางโหนกกลาง (119×62×38 มม.) เบา 49g + Nordic 54L15 ประหยัดแบตสูงสุด 750 ชม." },
      { id: "rapoo-vt2-max-gen2", brand: "Rapoo", model: "VT2 / VT2 MAX Gen-2", is2026: true, released: "2026-03", sensor: "PixArt PAW3950 Ultimate", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 125.7, width: 63.1, gripWidth: 59.3, gripEst: false, height: 39.4, weight: 56, weightLabel: "53–56g", polling: "8,000 Hz", price: 1890, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "ทรงใกล้เคียง Superlight 2 (วัดคาลิปเปอร์ TechPowerUp เอวจับ 59.3 มม.) แบต 800mAh 750 ชม. + 8K" },
      { id: "rapoo-vt3-max-gen2", brand: "Rapoo", model: "VT3 / VT3 MAX Gen-2", is2026: true, released: "2026-01", sensor: "PAW3950 Ultimate / PAW3398", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Ergo", hump: "front", length: 126.2, width: 68.2, gripWidth: 59.8, gripEst: true, height: 42.4, weight: 53, weightLabel: "53g", polling: "8,000 Hz", price: 1890, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "Ergo ไซซ์กลาง-ใหญ่ (แนว EC2 ผสม DeathAdder เตี้ยกว่า DEX เล็กน้อย) เบา 53g แบต 800mAh" },
      { id: "rapoo-vt3s-max-gen2", brand: "Rapoo", model: "VT3S / VT3S MAX Gen-2", is2026: true, released: "2026-08", sensor: "PAW3950 Ultimate / PAW3398", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Ergo", hump: "front", length: 121.0, width: 66.0, gripWidth: 58.0, gripEst: true, height: 42.0, weight: 49, weightLabel: "49g", polling: "8,000 Hz", price: 1990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: ["Claw"] }, note: "Ergo รุ่นย่อไซซ์จาก VT3 สำหรับมือเล็ก-กลาง เบาเพียง 49g พร้อมแบต 800mAh + Nordic 54H20" },
      { id: "rapoo-vt3-pro-max", brand: "Rapoo", model: "VT3Pro Max", is2026: false, released: "2024-10", sensor: "PixArt PAW3950 Ultimate", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 122.6, width: 64.7, gripWidth: 57.8, gripEst: false, height: 42.1, weight: 59, weightLabel: "59g", polling: "8,000 Hz", price: 1590, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "Ergo รุ่นคุ้มค่ายอดฮิต ไซซ์ EC1.5 (วัดคาลิปเปอร์ TechPowerUp เอวจับ 57.8 มม.)" },
      { id: "rapoo-vt7-max-gen2", brand: "Rapoo", model: "VT7 / VT7 MAX Gen-2", is2026: false, released: "2025-10", sensor: "PixArt PAW3950 Ultimate", sensorTags: ["paw3950", "paw3950_all"], shape: "Asym", hump: "mid", length: 127.4, width: 64.3, gripWidth: 60.3, gripEst: false, height: 39.4, weight: 56, weightLabel: "53–56g", polling: "8,000 Hz", price: 1890, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "ทรงใกล้เคียง Viper V3 Pro (ฝั่งขวาตรง กึ่ง Asym เล็กน้อย) วัดคาลิปเปอร์ TechPowerUp เอวจับ 60.3 มม. แบต 800mAh" },
      { id: "rapoo-vt9-max-gen2", brand: "Rapoo", model: "VT9 / VT9 MAX Gen-2", is2026: true, released: "2026-02", sensor: "PAW3950 Ultimate / PAW3398", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Sym", hump: "mid", length: 125.0, width: 65.0, gripWidth: 59.5, gripEst: true, height: 39.0, weight: 53, weightLabel: "53g", polling: "8,000 Hz", price: 1790, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "สมมาตรไซซ์กลาง-ใหญ่ ข้างตรงท้ายผาย น้ำหนัก 53g 8K ไร้สาย" },
      { id: "rawm-sh01-pro", brand: "RAWM", model: "SH01 Pro 8K", is2026: false, released: "2024-10", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 117.2, width: 61.2, gripWidth: 54.7, gripEst: false, height: 38.1, weight: 55, weightLabel: "55g", polling: "8,000 Hz", price: 2190, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ทรงขนาดกะทัดรัดสไตล์ Viper Mini SE" },
      { id: "rawm-es21-pro", brand: "RAWM", model: "ES21 Pro", is2026: false, released: "2025-04", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 122.0, width: 64.0, gripWidth: 57.4, gripEst: false, height: 39.0, weight: 47, weightLabel: "47g", polling: "8,000 Hz", price: 2290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "ทรงคล้าย Lamzu Maya โหนกกลาง-หลังรับมือดี เบา 47g" },
      { id: "rawm-er21-pro", brand: "RAWM", model: "ER21 Pro", is2026: false, released: "2025-11", sensor: "PixArt PAW3950 / 3395", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Ergo", hump: "front", length: 123.0, width: 66.0, gripWidth: 59.0, gripEst: true, height: 42.0, weight: 49, weightLabel: "49g", polling: "8,000 Hz", price: 2290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "Ergo สไตล์ EC2 เบาเพียง 49g + TTC Optical" },
      { id: "rawm-mh01-pro", brand: "RAWM", model: "MH01 Pro 8K", is2026: false, released: "2024-10", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 127.2, width: 66.0, gripWidth: 60.2, gripEst: true, height: 40.1, weight: 69, weightLabel: "69g", polling: "8,000 Hz", price: 2490, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "ไซซ์ใหญ่มาตรฐาน พร้อมแท่นชาร์จ" },
      { id: "rawm-leviathan-v4", brand: "RAWM", model: "Leviathan V4 / GT", is2026: true, released: "2026-03", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 126.7, width: 63.9, gripWidth: 59.8, gripEst: false, height: 40.0, weight: 54, weightLabel: "54–55g", polling: "8,000 Hz", price: 2590, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ทรง Viper V3 Pro พร้อมสวิตช์ปรับแต่งได้ (GT)" },
      { id: "razer-viper-v4-pro", brand: "Razer", model: "Viper V4 Pro", is2026: true, released: "2026-03", sensor: "Focus Pro 50K Gen-3", sensorTags: ["focus_pro"], shape: "Sym", hump: "mid", length: 127.1, width: 63.9, gripWidth: 59.9, gripEst: false, height: 39.9, weight: 49, weightLabel: "49–50g", polling: "8,000 Hz", price: 6290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "เรือธงปี 2026 เซนเซอร์ Focus Pro 50K Gen-3 เบา 49g" },
      { id: "razer-viper-v3-pro", brand: "Razer", model: "Viper V3 Pro", is2026: false, released: "2024-04", sensor: "Focus Pro 35K Gen-2", sensorTags: ["focus_pro", "paw3950_all"], shape: "Sym", hump: "mid", length: 127.1, width: 63.9, gripWidth: 59.9, gripEst: false, height: 39.9, weight: 54, weightLabel: "54–55g", polling: "8,000 Hz", price: 5490, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "รุ่นยอดฮิตของโปร FPS" },
      { id: "razer-da-v4-pro", brand: "Razer", model: "DeathAdder V4 Pro", is2026: false, released: "2025-07", sensor: "Focus Pro 45K Gen-2", sensorTags: ["focus_pro", "paw3950_all"], shape: "Ergo", hump: "front", length: 128.0, width: 68.0, gripWidth: 60.7, gripEst: false, height: 44.0, weight: 56, weightLabel: "56–57g", polling: "8,000 Hz", price: 5990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "ทรง Ergo ยอดนิยมสำหรับมือกลางค่อนใหญ่ถึงมือใหญ่" },
      { id: "razer-cobra-pro", brand: "Razer", model: "Cobra Pro", is2026: false, released: "2023-06", sensor: "Focus Pro 30K", sensorTags: ["focus_pro", "paw3395"], shape: "Sym", hump: "mid", length: 119.6, width: 62.5, gripWidth: 55.4, gripEst: false, height: 38.1, weight: 77, weightLabel: "77g", polling: "1K–8K", price: 4290, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ทรงต่อยอดจาก Viper Mini" },
      { id: "razer-basilisk-v4-pro", brand: "Razer", model: "Basilisk V4 Pro", is2026: true, released: "2026-10", sensor: "Focus Pro 45K Gen-2", sensorTags: ["focus_pro", "paw3950_all"], shape: "Ergo", hump: "front", length: 127.5, width: 75.8, gripWidth: 61.0, gripEst: false, height: 42.7, weight: 100, weightLabel: "100g", polling: "8,000 Hz", price: 6290, coating: "sticky", switchType: "optical", sideButtons: "multi", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, bulky: true, note: "รุ่นใหม่ปลายปี 2026 กว้าง 75.8 มม. มีพักนิ้วโป้ง มือกลางเหมาะ Palm" },
      { id: "razer-naga-v3-pro", brand: "Razer", model: "Naga V3 Pro", is2026: true, released: "2026-09", sensor: "Focus Pro 45K Gen-2", sensorTags: ["focus_pro", "paw3950_all"], shape: "Ergo", hump: "front", length: 119.5, width: 75.5, gripWidth: 68.5, gripEst: true, height: 43.5, weight: 112, weightLabel: "112g+", polling: "8,000 Hz", price: 6990, coating: "dry", switchType: "optical", sideButtons: "multi", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm"], l: ["Palm", "Claw"] }, sizeOverride: "l", bulky: true, note: "MMO เปลี่ยนแผงข้างได้ 3 แบบ ปี 2026 กว้าง 75.5 มม." },
      { id: "scyrox-v12m", brand: "Scyrox", model: "Scyrox V12M / V12M Ultra", is2026: true, released: "2026-11", sensor: "PixArt PAW NEXT I (3955)", sensorTags: ["paw3955"], shape: "Sym", hump: "mid", length: 122.0, width: 62.7, gripWidth: 58.0, gripEst: true, height: 38.3, weight: 49, weightLabel: "49g (±3g)", polling: "8,000 Hz", price: 2690, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "เปิดตัว พ.ย. 2026 เปลือกโปร่งแสงไซซ์กลาง-เล็ก (เหมาะมือ ≤19 ซม.) โหนกกลางนุ่ม + PAW NEXT I + สกรอลล์แม่เหล็ก" },
      { id: "scyrox-v12l", brand: "Scyrox", model: "Scyrox V12L / V12L Ultra", is2026: true, released: "2026-11", sensor: "PixArt PAW NEXT I (3955)", sensorTags: ["paw3955"], shape: "Sym", hump: "mid", length: 126.0, width: 64.0, gripWidth: 59.0, gripEst: true, height: 39.9, weight: 51, weightLabel: "51g (±3g)", polling: "8,000 Hz", price: 2690, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "เปิดตัว พ.ย. 2026 ไซซ์ใหญ่ทรงสไตล์ Viper V4 Pro เปลือกโปร่งแสง + PAW NEXT I + Nordic 54H20 + สกรอลล์แม่เหล็ก" },
      { id: "scyrox-v6", brand: "Scyrox", model: "Scyrox V6", is2026: false, released: "2024-11", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 119.0, width: 61.0, gripWidth: 57.0, gripEst: false, height: 40.0, weight: 40, weightLabel: "40g", polling: "8,000 Hz", price: 2390, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Palm", "Claw"], m: ["Claw", "Fingertip"], ml: ["Claw"], l: ["Fingertip"] }, note: "โหนกกลางสูง 40 มม. (ทรง HTS+) เบา 40g สเปก PAW3950" },
      { id: "scyrox-v8", brand: "Scyrox", model: "Scyrox V8 / V8S", is2026: true, released: "2026-09", sensor: "PAW3950 / 3955 (V8S)", sensorTags: ["paw3950", "paw3950_all", "paw3955"], shape: "Sym", hump: "back", length: 118.0, width: 63.0, gripWidth: 57.0, gripEst: false, height: 38.0, weight: 39, weightLabel: "36–43g", polling: "8,000 Hz", price: 2490, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "รุ่น V8S ปลายปี 2026 โหนกหลังชันสไตล์ Sora V2/X2H เพื่อ Claw Grip" },
      { id: "ss-rival-pro", brand: "SteelSeries", model: "Rival Pro", is2026: true, released: "2026-06", sensor: "TrueMove 42K Pro", sensorTags: ["custom_pro", "paw3950_all"], shape: "Ergo", hump: "front", length: 125.7, width: 68.2, gripWidth: 61.2, gripEst: true, height: 42.2, weight: 53, weightLabel: "53–54g", polling: "8,000 Hz", price: 4990, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "Ergo รุ่นใหม่น้ำหนักเบา 53g พร้อม 8K Polling + TrueMove 42K Pro" },
      { id: "ss-rival-pro-mini", brand: "SteelSeries", model: "Rival Pro Mini", is2026: true, released: "2026-06", sensor: "TrueMove 42K Pro", sensorTags: ["custom_pro", "paw3950_all"], shape: "Ergo", hump: "front", length: 120.7, width: 65.4, gripWidth: 58.6, gripEst: true, height: 40.5, weight: 49, weightLabel: "49–50g", polling: "8,000 Hz", price: 4690, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw"], ml: ["Claw"], l: [] }, note: "ทรง Rival ย่อส่วน คุม Claw ได้คล่องขึ้น" },
      { id: "ss-sensei-pro-mini", brand: "SteelSeries", model: "Sensei Pro Mini", is2026: true, released: "2026-06", sensor: "TrueMove 42K Pro", sensorTags: ["custom_pro", "paw3950_all"], shape: "Sym", hump: "flat", length: 118.0, width: 62.5, gripWidth: 57.5, gripEst: true, height: 36.2, weight: 49, weightLabel: "49–50g", polling: "8,000 Hz", price: 4690, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ทรง Sensei คลาสสิกไซซ์เล็ก 49g" },
      { id: "ss-aerox-3-g2", brand: "SteelSeries", model: "Aerox 3 Wireless Gen 2", is2026: true, released: "2026-09", sensor: "TrueMove Air", sensorTags: ["custom_pro", "paw3395"], shape: "Sym", hump: "mid", length: 120.5, width: 57.9, gripWidth: 58.9, gripEst: false, height: 38.0, weight: 68, weightLabel: "68g", polling: "1,000 Hz", price: 3290, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "อัปเดต Gen 2 ก.ย. 2026 เอวแคบ 58.9 มม. จับ Claw ง่าย" },
      { id: "ss-aerox-5", brand: "SteelSeries", model: "Aerox 5 Wireless", is2026: false, released: "2022-04", sensor: "TrueMove Air", sensorTags: ["custom_pro", "paw3395"], shape: "Ergo", hump: "front", length: 128.8, width: 62.8, gripWidth: 61.4, gripEst: false, height: 42.1, weight: 74, weightLabel: "74g", polling: "1,000 Hz", price: 3990, coating: "dry", switchType: "mechanical", sideButtons: "multi", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm", "Claw"], l: ["Palm", "Claw"] }, note: "ตัวยาว 128.8 มม. พร้อมปุ่มด้านข้างหลายปุ่ม" },
      { id: "tb-burst-2", brand: "Turtle Beach (ROCCAT)", model: "Burst II Pro / Burst II Air", is2026: false, released: "2025-10", sensor: "Owl-Eye 30K (PAW3950)", sensorTags: ["custom_pro", "paw3950_all"], shape: "Sym", hump: "back", length: 122.2, width: 67.3, gripWidth: 59.0, gripEst: false, height: 39.2, weight: 52, weightLabel: "47–57g", polling: "8K / 1K", price: 3890, coating: "dry", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: ["Claw"] }, note: "ท้ายกว้าง 67.3 มม. (เอวจับ 59.0 มม.) รองรับอุ้งมือสาย Claw ดีมาก" },
      { id: "tb-kone-2-air", brand: "Turtle Beach (ROCCAT)", model: "Kone II Air", is2026: false, released: "2024-09", sensor: "Owl-Eye 26K (PAW3395)", sensorTags: ["custom_pro", "paw3395"], shape: "Ergo", hump: "front", length: 130.2, width: 82.6, gripWidth: 64.0, gripEst: true, height: 44.1, weight: 110, weightLabel: "110g", polling: "1,000 Hz", price: 4290, coating: "sticky", switchType: "optical", sideButtons: "multi", fit: { s: [], sm: [], m: ["Palm"], ml: ["Palm"], l: ["Palm", "Claw"] }, bulky: true, note: "กว้างและใหญ่พิเศษ (82.6 มม.) มือกลางเหมาะ Palm เท่านั้น" },
      { id: "vaxee-np01-ergo", brand: "VAXEE", model: "NP-01 Ergo Wireless", is2026: true, released: "2026-09", sensor: "VAXEE Core1 (PAW3955)", sensorTags: ["custom_pro", "paw3955"], shape: "Asym", hump: "back", length: 120.0, width: 65.0, gripWidth: 59.2, gripEst: false, height: 39.0, weight: 58, weightLabel: "58g", polling: "8,000 Hz", price: 5290, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: ["Claw"] }, note: "รุ่นใหม่ปลายปี 2026 เซนเซอร์ Core1 + 8K ไร้สาย ผิวหนึบระดับโปร" },
      { id: "vaxee-np01s-v3", brand: "VAXEE", model: "NP-01S V3 Wireless", is2026: true, released: "2026-09", sensor: "VAXEE Core1 (PAW3955)", sensorTags: ["custom_pro", "paw3955"], shape: "Asym", hump: "flat", length: 120.0, width: 60.0, gripWidth: 56.4, gripEst: false, height: 36.0, weight: 59, weightLabel: "59g", polling: "8,000 Hz", price: 5290, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "อัปเกรด V3 ปลายปี 2026 รองรับ 8K ไร้สาย เอวแคบเตี้ย 36 มม." },
      { id: "vaxee-e1", brand: "VAXEE", model: "E1 Wireless", is2026: false, released: "2024-10", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 120.5, width: 65.0, gripWidth: 59.0, gripEst: false, height: 42.0, weight: 59, weightLabel: "59g", polling: "4,000 Hz", price: 5290, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: ["Claw"] }, note: "ทรง EC2 ปรับแต่งให้ท้ายกระชับขึ้น ผิวหนึบมาก" },
      { id: "vaxee-xe-v2", brand: "VAXEE", model: "XE v2 Wireless", is2026: false, released: "2025-04", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 124.0, width: 66.0, gripWidth: 61.3, gripEst: false, height: 39.0, weight: 59, weightLabel: "59–60g", polling: "4,000 Hz", price: 5290, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "ทรงสมมาตรขนาดกลาง-ใหญ่ จับสบาย" },
      { id: "vaxee-xe-s", brand: "VAXEE", model: "XE-S Wireless 4K", is2026: false, released: "2024-06", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "flat", length: 118.0, width: 64.0, gripWidth: 57.9, gripEst: false, height: 36.0, weight: 60, weightLabel: "60g", polling: "4,000 Hz", price: 4890, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "XE รุ่นย่อขนาด เตี้ย 36 มม." },
      { id: "vaxee-outset-ax", brand: "VAXEE", model: "OUTSET AX Wireless", is2026: false, released: "2023-10", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Ergo", hump: "back", length: 117.3, width: 67.0, gripWidth: 59.2, gripEst: false, height: 43.4, weight: 72, weightLabel: "72g", polling: "4,000 Hz", price: 4690, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw"], l: [] }, sizeOverride: "m", note: "สั้นแต่ท้ายอวบสูง 43.4 มม. มือกลางวาง Palm ได้เต็มฝ่ามือ" },
      { id: "vgn-f1-pro-max", brand: "VGN", model: "Dragonfly F1 Pro / Pro Max / MOBA", is2026: false, released: "2023-05", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 121.2, width: 63.5, gripWidth: 58.0, gripEst: true, height: 37.6, weight: 55, weightLabel: "49–55g", polling: "4,000 Hz", price: 1390, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "รุ่นสร้างชื่อตำนานความคุ้มค่า ทรงกลาง-เล็ก (121.2×63.5×37.6 มม.) เบา 49–55g" },
      { id: "vgn-f1-v5", brand: "VGN", model: "Dragonfly F1 V5 Ultra / Turbo+", is2026: true, released: "2026-07", sensor: "PixArt PAW3955 Extreme", sensorTags: ["paw3955"], shape: "Sym", hump: "mid", length: 121.5, width: 63.7, gripWidth: 58.0, gripEst: true, height: 37.8, weight: 53, weightLabel: "53–56g", polling: "8,000 Hz", price: 2290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "อัปเกรด ก.ค. 2026 ทรง F1 ยอดนิยมใส่ PAW3955 Extreme + ชิปคู่ Nordic 54LM20 + แบต 800mAh + Dual 8K" },
      { id: "vgn-f2-master", brand: "VGN", model: "Dragonfly F2 Ultra+ / Master+", is2026: false, released: "2025-12", sensor: "PixArt PAW3950 Extreme", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "flat", length: 122.4, width: 65.1, gripWidth: 58.5, gripEst: true, height: 38.3, weight: 50, weightLabel: "50–51g", polling: "8,000 Hz", price: 2190, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "ทรงเตี้ยโปร่งสไตล์ G-Wolves HTX หนัก 50g + ชิป Nordic 54L15 (Master+) + ชาร์จไว 3C + Dual 8K" },
      { id: "vgn-y2-master", brand: "VGN", model: "Dragonfly Y2 Master+ / Y2 V2", is2026: true, released: "2026-06", sensor: "PAW3955 (V2) / PAW3950", sensorTags: ["paw3955", "paw3950", "paw3950_all"], shape: "Asym", hump: "back", length: 119.0, width: 63.3, gripWidth: 57.6, gripEst: true, height: 39.4, weight: 47, weightLabel: "41–51g", polling: "8,000 Hz", price: 1990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Claw", "Fingertip"], ml: ["Claw"], l: [] }, note: "ทรงกึ่งเอียงสไตล์ VAXEE NP-01 ย่อส่วน (119 มม.) เด่น Claw/Pincer Claw + Y2 V2 ใช้ PAW3955" },
      { id: "vgn-dragonfly-3", brand: "VGN", model: "Dragonfly 3 Master GT / Turbo+", is2026: true, released: "2026-04", sensor: "PAW3955 Extreme / PAW3950", sensorTags: ["paw3955", "paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 125.0, width: 63.3, gripWidth: 58.9, gripEst: true, height: 40.0, weight: 56, weightLabel: "56–58g", polling: "8,000 Hz", price: 2390, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "ทรง GPX มีร่องนิ้ว (Comfort Grooves) + PAW3955 Extreme + Nordic 54LM20 + สวิตช์แสง Kailh 160M" },
      { id: "vgn-dragonfly-3-mini", brand: "VGN", model: "Dragonfly 3 Mini Turbo+", is2026: true, released: "2026-10", sensor: "PAW3955 Extreme / PAW3950", sensorTags: ["paw3955", "paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 118.0, width: 61.0, gripWidth: 56.8, gripEst: true, height: 38.0, weight: 49, weightLabel: "~49g", polling: "8,000 Hz", price: 2290, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่นย่อส่วนปลายปี 2026 (118×61×38 มม.) สำหรับมือเล็ก-กลางสาย Claw และ Fingertip" },
      { id: "vgn-falcon-3", brand: "VGN", model: "Falcon 3 Extreme+", is2026: true, released: "2026-09", sensor: "PixArt PAW3955 Extreme", sensorTags: ["paw3955"], shape: "Sym", hump: "mid", length: 127.0, width: 63.9, gripWidth: 59.8, gripEst: true, height: 39.9, weight: 57, weightLabel: "57g (±2g)", polling: "8,000 Hz", price: 2190, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "เปิดตัว ก.ย. 2026 ทรง Viper V3 Pro (127×63.9×39.9 มม.) + PAW3955 Extreme + ชาร์จไว 3C + 8K" },
      { id: "vgn-dragonfly-king", brand: "VGN", model: "Dragonfly King (NearLink 8K)", is2026: false, released: "2025-10", sensor: "PixArt PAW3950", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 119.0, width: 59.5, gripWidth: 55.6, gripEst: true, height: 38.7, weight: 55, weightLabel: "55g (±2g)", polling: "8,000 Hz", price: 1990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ตัวถังเพรียวแคบ (กว้าง 59.5 มม.) เชื่อมต่อ NearLink 8K เสถียรสูง + แบต 500mAh" },
      { id: "vxe-r1-pro", brand: "VXE / ATK", model: "VXE Dragonfly R1 Pro", is2026: false, released: "2023-11", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Sym", hump: "mid", length: 120.6, width: 64.1, gripWidth: 59.0, gripEst: true, height: 37.6, weight: 48, weightLabel: "48g", polling: "4,000 Hz", price: 1390, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่นคุ้มค่ายอดนิยม ทรงคล้าย Pulsar X2" },
      { id: "vxe-mad-r", brand: "VXE / ATK", model: "VXE MAD R / Major", is2026: false, released: "2024-08", sensor: "PAW3950 / 3395", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Sym", hump: "mid", length: 120.1, width: 63.2, gripWidth: 58.2, gripEst: true, height: 38.1, weight: 42, weightLabel: "40–42g", polling: "8,000 Hz", price: 1690, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ต่อยอด R1 ให้เบาลงเหลือ ~40g และรองรับ 8K" },
      { id: "atk-phantom", brand: "VXE / ATK", model: "ATK Blazing Sky Phantom", is2026: true, released: "2026-09", sensor: "PixArt PAW3955 Master", sensorTags: ["paw3955"], shape: "Sym", hump: "flat", length: 119.7, width: 62.5, gripWidth: 57.6, gripEst: true, height: 37.3, weight: 44, weightLabel: "44g", polling: "8,000 Hz", price: 2890, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "รุ่นใหม่ ก.ย. 2026 คาร์บอนไฟเบอร์คอมโพสิตเปลือกกลวง 44g ทรงแบนเตี้ยสไตล์ ULX เด่น Relaxed Claw & Fingertip" },
      { id: "atk-zero", brand: "VXE / ATK", model: "ATK Blazing Sky ZERO / ZERO+", is2026: true, released: "2026-09", sensor: "PAW3950 Ultra / 3955 Master (ZERO+)", sensorTags: ["paw3950", "paw3950_all", "paw3955"], shape: "Sym", hump: "mid", length: 120.1, width: 63.2, gripWidth: 58.2, gripEst: true, height: 38.1, weight: 39, weightLabel: "39–44g", polling: "8,000 Hz", price: 2390, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ตัวถังทึบ/โปร่งแสงไร้รู ต่อยอดทรง MAD R (Zero 39g ใช้ PAW3950 Ultra / Zero+ 44g ใช้ PAW3955 Master)" },
      { id: "atk-f1-v2", brand: "VXE / ATK", model: "ATK Blazing Sky F1 (Ult/V2)", is2026: true, released: "2026-01", sensor: "PixArt PAW3950 Ultra", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 118.0, width: 62.0, gripWidth: 56.5, gripEst: true, height: 39.0, weight: 40, weightLabel: "38–48g", polling: "8,000 Hz", price: 2190, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "เบาจัด 38–42g ทรงกะทัดรัดสาย Claw มือกลาง" },
      { id: "atk-x1-v2", brand: "VXE / ATK", model: "ATK Blazing Sky X1 (V2)", is2026: true, released: "2026-03", sensor: "PixArt PAW3950 Ultra", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 127.0, width: 64.0, gripWidth: 59.9, gripEst: true, height: 40.0, weight: 50, weightLabel: "48–54g", polling: "8,000 Hz", price: 2090, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: [], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "รุ่น V2 ปี 2026 ทรงเทียบเท่า Viper V3 Pro คุ้มค่ามาก" },
      { id: "atk-a9-ult", brand: "VXE / ATK", model: "ATK Dragonfly A9 (Ultra Max)", is2026: true, released: "2026-02", sensor: "PixArt PAW3950 Ultra", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 125.0, width: 63.5, gripWidth: 59.0, gripEst: true, height: 40.0, weight: 52, weightLabel: "47–55g", polling: "8,000 Hz", price: 1890, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw", "Fingertip"] }, note: "ทรงเทียบเท่า Superlight 2" },
      { id: "atk-u2", brand: "VXE / ATK", model: "ATK Blazing Sky U2", is2026: false, released: "2025-07", sensor: "PixArt PAW3950 Ultra", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 123.7, width: 64.6, gripWidth: 56.2, gripEst: true, height: 39.1, weight: 55, weightLabel: "55g", polling: "8,000 Hz", price: 1990, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Claw"], m: ["Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ทรงเอวเว้าแบบ ZOWIE U2 สำหรับสาย Claw โดยเฉพาะ" },
      { id: "atk-z1-v2", brand: "VXE / ATK", model: "ATK Blazing Sky Z1 V2 Ultimate", is2026: true, released: "2026-08", sensor: "PixArt PAW3950 Ultra", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 122.5, width: 66.8, gripWidth: 59.2, gripEst: true, height: 42.4, weight: 54, weightLabel: "54g", polling: "8,000 Hz", price: 2190, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "รุ่น V2 ปลายปี 2026 Ergo ไซซ์กลางสไตล์ EC2" },
      { id: "atk-duckbill", brand: "VXE / ATK", model: "ATK Duckbill", is2026: false, released: "2025-11", sensor: "PixArt PAW3950 Ultra", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 118.0, width: 62.5, gripWidth: 55.0, gripEst: false, height: 37.4, weight: 46, weightLabel: "~46g", polling: "8,000 Hz", price: 1790, coating: "sticky", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "หน้าแคบ (เอวจับ 55 มม.) ท้ายบาน 62.5 มม. โหนกหลังออกแบบเพื่อ Claw Grip โดยเฉพาะ" },
      { id: "wl-beast-miao", brand: "WLmouse", model: "Beast Miao", is2026: false, released: "2025-02", sensor: "PixArt PAW3950HS", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "flat", length: 91.0, width: 55.0, gripWidth: 52.5, gripEst: true, height: 34.0, weight: 31, weightLabel: "31g", polling: "8,000 Hz", price: 4590, coating: "exotic", switchType: "optical", sideButtons: "small", fit: { s: ["Claw", "Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "แมกนีเซียม 91 มม. ออกแบบเฉพาะ Fingertip Grip" },
      { id: "wl-beast-mini", brand: "WLmouse", model: "Beast X Mini Pro / Beast G Mini", is2026: true, released: "2026-06", sensor: "PAW3950HS / PAW3955", sensorTags: ["paw3950", "paw3950_all", "paw3955"], shape: "Sym", hump: "flat", length: 116.0, width: 58.0, gripWidth: 54.0, gripEst: true, height: 35.0, weight: 35, weightLabel: "34–36g", polling: "8,000 Hz", price: 4790, coating: "exotic", switchType: "optical", sideButtons: "small", fit: { s: ["Claw", "Fingertip"], sm: ["Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "แคบและเตี้ยมาก เหมาะ Fingertip หรือมือเล็ก" },
      { id: "wl-beast-med", brand: "WLmouse", model: "Beast X Pro V2 / Beast G Med", is2026: true, released: "2026-06", sensor: "PAW3950HS / PAW3955", sensorTags: ["paw3950", "paw3950_all", "paw3955"], shape: "Sym", hump: "flat", length: 122.0, width: 62.0, gripWidth: 57.5, gripEst: true, height: 37.0, weight: 40, weightLabel: "38–45g", polling: "8,000 Hz", price: 4990, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "เตี้ย 37 มม. คล้าย Finalmouse Lion แต่แข็งแรงกว่า เด่น Relaxed Claw & Fingertip" },
      { id: "wl-beast-max", brand: "WLmouse", model: "Beast X Max / Beast G Max", is2026: true, released: "2026-06", sensor: "PAW3950HS / PAW3955", sensorTags: ["paw3950", "paw3950_all", "paw3955"], shape: "Sym", hump: "mid", length: 126.0, width: 65.0, gripWidth: 60.0, gripEst: true, height: 39.0, weight: 43, weightLabel: "41–48g", polling: "8,000 Hz", price: 5190, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm"], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ไซซ์ใหญ่สุดในซีรีส์ Beast" },
      { id: "wl-huan", brand: "WLmouse", model: "HUAN (Magnesium)", is2026: true, released: "2026-04", sensor: "PixArt PAW3950HS", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 116.0, width: 61.0, gripWidth: 56.8, gripEst: true, height: 38.0, weight: 48, weightLabel: "48g", polling: "8,000 Hz", price: 4890, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ปี 2026 แมกนีเซียมทรงกระชับ โหนกสูงกว่า Beast Mini" },
      { id: "wl-huan-m", brand: "WLmouse", model: "HUAN M (Magnesium)", is2026: true, released: "2026-09", sensor: "PixArt PAW3950HS", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "mid", length: 122.0, width: 63.0, gripWidth: 58.6, gripEst: true, height: 39.0, weight: 50, weightLabel: "50g", polling: "8,000 Hz", price: 4990, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Claw", "Fingertip"], l: ["Fingertip"] }, note: "รุ่นใหม่ ก.ย. 2026 ไซซ์กลางจับได้ทั้ง Palm และ Claw" },
      { id: "wl-ying", brand: "WLmouse", model: "YING (Magnesium)", is2026: true, released: "2026-01", sensor: "PixArt PAW3950HS", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 119.0, width: 60.0, gripWidth: 55.2, gripEst: true, height: 37.0, weight: 47, weightLabel: "47g", polling: "8,000 Hz", price: 5490, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ปี 2026 ทรงแนว OP1 ที่โค้งมนและเบากว่า" },
      { id: "wl-sword-x", brand: "WLmouse", model: "Sword X", is2026: false, released: "2024-09", sensor: "PixArt PAW3950HS", sensorTags: ["paw3950", "paw3950_all"], shape: "Ergo", hump: "front", length: 123.0, width: 67.0, gripWidth: 59.5, gripEst: true, height: 42.0, weight: 47, weightLabel: "47g", polling: "8,000 Hz", price: 4990, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "Ergo แมกนีเซียม 47g" },
      { id: "wl-strider", brand: "WLmouse", model: "Strider", is2026: false, released: "2024-12", sensor: "PixArt PAW3950HS", sensorTags: ["paw3950", "paw3950_all"], shape: "Sym", hump: "back", length: 122.0, width: 66.0, gripWidth: 59.5, gripEst: true, height: 38.0, weight: 45, weightLabel: "45g", polling: "8,000 Hz", price: 4890, coating: "exotic", switchType: "optical", sideButtons: "standard", fit: { s: [], sm: ["Claw"], m: ["Claw"], ml: ["Claw", "Fingertip"], l: ["Claw", "Fingertip"] }, note: "ท้ายกว้างเว้าเอวสำหรับ Claw Grip" },
      { id: "zaopin-z1-pro", brand: "Zaopin", model: "Z1 Pro / Z1 Pro Max", is2026: false, released: "2024-06", sensor: "PixArt PAW3395", sensorTags: ["paw3395"], shape: "Asym", hump: "mid", length: 110.0, width: 62.0, gripWidth: 60.0, gripEst: false, height: 38.5, weight: 48, weightLabel: "46–52g", polling: "4K / 8K", price: 1350, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw", "Fingertip"], sm: ["Claw", "Fingertip"], m: ["Fingertip"], ml: ["Fingertip"], l: ["Fingertip"] }, note: "ทรงไข่สั้น (Orochi V2) ยอดฮิตสาย Fingertip & มือเล็ก" },
      { id: "zaopin-z2-mini", brand: "Zaopin", model: "Z2 Mini / Mini Max", is2026: false, released: "2025-03", sensor: "PAW3950 / 3395", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Asym", hump: "mid", length: 116.5, width: 62.0, gripWidth: 58.3, gripEst: false, height: 37.8, weight: 56, weightLabel: "56g", polling: "4K / 8K", price: 1790, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: ["Palm", "Claw"], sm: ["Claw", "Fingertip"], m: ["Claw", "Fingertip"], ml: ["Fingertip"], l: [] }, note: "เอียงเล็กน้อย + Hot-swap สวิตช์ได้โดยไม่ต้องบัดกรี" },
      { id: "zaopin-zpw", brand: "Zaopin", model: "ZPW / ZPW Max", is2026: false, released: "2025-06", sensor: "PAW3950 / 3395", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Ergo", hump: "front", length: 121.9, width: 65.0, gripWidth: 58.0, gripEst: false, height: 41.6, weight: 49, weightLabel: "47–51g", polling: "8,000 Hz", price: 1990, coating: "sticky", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "Ergo น้ำหนักเบา 47–51g สไตล์ SteelSeries Prime Mini" },
      { id: "zaopin-z2", brand: "Zaopin", model: "Z2 / Z2 Max", is2026: false, released: "2024-09", sensor: "PAW3950 / 3395", sensorTags: ["paw3950", "paw3950_all", "paw3395"], shape: "Asym", hump: "mid", length: 123.0, width: 64.0, gripWidth: 60.2, gripEst: false, height: 39.5, weight: 65, weightLabel: "65g", polling: "8,000 Hz", price: 1890, coating: "dry", switchType: "mechanical", sideButtons: "standard", fit: { s: [], sm: ["Palm", "Claw"], m: ["Palm", "Claw"], ml: ["Palm", "Claw"], l: ["Claw"] }, note: "ทรงกึ่ง Ergo สบายมือ เปลี่ยนสวิตช์ Hot-swap ได้" }
    ];

    const GAME_GROUPS = [
      {
        id: "tactical",
        title: "กลุ่ม 1: Tactical Precision",
        sub: "วางเป้า • หยุดคม • แก้เป้าเล็ก",
        games: [
          { id: "cs2", name: "Counter-Strike 2 (CS2)", short: "CS2", idealArchs: ["ergo", "mid_sym"], summary: "ลากแนวราบนิ่ง + คุมสเปรย์ (Ergo กลาง-ใหญ่ / Mid-Hump Sym)" },
          { id: "valorant", name: "VALORANT", short: "VALORANT", idealArchs: ["back_sym", "mid_sym"], summary: "Micro-flick แก้เป้าเฉียงขึ้น-ลง (Back-Hump / Mid-Hump Sym)" },
          { id: "r6x", name: "Rainbow Six Siege (Siege X)", short: "R6 Siege X", idealArchs: ["back_sym", "ergo"], summary: "Pixel Peek + กดปุ่มข้าง Lean ชัดๆ (Back-Hump / Medium Ergo)" },
          { id: "ron", name: "Ready or Not", short: "Ready or Not", idealArchs: ["ergo"], summary: "ถือมุมเช็กห้องช้าๆ ลดเมื่อย + ปุ่มข้างสั่งการ (Ergonomic)" }
        ]
      },
      {
        id: "tracking",
        title: "กลุ่ม 2: Fast Tracking & Verticality",
        sub: "เกมเร็ว • หัน 180° • เล็งบน-ล่าง",
        games: [
          { id: "overwatch", name: "Overwatch", short: "Overwatch", idealArchs: ["flat_sym", "mid_sym"], summary: "Tracking 360° + เล็งบนฟ้า เบา ≤55g (Low/Mid-Hump Sym)" },
          { id: "apex", name: "Apex Legends", short: "Apex Legends", idealArchs: ["flat_sym", "mid_sym"], summary: "Smooth Tracking ขณะ Strafe ไว (Low/Mid-Hump Sym)" },
          { id: "the_finals", name: "THE FINALS", short: "THE FINALS", idealArchs: ["flat_sym", "mid_sym"], summary: "เป้าลอยกลางอากาศ + Target Switch เบาสุด (Ultra-Light Sym)" },
          { id: "marathon", name: "Marathon (2026)", short: "Marathon", idealArchs: ["mid_sym"], summary: "Hybrid Tracking + Flick จังหวะเร็ว (Safe Shape Mid-Hump)" }
        ]
      },
      {
        id: "arcade",
        title: "กลุ่ม 3: Arcade Warfare",
        sub: "Target Switch • คุมปืนกล • ปุ่มอุปกรณ์",
        games: [
          { id: "cod_mw4", name: "CoD: Modern Warfare 4 (2026)", short: "CoD MW4", idealArchs: ["mid_sym", "ergo"], summary: "Target Switch 6v6 ไว / คุมปืนกลนิ่ง (Mid-Hump Sym / Light Ergo)" },
          { id: "bf6", name: "Battlefield 6 (+ RedSec)", short: "Battlefield 6", idealArchs: ["ergo", "multi_ergo"], summary: "แมตช์ยาว 30-45 นาที + ปุ่มขับยานพาหนะ (Light Ergo / Multi-Button)" }
        ]
      },
      {
        id: "extraction",
        title: "กลุ่ม 4: Extraction & Hardcore",
        sub: "ความอึด • ปุ่มข้าง • จัดกระเป๋า",
        games: [
          { id: "delta_force", name: "Delta Force", short: "Delta Force", idealArchs: ["ergo", "mid_sym"], summary: "สเปรย์ระยะกลาง + Lean กดสกิล (Light Ergo / Safe Sym)" },
          { id: "tarkov", name: "Escape from Tarkov", short: "Tarkov", idealArchs: ["ergo", "multi_ergo"], summary: "เล่นหลาย ชม. ลากของ + ปุ่มข้างชัด (Ergo กลาง-ใหญ่ / Multi-Button)" },
          { id: "abi", name: "Arena Breakout: Infinite", short: "ABI", idealArchs: ["ergo", "mid_sym"], summary: "ถือมุมรอ + Peek CQB ไว + ปุ่มข้างสะดวก (Light Ergo / Mid-Hump Sym)" },
          { id: "hunt", name: "Hunt: Showdown 1896", short: "Hunt 1896", idealArchs: ["ergo", "mid_sym"], summary: "One-Tap + นำเป้า Lead Shot นิ่งๆ (Medium Ergo / Safe Sym)" }
        ]
      }
    ];

    const ALL_GAMES_MAP = {};
    GAME_GROUPS.forEach(g => g.games.forEach(game => { ALL_GAMES_MAP[game.id] = { ...game, groupId: g.id, groupTitle: g.title }; }));

    const ARCHETYPE_INFO = {
      mid_sym: { label: "Mid-Hump Symmetrical (Safe Shape)", short: "Mid-Hump Sym" },
      back_sym: { label: "Back-Hump Symmetrical (หลังโด่ง)", short: "Back-Hump Sym" },
      flat_sym: { label: "Low-Hump / Flat Sym (หลังแบน)", short: "Low-Hump Sym" },
      ergo: { label: "Ergonomic (Ergo มือขวา)", short: "Ergonomic" },
      multi_ergo: { label: "Multi-Button Ergo (ปุ่มเสริมเยอะ)", short: "Multi-Button Ergo" }
    };

    const COATING_LABELS = {
      sticky: "Sticky Matte (หนึบเกาะมือ)",
      dry: "Dry Matte (แมตต์แห้ง)",
      exotic: "Magnesium / Carbon (โลหะ/คาร์บอน)"
    };
    const SWITCH_LABELS = {
      optical: "Optical (สวิตช์แสง)",
      mechanical: "Mechanical (กลไก)",
      magnetic: "Magnetic / HITS (แม่เหล็ก)"
    };
    const SIDEBTN_LABELS = {
      standard: "ปุ่มข้างมาตรฐาน (2 ปุ่ม)",
      multi: "Multi-Button (>2 ปุ่ม)",
      small: "ปุ่มข้างเล็ก/แคบ"
    };
    const PRICE_FILTER_LABELS = {
      all: "ทุกงบประมาณ",
      budget: "< 1,800 ฿",
      mid: "1,800 – 3,500 ฿",
      pro: "3,501 – 5,000 ฿",
      flagship: "> 5,000 ฿"
    };

    function getMouseArchetype(m) {
      if (m.bulky) return "multi_ergo";
      if (m.shape === "Ergo") return "ergo";
      if (m.hump === "back") return "back_sym";
      if (m.hump === "flat") return "flat_sym";
      return "mid_sym";
    }

    function formatGripWidth(m) {
      return `${m.gripEst ? "~" : ""}${m.gripWidth.toFixed(1)} mm`;
    }

    function evaluateMouseForGame(m, gameId) {
      const arch = getMouseArchetype(m);
      const isTinyFtip = m.length < 105;
      const smallSidePenalty = m.sideButtons === "small" ? 0.22 : 0;

      switch (gameId) {
        case "cs2":
          if (m.bulky || isTinyFtip) return { score: 0.1, reason: "" };
          if (m.shape === "Ergo" && m.length >= 118) return { score: Math.max(0.5, 1.0 - smallSidePenalty * 0.5), reason: "Ergo ลากแนวราบนิ่ง คุมสเปรย์ CS2 ดีเยี่ยม" };
          if (arch === "mid_sym" && m.length >= 117 && m.weight <= 70) return { score: Math.max(0.5, 0.96 - smallSidePenalty * 0.5), reason: "Safe Shape สมดุลทั้ง Flick และคุมสเปรย์" };
          if (m.shape === "Asym" && m.length >= 117) return { score: 0.85, reason: "ทรงกึ่งเอียงประคองแนวราบคล้าย Ergo" };
          if (arch === "back_sym" && m.length >= 116) return { score: 0.72, reason: "Back-Hump ช่วยหยุดเป้าและ Micro-adjust" };
          if (arch === "flat_sym" && m.length >= 118) return { score: 0.65, reason: "หลังเตี้ยขยับนิ้วละเอียดได้" };
          return { score: 0.4, reason: "" };

        case "valorant":
          if (m.bulky || isTinyFtip) return { score: 0.08, reason: "" };
          if (arch === "back_sym" && m.length >= 114 && m.weight <= 68) return { score: Math.max(0.6, 1.0 - smallSidePenalty * 0.4), reason: "Back-Hump ล็อกอุ้งมือ แก้เป้าบน-ล่างคม" };
          if (arch === "mid_sym" && m.length >= 115 && m.weight <= 65) return { score: Math.max(0.6, 0.96 - smallSidePenalty * 0.4), reason: "Mid-Hump Symmetrical สมดุล Flick บน-ล่างไว" };
          if (arch === "flat_sym" && m.length >= 114 && m.weight <= 56) return { score: 0.78, reason: "หลังเตี้ยเบา คล่องตัวแก้เป้าเฉียงไว" };
          if (m.shape === "Asym" && m.weight <= 65) return { score: 0.76, reason: "Asym กะทัดรัดแก้เป้าละเอียดดี" };
          if (m.shape === "Ergo" && m.weight <= 60 && m.length <= 125.5) return { score: 0.62, reason: "Ergo น้ำหนักเบา พอหมุนแก้เป้าแนวตั้งไหว" };
          return { score: 0.35, reason: "" };

        case "r6x":
          if (isTinyFtip) return { score: 0.1, reason: "" };
          if (arch === "back_sym" && m.length >= 115 && m.weight <= 70) {
            return {
              score: Math.max(0.55, 1.0 - smallSidePenalty),
              reason: m.sideButtons === "small" ? "Back-Hump คม แต่ปุ่มข้างเล็กอาจกด Lean ถี่ยาก" : "Back-Hump Micro-adjust คม + ปุ่มข้างมาตรฐาน"
            };
          }
          if (m.shape === "Ergo" && !m.bulky && m.length >= 118 && m.length <= 126.5 && m.weight <= 75) {
            return { score: Math.max(0.55, 0.96 - smallSidePenalty), reason: "Medium Ergo นิ่ง + กดปุ่มข้าง Lean/Gadget ถนัด" };
          }
          if (arch === "mid_sym" && m.length >= 116 && m.weight <= 70) return { score: Math.max(0.5, 0.86 - smallSidePenalty), reason: "Mid-Hump Sym คุมการสะบัดยิงในตึกสมดุล" };
          if (m.shape === "Asym" && m.length >= 116) return { score: 0.82, reason: "ทรงเอียงเล็กน้อยช่วยประคองตอน Pixel Peek" };
          if (m.bulky) return { score: 0.58, reason: "" };
          return { score: 0.42, reason: "" };

        case "ron":
          if (isTinyFtip) return { score: 0.08, reason: "" };
          if (m.shape === "Ergo" && !m.bulky && m.length >= 118) return { score: Math.max(0.55, 1.0 - smallSidePenalty), reason: "Ergo จับเต็มมือนิ่ง ลดเมื่อยเวลาเดินเช็กมุม" };
          if (m.shape === "Asym" && m.length >= 118) return { score: 0.85, reason: "Asym รองรับข้อมือเป็นธรรมชาติ" };
          if (arch === "mid_sym" && m.length >= 120) return { score: Math.max(0.5, 0.76 - smallSidePenalty), reason: "Safe Shape นิ่งเวลาค่อยๆ กวาดปืนเช็กห้อง" };
          if (m.bulky || m.sideButtons === "multi") return { score: 0.82, reason: "Multi-Button ตั้งปุ่มสั่งทีม/อุปกรณ์สะดวก" };
          return { score: 0.4, reason: "" };

        case "overwatch":
          if (m.bulky) return { score: 0.05, reason: "" };
          if ((m.shape === "Sym" || m.shape === "Asym") && (m.hump === "flat" || m.hump === "mid") && m.weight <= 55) return { score: 1.0, reason: "เบา ≤55g หลังเตี้ย-กลาง Tracking 360° และเล็งบนฟ้าลื่น" };
          if (arch === "back_sym" && m.weight <= 55) return { score: 0.86, reason: "สมมาตรเบา ≤55g หัน 180° คล่องตัว" };
          if ((m.shape === "Sym" || m.shape === "Asym") && m.weight <= 63) return { score: 0.74, reason: "สมมาตรคุม Tracking ได้ดี" };
          if (m.shape === "Ergo" && m.weight <= 55) return { score: 0.60, reason: "" };
          return { score: 0.3, reason: "" };

        case "apex":
          if (m.bulky) return { score: 0.05, reason: "" };
          if ((m.shape === "Sym" || m.shape === "Asym") && (m.hump === "flat" || m.hump === "mid") && m.weight <= 58) return { score: 1.0, reason: "Low/Mid-Hump เบา Smooth Tracking ขณะ Strafe ลื่น" };
          if (arch === "back_sym" && m.weight <= 56) return { score: 0.82, reason: "เบา ≤56g เปลี่ยนทิศทางลากซ้าย-ขวาไว" };
          if (m.shape === "Sym" && m.weight <= 65) return { score: 0.72, reason: "สมมาตรลากตามเป้าสมดุล" };
          if (m.shape === "Ergo" && m.weight <= 55) return { score: 0.62, reason: "" };
          return { score: 0.3, reason: "" };

        case "the_finals":
          if (m.bulky) return { score: 0.05, reason: "" };
          if (m.shape === "Sym" && (m.hump === "flat" || m.hump === "mid") && m.weight <= 50) return { score: 1.0, reason: "เบาสุดขีด ≤50g คุมกลางอากาศ & Target Switch ไว" };
          if (m.shape === "Sym" && m.weight <= 58) return { score: 0.85, reason: "สมมาตรน้ำหนักเบา คล่องตัวทุกแกน" };
          if (!m.bulky && m.weight <= 52) return { score: 0.70, reason: "" };
          return { score: 0.3, reason: "" };

        case "marathon":
          if (m.bulky || isTinyFtip) return { score: 0.1, reason: "" };
          if (arch === "mid_sym" && m.weight <= 65) return { score: 1.0, reason: "Safe Shape สมดุลทั้ง Tracking กลางและ Flick ประชิด" };
          if ((arch === "flat_sym" || arch === "back_sym") && m.length >= 114 && m.weight <= 60) return { score: 0.82, reason: "สมมาตรเบา คล่องตัวจังหวะปะทะเร็ว" };
          if (m.shape === "Ergo" && m.weight <= 60) return { score: 0.76, reason: "Light Ergo คุม Tracking ระยะกลางนิ่ง" };
          return { score: 0.4, reason: "" };

        case "cod_mw4":
          if (isTinyFtip) return { score: 0.1, reason: "" };
          if (arch === "mid_sym" && m.length >= 115 && m.weight <= 65) return { score: Math.max(0.65, 1.0 - smallSidePenalty * 0.6), reason: "Mid-Hump Sym Target Switching 6v6 ไว" };
          if (m.shape === "Ergo" && !m.bulky && m.weight <= 63) return { score: Math.max(0.65, 0.96 - smallSidePenalty * 0.6), reason: "Light Ergo คุมปืนกล Warzone/AR ยาวๆ นิ่ง" };
          if ((arch === "back_sym" || arch === "flat_sym") && m.length >= 115 && m.weight <= 60) return { score: 0.78, reason: "สมมาตรเบา สะบัด Slide/Dive ยิงไว" };
          if (m.bulky) return { score: 0.50, reason: "" };
          return { score: 0.4, reason: "" };

        case "bf6":
          if (isTinyFtip) return { score: 0.08, reason: "" };
          if (m.bulky || m.sideButtons === "multi") return { score: 0.98, reason: "Multi-Button Ergo ปุ่มซูม/อุปกรณ์/ขับรถถังครบ" };
          if (m.shape === "Ergo" && !m.bulky && m.weight <= 65 && m.length >= 118) return { score: Math.max(0.55, 1.0 - smallSidePenalty), reason: "Light Ergo เล่นแมตช์ยาวสบาย คุมปืนระยะไกลนิ่ง" };
          if (arch === "mid_sym" && m.length >= 119 && m.weight <= 68) return { score: Math.max(0.5, 0.78 - smallSidePenalty), reason: "Safe Shape ครอบคลุมตั้งแต่ CQB ยัน Sniper" };
          if (m.shape === "Ergo" && !m.bulky && m.length >= 118) return { score: 0.78, reason: "Ergo เล่นต่อเนื่อง 30-45 นาทีไม่เมื่อย" };
          return { score: 0.38, reason: "" };

        case "delta_force":
          if (isTinyFtip) return { score: 0.08, reason: "" };
          if (m.shape === "Ergo" && !m.bulky && m.weight <= 65 && m.length >= 117) return { score: Math.max(0.55, 1.0 - smallSidePenalty), reason: "Light Ergo ปุ่มข้างชัด คุมปืนกลาง-ไกลนิ่ง" };
          if (arch === "mid_sym" && m.length >= 117 && m.weight <= 65) return { score: Math.max(0.55, 0.96 - smallSidePenalty), reason: "Safe Shape คล่องตัวทั้ง Warfare & Operations" };
          if (m.shape === "Asym" && m.length >= 117) return { score: 0.82, reason: "ทรงกึ่งเอียงเหมาะกับการ Lean ยิงตามมุม" };
          if (m.bulky || m.sideButtons === "multi") return { score: 0.76, reason: "ปุ่มเสริมเยอะ กดสกิล/อุปกรณ์ทันใจ" };
          return { score: 0.4, reason: "" };

        case "tarkov":
          if (isTinyFtip) return { score: 0.05, reason: "" };
          if (m.bulky || m.sideButtons === "multi") return { score: 0.98, reason: "Multi-Button ตั้งคีย์ลัดสโคป/ไฟฉาย/VOIP สะดวกมาก" };
          if (m.shape === "Ergo" && !m.bulky && m.length >= 119) return { score: Math.max(0.5, 1.0 - smallSidePenalty), reason: "Ergo กลาง-ใหญ่ ถนอมข้อมือเวลาลากของ & ปุ่มข้างใหญ่" };
          if ((m.shape === "Asym" || arch === "mid_sym") && m.length >= 120) return { score: Math.max(0.5, 0.76 - smallSidePenalty), reason: "ขนาดเต็มมือ นิ่งเวลาส่องสโคปนานๆ" };
          return { score: 0.32, reason: "" };

        case "abi":
          if (isTinyFtip) return { score: 0.08, reason: "" };
          if (m.shape === "Ergo" && !m.bulky && m.weight <= 63 && m.length >= 117) return { score: Math.max(0.55, 1.0 - smallSidePenalty), reason: "Light Ergo คล่องตัว CQB และถือมุมนิ่ง" };
          if (arch === "mid_sym" && m.length >= 117 && m.weight <= 63) return { score: Math.max(0.55, 0.96 - smallSidePenalty), reason: "Safe Shape ไวต่อการ Peek ยิงประชิด" };
          if (m.shape === "Asym" && m.length >= 117 && m.weight <= 66) return { score: 0.82, reason: "ทรงกึ่งเอียงสมดุลถือมุมกับบุกประชิด" };
          if (m.bulky) return { score: 0.58, reason: "" };
          return { score: 0.4, reason: "" };

        case "hunt":
          if (isTinyFtip) return { score: 0.05, reason: "" };
          if (m.shape === "Ergo" && !m.bulky && m.length >= 118 && m.length <= 128.5) return { score: Math.max(0.55, 1.0 - smallSidePenalty * 0.5), reason: "Medium Ergo จับมั่นคง ลาก Lead Shot ระยะไกลนิ่ง" };
          if (arch === "mid_sym" && m.length >= 118 && m.weight <= 68) return { score: Math.max(0.55, 0.96 - smallSidePenalty * 0.5), reason: "Safe Shape คุม One-Tap ไม่สั่น" };
          if ((m.shape === "Asym" || arch === "back_sym") && m.length >= 118) return { score: 0.76, reason: "จับกระชับมั่นคงเวลาเล็งนัดเดียว" };
          return { score: 0.35, reason: "" };

        default:
          return { score: 1.0, reason: "" };
      }
    }

    function evaluateMouseGames(m) {
      if (state.games.length === 0) {
        return { pass: true, avgScore: 1, matchedGames: [], perGame: [], bestReason: "" };
      }
      const perGame = state.games.map(gid => ({
        gid,
        name: ALL_GAMES_MAP[gid].short,
        ...evaluateMouseForGame(m, gid)
      }));

      const matchedGames = perGame.filter(x => x.score >= 0.75);
      const avgScore = perGame.reduce((s, x) => s + x.score, 0) / perGame.length;
      const pass = state.gameMatchMode === "all"
        ? matchedGames.length === state.games.length
        : matchedGames.length >= 1;

      const sortedReasons = perGame.filter(x => x.reason).sort((a, b) => b.score - a.score);
      const bestReason = sortedReasons.length ? sortedReasons[0].reason : "";

      return { pass, avgScore, matchedGames, perGame, bestReason };
    }

    const THAI_MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
    function formatReleasedDate(ym) {
      const [year, month] = ym.split("-");
      return `${THAI_MONTHS[parseInt(month, 10) - 1] || ""} ${year}`;
    }
    function getMouseSizeClass(m) {
      if (m.sizeOverride) return m.sizeOverride;
      if (m.length < 114.0) return "xs";
      if (m.length < 119.0) return "s";
      if (m.length < 123.0) return "m";
      if (m.length < 126.5) return "ml";
      return "l";
    }

    const MOUSE_SIZE_LABELS = { xs: "เล็กมาก", s: "เล็ก", m: "กลาง", ml: "กลางค่อนใหญ่", l: "ใหญ่" };
    const HAND_LABELS = { all: "ทุกขนาดมือ", s: "เล็ก (<17 ซม.)", sm: "กลางค่อนเล็ก (17–18)", m: "กลาง (18–19)", ml: "กลางค่อนใหญ่ (19–20)", l: "ใหญ่ (>20 ซม.)" };
    const HAND_ROWS = [
      { key: "s", label: "เล็ก (<17)" }, { key: "sm", label: "กลางค่อนเล็ก" },
      { key: "m", label: "กลาง (18–19)" }, { key: "ml", label: "กลางค่อนใหญ่" }, { key: "l", label: "ใหญ่ (>20)" }
    ];
    const GRIP_LABELS = { all: "ทุกท่าจับ", Palm: "Palm Grip", Claw: "Claw Grip", Fingertip: "Fingertip Grip" };
    const CLAW_STYLE_LABELS = { all: "", relaxed: "Relaxed Claw", aggressive: "Aggressive Claw" };
    const HUMP_SHORT = { front: "โหนกค่อนหน้า-กลาง", mid: "โหนกกลาง", back: "โหนกหลัง", flat: "หลังแบน/เตี้ย" };
    const FINGER_LABELS = { normal: "นิ้วปกติ", long_fingers: "นิ้วยาว-ฝ่ามือสั้น (+เอื้อม)", short_fingers: "นิ้วสั้น-ฝ่ามือยาว (-เอื้อม)" };
    const HWIDTH_LABELS = { normal: "ฝ่ามือปกติ", wide: "ฝ่ามือกว้าง/อูม", narrow: "ฝ่ามือเรียว/แคบ" };
    const SHAPE_NAMES = { Sym: "Symmetrical", Ergo: "Ergonomic", Asym: "Asymmetrical" };
    const SENSOR_FILTER_LABELS = {
      all: "ทุกเซ็นเซอร์", paw3955: "PAW3955 / PAW NEXT I", paw3950: "PAW3950 / Ultra / HS",
      paw3950_all: "PAW3950-Based ทั้งหมด", paw3395: "PAW3395-Based", focus_pro: "Razer Focus Pro",
      hero2: "Logitech HERO 2", hero_all: "Logitech HERO ทุกรุ่น", rog_aimpoint: "ROG AimPoint Pro",
      pulsar_xs: "Pulsar XS-2 / XS-1", custom_pro: "Custom Pro"
    };
    const RELEASE_FILTER_LABELS = {
      all: "ทุกช่วงเวลา", late2026: "ปลายปี 2026 (ก.ค.–พ.ย.)", y2026: "ปี 2026 ทั้งหมด",
      y2025_2026: "ปี 2025 – 2026", legacy: "ปี 2024 หรือเก่ากว่า"
    };

    const BOUNDS = { len: { min: 73, max: 132 }, wid: { min: 54, max: 83 }, hei: { min: 28, max: 50 } };
    const HAND_AVG_CM = { all: 18.5, s: 16.3, sm: 17.5, m: 18.5, ml: 19.5, l: 20.8 };
    const NEXT_HAND = { s: "sm", sm: "m", m: "ml", ml: "l", l: null };
    const LONG_FINGER_MAX_LEN = { s: 121.0, sm: 126.5, m: 128.5, ml: 131.5, l: 135.0 };
    const LONG_FINGER_MIN_LEN = { s: 113.5, sm: 116.5, m: 118.0, ml: 120.0, l: 122.0 };
    const SHORT_FINGER_MAX_LEN = { s: 118.5, sm: 122.5, m: 125.0, ml: 127.5, l: 131.5 };

    // Geared across all 5 hand sizes for Relaxed Claw vs Aggressive Claw
    const CLAW_RULES = {
      s:   { minRelaxLen: 112.0, minFlatLen: 114.0, minFlatHei: 35.0, maxCompactAggLen: 116.5, maxAggLen: 120.5 },
      sm:  { minRelaxLen: 115.5, minFlatLen: 117.0, minFlatHei: 36.0, maxCompactAggLen: 118.5, maxAggLen: 124.0 },
      m:   { minRelaxLen: 117.5, minFlatLen: 118.0, minFlatHei: 36.0, maxCompactAggLen: 119.5, maxAggLen: 126.0 },
      ml:  { minRelaxLen: 119.5, minFlatLen: 120.0, minFlatHei: 36.0, maxCompactAggLen: 121.5, maxAggLen: 128.0 },
      l:   { minRelaxLen: 121.5, minFlatLen: 122.0, minFlatHei: 36.0, maxCompactAggLen: 123.5, maxAggLen: 130.0 },
      all: { minRelaxLen: 115.0, minFlatLen: 117.0, minFlatHei: 36.0, maxCompactAggLen: 118.5, maxAggLen: 128.0 }
    };

    const state = {
      hand: "all", grip: "all", clawStyle: "all", hump: "all", fingerRatio: "normal", handWidth: "normal",
      msize: "all", price: "all", coating: "all", switchType: "all", sideButtons: "all",
      sensor: "all", release: "all", brand: "all", shape: "all", weight: "all", sort: "newest", search: "",
      lenMin: BOUNDS.len.min, lenMax: BOUNDS.len.max, widMin: BOUNDS.wid.min, widMax: BOUNDS.wid.max, heiMin: BOUNDS.hei.min, heiMax: BOUNDS.hei.max,
      compareIds: [], customHandCm: null, customFingerCm: null, customWidthCm: null, widthMeasureMode: "with_thumb",
      games: [], gameMatchMode: "any"
    };

    const userHandLenInput = document.getElementById("userHandLen");
    const userFingerLenInput = document.getElementById("userFingerLen");
    const userHandWidthInput = document.getElementById("userHandWidth");
    const widthFieldHint = document.getElementById("widthFieldHint");
    const handAnalysisResult = document.getElementById("handAnalysisResult");
    const applyRangeBtn = document.getElementById("applyRangeBtn");
    const clearHandInputBtn = document.getElementById("clearHandInputBtn");
    const measureGuideToggle = document.getElementById("measureGuideToggle");
    const measureGuideDrawer = document.getElementById("measureGuideDrawer");
    const gameGroupsGrid = document.getElementById("gameGroupsGrid");
    const gameAnalysisResult = document.getElementById("gameAnalysisResult");
    const clearGamesBtn = document.getElementById("clearGamesBtn");
    const top5Section = document.getElementById("top5Section");
    const allListHeader = document.getElementById("allListHeader");
    const allListSub = document.getElementById("allListSub");
    const priceSelect = document.getElementById("priceSelect");
    const coatingSelect = document.getElementById("coatingSelect");
    const switchSelect = document.getElementById("switchSelect");
    const sideBtnSelect = document.getElementById("sideBtnSelect");
    const sensorSelect = document.getElementById("sensorSelect");
    const releaseSelect = document.getElementById("releaseSelect");
    const brandSelect = document.getElementById("brandSelect");
    const shapeSelect = document.getElementById("shapeSelect");
    const weightSelect = document.getElementById("weightSelect");
    const sortSelect = document.getElementById("sortSelect");
    const searchInput = document.getElementById("searchInput");
    const mouseGrid = document.getElementById("mouseGrid");
    const statusCondition = document.getElementById("statusCondition");
    const statusCount = document.getElementById("statusCount");
    const guideToggle = document.getElementById("guideToggle");
    const guideBox = document.getElementById("guideBox");
    const compareDock = document.getElementById("compareDock");
    const dockSlots = document.getElementById("dockSlots");
    const openCompareBtn = document.getElementById("openCompareBtn");
    const clearCompareBtn = document.getElementById("clearCompareBtn");
    const compareModal = document.getElementById("compareModal");
    const compareContent = document.getElementById("compareContent");
    const closeModalBtn = document.getElementById("closeModalBtn");

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
    }

    [...new Set(MICE_DATA.map(m => m.brand))].sort((a, b) => a.localeCompare(b)).forEach(name => {
      const opt = document.createElement("option");
      opt.value = name; opt.textContent = name;
      brandSelect.appendChild(opt);
    });

    gameGroupsGrid.innerHTML = GAME_GROUPS.map(group => `
      <div class="game-cat-card">
        <div class="game-cat-title">
          <span>${escapeHtml(group.title)}</span>
          <span class="game-cat-sub">${escapeHtml(group.sub)}</span>
        </div>
        <div class="game-pill-row">
          ${group.games.map(g => `<button type="button" class="game-pill" data-game="${g.id}">${escapeHtml(g.name)}</button>`).join("")}
        </div>
      </div>
    `).join("");

    function syncGamePillsUI() {
      document.querySelectorAll(".game-pill").forEach(btn => {
        btn.classList.toggle("active", state.games.includes(btn.dataset.game));
      });
      document.querySelectorAll("#gameModeBtns .mini-btn").forEach(btn => {
        btn.classList.toggle("mode-active", btn.dataset.gmode === state.gameMatchMode);
      });
    }

    function updateGameAnalysisBanner() {
      if (state.games.length === 0) {
        gameAnalysisResult.classList.remove("visible");
        gameAnalysisResult.innerHTML = "";
        return;
      }

      const archCounts = { mid_sym: 0, back_sym: 0, flat_sym: 0, ergo: 0, multi_ergo: 0 };
      state.games.forEach(gid => {
        ALL_GAMES_MAP[gid].idealArchs.forEach(a => { archCounts[a] = (archCounts[a] || 0) + 1; });
      });

      const sortedArchs = Object.entries(archCounts)
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1]);

      const topCount = sortedArchs.length ? sortedArchs[0][1] : 0;
      const sweetSpotArchs = sortedArchs.filter(([, cnt]) => cnt === topCount).map(([k]) => ARCHETYPE_INFO[k].label);

      const hasTracking = state.games.some(id => ALL_GAMES_MAP[id].groupId === "tracking");
      const hasTactical = state.games.some(id => ALL_GAMES_MAP[id].groupId === "tactical");
      const hasExtraction = state.games.some(id => ALL_GAMES_MAP[id].groupId === "extraction");
      const hasArcade = state.games.some(id => ALL_GAMES_MAP[id].groupId === "arcade");

      let mechInsight = "";
      if (state.games.length === 1) {
        mechInsight = ALL_GAMES_MAP[state.games[0]].summary;
      } else if (hasTactical && hasTracking) {
        mechInsight = "ผสม Tactical Precision + Fast Tracking → ต้องบาลานซ์ความนิ่งแก้เป้าเล็กกับการลาก 360° และน้ำหนักที่คล่องตัว (≤58g)";
      } else if (hasTactical && (hasExtraction || hasArcade)) {
        mechInsight = "ผสม Tactical + Warfare/Extraction → เน้นความนิ่งแนวราบ คุมสเปรย์/แรงดีดยาวๆ จับสบาย และปุ่มข้างกดง่าย";
      } else if (hasTracking && (hasExtraction || hasArcade)) {
        mechInsight = "ผสม Fast Tracking + Warfare/Extraction → ควรเลี่ยงเมาส์ใหญ่หนักเกินไป เลือกทรงสมมาตรสมดุลหรือ Lightweight Ergo (<62g)";
      } else {
        mechInsight = `เน้นกลไกการเล็งแนวเดียวกัน (${ALL_GAMES_MAP[state.games[0]].groupTitle}) → ดึงสเปกทรงที่ตรงสายที่สุดขึ้นมาให้`;
      }

      const selectedNames = state.games.map(id => ALL_GAMES_MAP[id].short).join(" + ");
      gameAnalysisResult.classList.add("visible");
      gameAnalysisResult.innerHTML = `
        <div class="game-analysis-top">
          <div>🎮 <strong>วิเคราะห์เกมที่เลือก (${state.games.length} เกม): ${escapeHtml(selectedNames)}</strong></div>
          <div style="color:var(--green-text);font-weight:700;">ทรงจุดร่วมแนะนำ: ${escapeHtml(sweetSpotArchs.join(" / "))}</div>
        </div>
        <div style="font-size:0.77rem;color:var(--chip-text);">
          • <strong>สรุปกลไกการเล็ง:</strong> ${escapeHtml(mechInsight)}
        </div>
      `;
    }

    document.querySelectorAll(".game-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        const gid = btn.dataset.game;
        const idx = state.games.indexOf(gid);
        if (idx > -1) state.games.splice(idx, 1);
        else state.games.push(gid);
        syncGamePillsUI();
        updateGameAnalysisBanner();
        render();
      });
    });

    document.querySelectorAll("#gameModeBtns .mini-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.gameMatchMode = btn.dataset.gmode;
        syncGamePillsUI();
        render();
      });
    });

    clearGamesBtn.addEventListener("click", () => {
      state.games = [];
      syncGamePillsUI();
      updateGameAnalysisBanner();
      render();
    });

    guideToggle.addEventListener("click", () => guideBox.classList.toggle("open"));
    measureGuideToggle.addEventListener("click", () => measureGuideDrawer.classList.toggle("open"));

    function setupRangeControl(prefix, boundKey, minKey, maxKey) {
      const minSlider = document.getElementById(`${prefix}MinSlider`);
      const maxSlider = document.getElementById(`${prefix}MaxSlider`);
      const minInput = document.getElementById(`${prefix}MinInput`);
      const maxInput = document.getElementById(`${prefix}MaxInput`);
      const fill = document.getElementById(`${prefix}Fill`);
      const readout = document.getElementById(`${prefix}Readout`);
      const { min, max } = BOUNDS[boundKey];
      function syncUI() {
        const curMin = state[minKey], curMax = state[maxKey];
        minSlider.value = curMin; maxSlider.value = curMax; minInput.value = curMin; maxInput.value = curMax;
        const leftPct = ((curMin - min) / (max - min)) * 100;
        const rightPct = ((curMax - min) / (max - min)) * 100;
        fill.style.left = `${leftPct}%`; fill.style.width = `${Math.max(0, rightPct - leftPct)}%`;
        readout.textContent = `${curMin} – ${curMax} mm`;
        minSlider.style.zIndex = curMin > (min + max) / 2 ? "4" : "2";
        maxSlider.style.zIndex = "3";
      }
      minSlider.addEventListener("input", () => { let v = parseFloat(minSlider.value); if (v > state[maxKey]) v = state[maxKey]; state[minKey] = v; syncUI(); render(); });
      maxSlider.addEventListener("input", () => { let v = parseFloat(maxSlider.value); if (v < state[minKey]) v = state[minKey]; state[maxKey] = v; syncUI(); render(); });
      minInput.addEventListener("change", () => { let v = parseFloat(minInput.value); if (Number.isNaN(v)) v = min; state[minKey] = Math.max(min, Math.min(v, state[maxKey])); syncUI(); render(); });
      maxInput.addEventListener("change", () => { let v = parseFloat(maxInput.value); if (Number.isNaN(v)) v = max; state[maxKey] = Math.min(max, Math.max(v, state[minKey])); syncUI(); render(); });
      syncUI();
      return syncUI;
    }

    const syncLenUI = setupRangeControl("len", "len", "lenMin", "lenMax");
    const syncWidUI = setupRangeControl("wid", "wid", "widMin", "widMax");
    const syncHeiUI = setupRangeControl("hei", "hei", "heiMin", "heiMax");

    function syncHandPillUI() { document.querySelectorAll("#handPills .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.hand === state.hand)); }
    function syncFingerPillUI() { document.querySelectorAll("#fingerPills .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.finger === state.fingerRatio)); }
    function syncWidthPillUI() { document.querySelectorAll("#widthRatioPills .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.hwidth === state.handWidth)); }
    function roundHalf(num) { return Math.round(num * 2) / 2; }

    function getEffectiveWidthWithThumbCm(handCm, rawWidthCm, mode) {
      if (rawWidthCm === null) return null;
      return mode === "palm_only" ? +(rawWidthCm + handCm * 0.068).toFixed(2) : rawWidthCm;
    }

    function buildBlueprint(handCm, fingerRatio, handWidthMode, effWidthWithThumbCm, grip, clawStyle) {
      const handMm = handCm * 10;
      let minL, maxL;

      if (grip === "Palm") {
        minL = Math.min(124.0, Math.max(110.0, handMm * 0.64));
        maxL = Math.max(119.0, handMm * 0.705);
      } else if (clawStyle === "relaxed") {
        minL = Math.min(122.0, Math.max(113.0, handMm * 0.645));
        maxL = Math.max(120.0, handMm * 0.675);
      } else if (clawStyle === "aggressive") {
        minL = Math.min(120.0, Math.max(109.0, handMm * 0.625));
        maxL = Math.max(118.5, handMm * 0.665);
      } else if (grip === "Claw") {
        minL = Math.min(120.0, Math.max(109.0, handMm * 0.625));
        maxL = Math.max(119.0, handMm * 0.685);
      } else if (grip === "Fingertip") {
        minL = BOUNDS.len.min;
        maxL = Math.max(116.0, handMm * 0.665);
      } else {
        minL = Math.min(122.0, Math.max(110.0, handMm * 0.63));
        maxL = Math.max(119.0, handMm * 0.70);
      }

      if (fingerRatio === "long_fingers") {
        if (grip !== "Fingertip") minL = Math.min(124.0, minL + 2.0);
        maxL += 2.5;
      } else if (fingerRatio === "short_fingers") {
        minL = Math.max(grip === "Fingertip" ? BOUNDS.len.min : 109.0, minL - 2.0);
        maxL = Math.max(minL + 5.0, maxL - 2.5);
      }

      const estWidthMm = effWidthWithThumbCm ? effWidthWithThumbCm * 10 : handMm * 0.525;
      const minGripCap = grip === "Palm" ? 58.5 : 57.5;
      const maxGripCap = grip === "Palm" ? 66.0 : 63.0;
      let gripMin = Math.min(minGripCap, Math.max(53.0, estWidthMm * 0.575));
      let gripMax = Math.min(maxGripCap, Math.max(56.5, estWidthMm * 0.635));

      if (handWidthMode === "wide") {
        gripMin = Math.min(minGripCap, Math.max(gripMin, handCm >= 18.0 ? 57.5 : 56.0));
        gripMax = Math.min(maxGripCap, Math.max(gripMax, gripMin + 5.0));
      } else if (handWidthMode === "narrow") {
        gripMax = Math.min(gripMax, grip === "Palm" ? 60.5 : 57.5);
        gripMin = Math.min(gripMin, 53.0);
      }

      const maxWidMin = gripMin + 5.0;
      const maxWidMax = Math.max(maxWidMin + 2.0, gripMax + 5.5);

      let heiMin = 37.0, heiMax = 41.0;
      let recHump = "โหนกกลาง / โหนกหลังลาดนุ่ม";
      let recShape = "Symmetrical (สมมาตร)";

      if (grip === "Palm") {
        heiMin = 39.5; heiMax = 44.5;
        recHump = "โหนกค่อนหน้า-กลาง (Ergo) หรือ โหนกกลางสูง";
        recShape = "Ergonomic หรือ Symmetrical เต็มมือ";
      } else if (clawStyle === "relaxed") {
        heiMin = 36.0; heiMax = 39.5;
        recHump = "โหนกกลาง / หลังแบนยาวพอดีมือ / โหนกหลังไม่ชัน (~36–39.5 mm)";
        recShape = handWidthMode === "narrow" ? "Symmetrical หน้า-ท้ายแคบ" : "Symmetrical หรือ Ergo กระชับ";
      } else if (clawStyle === "aggressive") {
        heiMin = 36.0; heiMax = 39.0;
        recHump = "โหนกหลังชัน (Rear Hump) หรือ ทรงสั้นกะทัดรัด";
        recShape = "Symmetrical (เอวคอด/ตรง)";
      } else if (grip === "Fingertip") {
        heiMin = 28.0; heiMax = 38.0;
        recHump = "หลังแบน / เตี้ย (Low-Profile)";
        recShape = "Symmetrical (โปร่งท้าย)";
      } else if (handWidthMode === "narrow") {
        heiMin = 36.5; heiMax = 39.5;
        recShape = "Symmetrical หน้าแคบ";
      }

      return {
        lenMin: Math.max(BOUNDS.len.min, Math.min(BOUNDS.len.max, roundHalf(minL))),
        lenMax: Math.max(BOUNDS.len.min, Math.min(BOUNDS.len.max, roundHalf(maxL))),
        gripMin: roundHalf(gripMin),
        gripMax: roundHalf(gripMax),
        widMin: Math.max(BOUNDS.wid.min, Math.min(BOUNDS.wid.max, roundHalf(maxWidMin))),
        widMax: Math.max(BOUNDS.wid.min, Math.min(BOUNDS.wid.max, roundHalf(maxWidMax))),
        heiMin, heiMax, recHump, recShape
      };
    }

    function updateHandBanner() {
      if (state.customHandCm === null) {
        handAnalysisResult.classList.remove("visible", "warn");
        handAnalysisResult.innerHTML = "";
        applyRangeBtn.disabled = true;
        return;
      }
      if (state.customHandCm < 12 || state.customHandCm > 26) {
        handAnalysisResult.classList.add("visible", "warn");
        handAnalysisResult.innerHTML = `<span>⚠️ กรุณากรอกความยาวมือรวมในช่วง <strong>12.0 – 26.0 ซม.</strong></span>`;
        applyRangeBtn.disabled = true;
        return;
      }

      let fingerMsg = escapeHtml(FINGER_LABELS[state.fingerRatio]);
      if (state.customFingerCm !== null) {
        if (state.customFingerCm <= 3 || state.customFingerCm >= state.customHandCm * 0.75) {
          fingerMsg = `<span style="color:var(--amber-text)">ความยาวนิ้วกลางดูผิดปกติ</span>`;
        } else {
          const fPct = +((state.customFingerCm / state.customHandCm) * 100).toFixed(1);
          fingerMsg = `นิ้วกลาง <strong>${fPct}%</strong> (${escapeHtml(FINGER_LABELS[state.fingerRatio])})`;
        }
      }

      let effWidthCm = null;
      let widthMsg = escapeHtml(HWIDTH_LABELS[state.handWidth]);
      if (state.customWidthCm !== null) {
        if (state.customWidthCm <= 4 || state.customWidthCm > state.customHandCm) {
          widthMsg = `<span style="color:var(--amber-text)">ความกว้างฝ่ามือดูผิดปกติ</span>`;
        } else {
          effWidthCm = getEffectiveWidthWithThumbCm(state.customHandCm, state.customWidthCm, state.widthMeasureMode);
          const wPct = +((effWidthCm / state.customHandCm) * 100).toFixed(1);
          const modeText = state.widthMeasureMode === "palm_only"
            ? `เฉพาะฝ่ามือ ${state.customWidthCm} ≈ ${effWidthCm} ซม.รวมโป้ง`
            : `รวมนิ้วโป้ง`;
          widthMsg = `ความกว้าง <strong>${wPct}%</strong> (${modeText} → ${escapeHtml(HWIDTH_LABELS[state.handWidth])})`;
        }
      }

      const bp = buildBlueprint(state.customHandCm, state.fingerRatio, state.handWidth, effWidthCm, state.grip, state.clawStyle);
      applyRangeBtn.disabled = false;
      handAnalysisResult.classList.remove("warn");
      handAnalysisResult.classList.add("visible");
      handAnalysisResult.innerHTML = `
        <div>
          ✅ <strong>ผลวิเคราะห์มือคุณ (${state.customHandCm} ซม.):</strong>
          ระดับ <strong>${escapeHtml(HAND_LABELS[state.hand])}</strong> • ${fingerMsg} • ${widthMsg}
        </div>
        <div style="color:var(--green-text);font-weight:700;">
          พิมพ์เขียวแนะนำ: ยาว ${bp.lenMin}–${bp.lenMax} mm | เอวจับจริง (Grip Width) ${bp.gripMin}–${bp.gripMax} mm
        </div>
      `;
    }

    function handleCustomHandInputs() {
      const hVal = parseFloat(userHandLenInput.value);
      const fVal = parseFloat(userFingerLenInput.value);
      const wVal = parseFloat(userHandWidthInput.value);
      state.customHandCm = Number.isNaN(hVal) ? null : hVal;
      state.customFingerCm = Number.isNaN(fVal) ? null : fVal;
      state.customWidthCm = Number.isNaN(wVal) ? null : wVal;

      if (state.customHandCm !== null && state.customHandCm >= 12 && state.customHandCm <= 26) {
        let handKey = "m";
        if (state.customHandCm < 17.0) handKey = "s";
        else if (state.customHandCm < 18.0) handKey = "sm";
        else if (state.customHandCm <= 19.0) handKey = "m";
        else if (state.customHandCm <= 20.0) handKey = "ml";
        else handKey = "l";
        state.hand = handKey;
        syncHandPillUI();

        if (state.customFingerCm !== null && state.customFingerCm > 3 && state.customFingerCm < state.customHandCm * 0.75) {
          const fPct = +((state.customFingerCm / state.customHandCm) * 100).toFixed(1);
          state.fingerRatio = fPct >= 47.0 ? "long_fingers" : fPct <= 42.0 ? "short_fingers" : "normal";
          syncFingerPillUI();
        }
        if (state.customWidthCm !== null && state.customWidthCm > 4 && state.customWidthCm <= state.customHandCm) {
          const effW = getEffectiveWidthWithThumbCm(state.customHandCm, state.customWidthCm, state.widthMeasureMode);
          const wPct = +((effW / state.customHandCm) * 100).toFixed(1);
          state.handWidth = wPct >= 56.0 ? "wide" : wPct <= 49.0 ? "narrow" : "normal";
          syncWidthPillUI();
        }
      }
      updateHandBanner();
      render();
    }

    userHandLenInput.addEventListener("input", handleCustomHandInputs);
    userFingerLenInput.addEventListener("input", handleCustomHandInputs);
    userHandWidthInput.addEventListener("input", handleCustomHandInputs);

    document.querySelectorAll('input[name="widthMeasureMode"]').forEach(radio => {
      radio.addEventListener("change", e => {
        state.widthMeasureMode = e.target.value;
        widthFieldHint.textContent = state.widthMeasureMode === "palm_only"
          ? "เฉพาะหน้าฝ่ามือ 4 นิ้ว (ไม่รวมนิ้วโป้ง เช่น 8.0)"
          : "ขอบนอกนิ้วโป้งที่แนบชิด → สันมือฝั่งนิ้วก้อย (เช่น 9.4)";
        if (state.customHandCm !== null) handleCustomHandInputs();
      });
    });

    applyRangeBtn.addEventListener("click", () => {
      if (state.customHandCm === null || state.customHandCm < 12 || state.customHandCm > 26) return;
      const effW = getEffectiveWidthWithThumbCm(state.customHandCm, state.customWidthCm, state.widthMeasureMode);
      const bp = buildBlueprint(state.customHandCm, state.fingerRatio, state.handWidth, effW, state.grip, state.clawStyle);
      state.lenMin = bp.lenMin; state.lenMax = Math.max(bp.lenMin, bp.lenMax);
      state.widMin = bp.widMin; state.widMax = Math.max(bp.widMin, bp.widMax);
      syncLenUI(); syncWidUI(); render();
    });

    clearHandInputBtn.addEventListener("click", () => {
      userHandLenInput.value = ""; userFingerLenInput.value = ""; userHandWidthInput.value = "";
      state.customHandCm = null; state.customFingerCm = null; state.customWidthCm = null;
      updateHandBanner(); render();
    });

    function evaluateErgonomics(mouse) {
      const { hand, grip, clawStyle, fingerRatio, handWidth } = state;
      let baseMatched = false, unlockedByLongFingers = false;

      if (hand !== "all" && grip !== "all") {
        baseMatched = mouse.fit[hand].includes(grip);
        if (!baseMatched && fingerRatio === "long_fingers" && (grip === "Claw" || grip === "Fingertip") && !mouse.bulky) {
          const nextH = NEXT_HAND[hand];
          if (nextH && mouse.fit[nextH].includes(grip) && mouse.length <= LONG_FINGER_MAX_LEN[hand]) {
            baseMatched = true; unlockedByLongFingers = true;
          }
        }
      } else if (hand !== "all") {
        baseMatched = mouse.fit[hand].length > 0;
        if (!baseMatched && fingerRatio === "long_fingers" && !mouse.bulky) {
          const nextH = NEXT_HAND[hand];
          if (nextH && (mouse.fit[nextH].includes("Claw") || mouse.fit[nextH].includes("Fingertip")) && mouse.length <= LONG_FINGER_MAX_LEN[hand]) {
            baseMatched = true; unlockedByLongFingers = true;
          }
        }
      } else if (grip !== "all") {
        baseMatched = Object.values(mouse.fit).some(arr => arr.includes(grip));
      } else {
        baseMatched = true;
      }

      if (!baseMatched) return { match: false, unlockedByLongFingers: false };

      if (fingerRatio === "long_fingers") {
        if (hand !== "all" && grip !== "Fingertip" && mouse.length < LONG_FINGER_MIN_LEN[hand] && mouse.height < 41.5) return { match: false, unlockedByLongFingers: false };
        if (hand === "all" && grip !== "Fingertip" && mouse.length < 116.5 && mouse.height < 41.5) return { match: false, unlockedByLongFingers: false };
      } else if (fingerRatio === "short_fingers") {
        if (hand !== "all" && mouse.length > SHORT_FINGER_MAX_LEN[hand]) return { match: false, unlockedByLongFingers: false };
        if (hand === "all" && mouse.length > 125.5) return { match: false, unlockedByLongFingers: false };
      }

      if (handWidth === "wide") {
        const minGripW = (hand === "m" || hand === "ml" || hand === "l") ? 57.5 : 56.0;
        if (mouse.gripWidth < minGripW) return { match: false, unlockedByLongFingers: false };
      } else if (handWidth === "narrow") {
        const maxGripW = grip === "Palm" ? 61.5 : 58.8;
        if (mouse.gripWidth > maxGripW) return { match: false, unlockedByLongFingers: false };
      }

      if (clawStyle !== "all") {
        const gripsForScope = hand !== "all"
          ? (unlockedByLongFingers && NEXT_HAND[hand] ? mouse.fit[NEXT_HAND[hand]] : mouse.fit[hand])
          : Object.values(mouse.fit).flat();
        if (!gripsForScope.includes("Claw")) return { match: false, unlockedByLongFingers: false };

        const cr = CLAW_RULES[hand] || CLAW_RULES.all;

        if (clawStyle === "relaxed") {
          const supportsPalm = gripsForScope.includes("Palm");
          const supportsFlatRelaxed = mouse.hump === "flat" && mouse.length >= cr.minFlatLen && mouse.height >= cr.minFlatHei;
          const supportiveHump = mouse.hump === "mid" || mouse.hump === "front" || (mouse.hump === "back" && mouse.height >= 37.0) || supportsFlatRelaxed;
          if ((!supportsPalm && !supportiveHump) || mouse.length < cr.minRelaxLen) return { match: false, unlockedByLongFingers: false };
        } else if (clawStyle === "aggressive") {
          if (mouse.bulky || mouse.weight > 85) return { match: false, unlockedByLongFingers: false };
          if (hand !== "all" && mouse.length > cr.maxAggLen) return { match: false, unlockedByLongFingers: false };
          const isRearLock = mouse.hump === "back";
          const isCompactClaw = mouse.length <= cr.maxCompactAggLen;
          if (!isRearLock && !isCompactClaw) return { match: false, unlockedByLongFingers: false };
        }
      }

      return { match: true, unlockedByLongFingers };
    }

    function matchesSecondary(mouse) {
      if (state.hump !== "all" && mouse.hump !== state.hump) return false;
      if (state.msize !== "all" && getMouseSizeClass(mouse) !== state.msize) return false;
      if (state.price === "budget" && mouse.price >= 1800) return false;
      if (state.price === "mid" && (mouse.price < 1800 || mouse.price > 3500)) return false;
      if (state.price === "pro" && (mouse.price <= 3500 || mouse.price > 5000)) return false;
      if (state.price === "flagship" && mouse.price <= 5000) return false;
      if (state.coating !== "all" && mouse.coating !== state.coating) return false;
      if (state.switchType !== "all" && mouse.switchType !== state.switchType) return false;
      if (state.sideButtons !== "all" && mouse.sideButtons !== state.sideButtons) return false;
      if (mouse.length < state.lenMin || mouse.length > state.lenMax) return false;
      if (mouse.width < state.widMin || mouse.width > state.widMax) return false;
      if (mouse.height < state.heiMin || mouse.height > state.heiMax) return false;
      if (state.sensor !== "all" && !(mouse.sensorTags || []).includes(state.sensor)) return false;
      if (state.release === "late2026" && mouse.released < "2026-07") return false;
      if (state.release === "y2026" && !mouse.released.startsWith("2026")) return false;
      if (state.release === "y2025_2026" && mouse.released < "2025-01") return false;
      if (state.release === "legacy" && mouse.released >= "2025-01") return false;
      if (state.brand !== "all" && mouse.brand !== state.brand) return false;
      if (state.shape !== "all" && mouse.shape !== state.shape) return false;
      if (state.weight === "ultralight" && mouse.weight > 40) return false;
      if (state.weight === "superlight" && (mouse.weight <= 40 || mouse.weight > 55)) return false;
      if (state.weight === "light" && (mouse.weight <= 55 || mouse.weight > 65)) return false;
      if (state.weight === "mid" && mouse.weight <= 65) return false;
      if (state.search.trim() !== "") {
        const q = state.search.trim().toLowerCase();
        const searchable = `${mouse.brand} ${mouse.model} ${mouse.sensor} ${HUMP_SHORT[mouse.hump]} ${ARCHETYPE_INFO[getMouseArchetype(mouse)].label} ${COATING_LABELS[mouse.coating]} ${SWITCH_LABELS[mouse.switchType]} ${mouse.released} ${mouse.note}`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }
      return true;
    }

    function scoreForTop5(m, bp, unlockedByLongFingers, gameEval) {
      let physScore = 0;
      const reasons = [];
      const targetL = (bp.lenMin + bp.lenMax) / 2;
      const halfSpanL = Math.max(2.5, (bp.lenMax - bp.lenMin) / 2);
      if (m.length >= bp.lenMin && m.length <= bp.lenMax) {
        physScore += 30 - (Math.abs(m.length - targetL) / halfSpanL) * 4;
        reasons.push(`ยาว ${m.length} mm อยู่ในช่วงพอดีมือ`);
      } else {
        const overL = m.length < bp.lenMin ? bp.lenMin - m.length : m.length - bp.lenMax;
        physScore += Math.max(0, 22 - overL * 3.2);
      }

      const targetGW = (bp.gripMin + bp.gripMax) / 2;
      const halfSpanGW = Math.max(2.0, (bp.gripMax - bp.gripMin) / 2);
      if (m.gripWidth >= bp.gripMin && m.gripWidth <= bp.gripMax) {
        physScore += 30 - (Math.abs(m.gripWidth - targetGW) / halfSpanGW) * 4;
        reasons.push(`เอวจับจริง ${formatGripWidth(m)} พอดีหน้ามือ`);
      } else {
        const overGW = m.gripWidth < bp.gripMin ? bp.gripMin - m.gripWidth : m.gripWidth - bp.gripMax;
        physScore += Math.max(0, 20 - overGW * 4.5);
      }

      if (m.height >= bp.heiMin && m.height <= bp.heiMax) physScore += 12;
      else physScore += Math.max(0, 10 - (m.height < bp.heiMin ? bp.heiMin - m.height : m.height - bp.heiMax) * 2.5);

      const cr = CLAW_RULES[state.hand] || CLAW_RULES.all;
      if (state.clawStyle === "relaxed") {
        if (m.hump === "mid" || (m.hump === "back" && m.height >= 37.0 && m.height <= 39.2)) {
          physScore += 8; reasons.push(`${HUMP_SHORT[m.hump]} ${m.height} mm สมดุล Relaxed Claw`);
        } else if (m.hump === "flat" && m.length >= cr.minFlatLen && m.height >= cr.minFlatHei) {
          physScore += 8; reasons.push(`หลังแบน/เตี้ย ${m.height} mm วางอุ้งมือ Relaxed Claw สบาย`);
        } else if (m.hump === "front") {
          physScore += 5; reasons.push(`Ergo ${m.height} mm ประคอง Relaxed Claw สบายมือ`);
        }
      } else if (state.clawStyle === "aggressive") {
        if (m.hump === "back") {
          physScore += 9; reasons.push(`โหนกหลัง ${m.height} mm ล็อกอุ้งมือ Aggressive Claw คม`);
        } else if (m.length <= cr.maxCompactAggLen) {
          physScore += 6; reasons.push(`ตัวถังสั้น ${m.length} mm หักนิ้วคุม Aggressive Claw คล่อง`);
        } else {
          physScore += 2;
        }
      } else if (state.grip === "Palm") {
        if (m.hump === "front" || m.hump === "mid") {
          physScore += 8; reasons.push(`${HUMP_SHORT[m.hump]} สูง ${m.height} mm ค้ำอุ้งมือเต็ม`);
        }
      } else {
        physScore += 6;
        if (m.height >= bp.heiMin && m.height <= bp.heiMax) reasons.push(`${HUMP_SHORT[m.hump]} สูง ${m.height} mm`);
      }

      if (state.handWidth === "narrow" && state.grip !== "Palm") {
        if (m.shape === "Sym") { physScore += 12; reasons.push("ทรง Symmetrical หน้าแคบคุมละเอียดง่าย"); }
        else if (m.shape === "Asym") physScore += 8;
        else physScore += 2;
      } else if (state.grip === "Palm") {
        physScore += m.shape === "Ergo" ? 12 : 8;
      } else {
        physScore += m.shape === "Sym" ? 10 : 8;
      }

      if (m.released >= "2026-01") physScore += 3.5;
      else if (m.released >= "2025-01") physScore += 2.2;
      else physScore += 1;

      if (m.sensorTags.some(t => ["paw3955", "paw3950", "paw3950_all", "focus_pro", "hero2", "rog_aimpoint", "pulsar_xs"].includes(t))) physScore += 2.5;
      if (!m.bulky && m.weight <= 55) physScore += 2;
      else if (!m.bulky && m.weight <= 63) physScore += 1;
      if (m.coating === "sticky") physScore += 0.8;
      if (unlockedByLongFingers) physScore -= 2;

      let finalScore = physScore;
      if (state.games.length > 0 && gameEval) {
        const fullMatchBonus = gameEval.matchedGames.length === state.games.length ? 4 : 0;
        const gameScore100 = Math.min(100, gameEval.avgScore * 100 + fullMatchBonus);
        finalScore = physScore * 0.70 + gameScore100 * 0.30;
        if (gameEval.bestReason) reasons.unshift(gameEval.bestReason);
      }

      const pct = Math.max(60, Math.min(99, Math.round(finalScore)));
      if (reasons.length === 0) reasons.push(`${SHAPE_NAMES[m.shape]} • ${m.sensor}`);
      return { score: finalScore, pct, reasons: reasons.slice(0, 3) };
    }

    function renderGameFitBadge(gameEval) {
      if (state.games.length === 0 || !gameEval) return "";
      const matched = gameEval.matchedGames.length;
      const total = state.games.length;
      const isFull = matched === total;
      const names = gameEval.matchedGames.map(x => x.name).join(", ");
      const label = total === 1
        ? `🎮 เหมาะกับ ${names}`
        : isFull
          ? `🎮 ตรงจุดร่วมครบ ${matched}/${total} เกม`
          : `🎮 ตรง ${matched}/${total} เกม (${names})`;
      return `<div class="game-fit-badge ${isFull ? "" : "partial"}">${escapeHtml(label)}</div>`;
    }

    function renderTop5(results) {
      if (results.length === 0) { top5Section.style.display = "none"; return; }
      top5Section.style.display = "block";

      const refHandCm = state.customHandCm && state.customHandCm >= 12 && state.customHandCm <= 26 ? state.customHandCm : HAND_AVG_CM[state.hand];
      const effWidthCm = (state.customHandCm && state.customWidthCm) ? getEffectiveWidthWithThumbCm(state.customHandCm, state.customWidthCm, state.widthMeasureMode) : null;
      const bp = buildBlueprint(refHandCm, state.fingerRatio, state.handWidth, effWidthCm, state.grip, state.clawStyle);

      const ranked = results
        .map(({ mouse, unlockedByLongFingers, gameEval }) => ({
          mouse,
          gameEval,
          ...scoreForTop5(mouse, bp, unlockedByLongFingers, gameEval)
        }))
        .sort((a, b) => b.score - a.score || b.mouse.released.localeCompare(a.mouse.released))
        .slice(0, 20);

      const gameSummary = state.games.length
        ? ` + เกม ${state.games.map(id => ALL_GAMES_MAP[id].short).join(", ")}`
        : "";
      const profileSummary = state.customHandCm
        ? `วิเคราะห์จากมือจริง ${state.customHandCm} ซม.${effWidthCm ? ` × กว้าง ${effWidthCm} ซม. (รวมโป้ง)` : ""}${gameSummary}`
        : `วิเคราะห์จากโปรไฟล์ ${HAND_LABELS[state.hand]} + ${state.clawStyle !== "all" ? CLAW_STYLE_LABELS[state.clawStyle] : GRIP_LABELS[state.grip]}${gameSummary}`;

      top5Section.innerHTML = `
        <div class="top5-head">
          <div class="top5-title-wrap">
            <h2>🏆 Top ${ranked.length} เมาส์ที่เหมาะกับคุณที่สุด (แนะนำก่อนดูทั้งหมด)</h2>
            <p>${escapeHtml(profileSummary)} • คัดจากความยาว, เอวจับจริง (Grip Width), ความสูง/โหนก${state.games.length ? ", เกม FPS + ปุ่มข้าง," : ""} น้ำหนัก และเซ็นเซอร์</p>
            <div class="blueprint-pills">
              <span class="bp-chip">พิมพ์เขียวยาว: <strong>${bp.lenMin}–${bp.lenMax} mm</strong></span>
              <span class="bp-chip">เอวจับจริง (Grip Width): <strong>${bp.gripMin}–${bp.gripMax} mm</strong></span>
              <span class="bp-chip">Max Width: <strong>${bp.widMin}–${bp.widMax} mm</strong></span>
              <span class="bp-chip">สูงแนะนำ: <strong>${bp.heiMin}–${bp.heiMax} mm</strong></span>
              <span class="bp-chip">โหนก/ทรง: <strong>${escapeHtml(bp.recHump)} • ${escapeHtml(bp.recShape)}</strong></span>
              ${state.games.length ? `<span class="bp-chip">เกมที่เล่น: <strong>${escapeHtml(state.games.map(id => ALL_GAMES_MAP[id].short).join(" + "))}</strong></span>` : ""}
            </div>
          </div>
        </div>
        <div class="top5-grid">
          ${ranked.map((item, idx) => {
            const m = item.mouse;
            const isSelected = state.compareIds.includes(m.id);
            const selIdx = state.compareIds.indexOf(m.id);
            const archShort = ARCHETYPE_INFO[getMouseArchetype(m)].short;
            return `
              <div class="top5-card ${isSelected ? "card-selected" : ""}">
                <div class="top5-rank-row">
                  <span class="rank-badge">#${idx + 1} แนะนำ</span>
                  <span class="score-badge">Match ${item.pct}%</span>
                </div>
                ${renderGameFitBadge(item.gameEval)}
                <div>
                  <div style="font-size:0.72rem;color:var(--muted);font-weight:700;">${escapeHtml(m.brand)} • ~${m.price.toLocaleString()} ฿ • ${escapeHtml(archShort)}</div>
                  <div class="top5-model">${escapeHtml(m.model)}</div>
                </div>
                <div class="top5-sub">ยาว ${m.length} • เอว ${formatGripWidth(m)} • สูง ${m.height} mm<br />${escapeHtml(m.weightLabel)} • ${escapeHtml(m.sensor)}</div>
                <div class="top5-reasons">${item.reasons.map(r => `<span>${escapeHtml(r)}</span>`).join("")}</div>
                <button class="compare-btn ${isSelected ? "selected" : ""}" onclick="toggleCompare('${m.id}')">
                  ${isSelected ? `✓ เลือกเทียบ (${selIdx === 0 ? "A" : "B"})` : "+ เปรียบเทียบ"}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    function renderFitRow(handKey, handText, grips) {
      const isRowHighlighted = state.hand === handKey;
      const chipsHtml = grips.length
        ? grips.map(g => {
            const isMatch = (state.hand === "all" || state.hand === handKey) && (state.grip === "all" || state.grip === g) && (state.hand !== "all" || state.grip !== "all");
            return `<span class="grip-chip ${isMatch ? "chip-match" : ""}">${escapeHtml(g)}</span>`;
          }).join("")
        : `<span class="grip-none">ไม่แนะนำ</span>`;
      return `<div class="fit-row ${isRowHighlighted ? "row-highlight" : ""}"><span class="fit-hand-label">${handText}</span><div class="fit-grips">${chipsHtml}</div></div>`;
    }

    function updateDock() {
      if (state.compareIds.length === 0) { compareDock.classList.remove("visible"); return; }
      compareDock.classList.add("visible");
      const items = state.compareIds.map(id => MICE_DATA.find(m => m.id === id)).filter(Boolean);
      dockSlots.innerHTML = items.map((m, idx) => `
        <div class="dock-slot">
          <strong style="color:${idx === 0 ? "var(--accent-deep)" : "var(--amber-text)"}">${idx === 0 ? "A" : "B"}:</strong>
          <span>${escapeHtml(m.brand)} ${escapeHtml(m.model)}</span>
          <button onclick="toggleCompare('${m.id}')" title="นำออก">✕</button>
        </div>
      `).join("");
      if (items.length === 1) dockSlots.innerHTML += `<span style="font-size:0.82rem;color:var(--muted);">เลือกอีก 1 รุ่นเพื่อเปรียบเทียบ</span>`;
      openCompareBtn.disabled = items.length !== 2;
    }

    window.toggleCompare = function(id) {
      const idx = state.compareIds.indexOf(id);
      if (idx > -1) state.compareIds.splice(idx, 1);
      else { if (state.compareIds.length >= 2) state.compareIds.shift(); state.compareIds.push(id); }
      updateDock(); render();
    };

    function formatDiff(aVal, bVal, unit) {
      const diff = +(bVal - aVal).toFixed(1);
      if (diff === 0) return `<span class="diff-badge">เท่ากัน</span>`;
      return `<span class="diff-badge">${diff > 0 ? "+" : ""}${diff} ${unit}</span>`;
    }

    function openCompareModal() {
      const a = MICE_DATA.find(m => m.id === state.compareIds[0]);
      const b = MICE_DATA.find(m => m.id === state.compareIds[1]);
      if (!a || !b) return;
      const maxL = Math.max(a.length, b.length, 135), maxW = Math.max(a.width, b.width, 85), maxGW = Math.max(a.gripWidth, b.gripWidth, 72), maxH = Math.max(a.height, b.height, 52), maxWt = Math.max(a.weight, b.weight, 115);
      const barBlock = (label, valA, valB, max, unit) => `
        <div class="cmp-bar-item">
          <div class="cmp-bar-label"><span>${label}</span><span><strong style="color:var(--accent-deep)">A: ${valA}${unit}</strong> vs <strong style="color:var(--amber-text)">B: ${valB}${unit}</strong></span></div>
          <div class="bar-track"><div class="bar-fill-a" style="width:${(valA / max * 100).toFixed(1)}%"></div></div>
          <div class="bar-track"><div class="bar-fill-b" style="width:${(valB / max * 100).toFixed(1)}%"></div></div>
        </div>
      `;
      const fitRowsHtml = HAND_ROWS.map(r => `
        <tr><th>มือ${r.label}</th>
        <td>${a.fit[r.key].length ? a.fit[r.key].map(g => `<span class="grip-chip chip-match">${g}</span>`).join(" ") : `<span class="grip-none">ไม่แนะนำ</span>`}</td>
        <td>${b.fit[r.key].length ? b.fit[r.key].map(g => `<span class="grip-chip chip-match">${g}</span>`).join(" ") : `<span class="grip-none">ไม่แนะนำ</span>`}</td></tr>
      `).join("");

      let gameCompareRow = "";
      if (state.games.length > 0) {
        const evalA = evaluateMouseGames(a);
        const evalB = evaluateMouseGames(b);
        const fmtGameList = ev => ev.matchedGames.length
          ? ev.matchedGames.map(x => `<span class="grip-chip chip-match">${escapeHtml(x.name)}</span>`).join(" ")
          : `<span class="grip-none">ไม่ตรงทรงหลักของเกมที่เลือก</span>`;
        gameCompareRow = `<tr><th>เข้ากับเกมที่เลือก (${state.games.length})</th><td>${fmtGameList(evalA)}</td><td>${fmtGameList(evalB)}</td></tr>`;
      }

      compareContent.innerHTML = `
        <div class="cmp-bars">
          ${barBlock("ความยาว (Length)", a.length, b.length, maxL, " mm")}
          ${barBlock("เอวจับจริง (Grip Width)", a.gripWidth, b.gripWidth, maxGW, " mm")}
          ${barBlock("ความกว้างสูงสุด (Max Width)", a.width, b.width, maxW, " mm")}
          ${barBlock("ความสูง (Height)", a.height, b.height, maxH, " mm")}
          ${barBlock("น้ำหนัก (Weight)", a.weight, b.weight, maxWt, " g")}
        </div>
        <table class="cmp-table">
          <thead><tr><th>หัวข้อเทียบ</th><th class="col-a">A: ${escapeHtml(a.brand)} ${escapeHtml(a.model)}</th><th class="col-b">B: ${escapeHtml(b.brand)} ${escapeHtml(b.model)}</th></tr></thead>
          <tbody>
            <tr><th>งบประมาณ / เปิดตัว</th><td>~${a.price.toLocaleString()} ฿ • ${escapeHtml(formatReleasedDate(a.released))}</td><td>~${b.price.toLocaleString()} ฿ • ${escapeHtml(formatReleasedDate(b.released))} ${formatDiff(a.price, b.price, "฿")}</td></tr>
            <tr><th>เซ็นเซอร์ (Sensor)</th><td style="color:var(--text-strong);font-weight:600">${escapeHtml(a.sensor)}</td><td style="color:var(--amber);font-weight:600">${escapeHtml(b.sensor)}</td></tr>
            <tr><th>ผิว / สวิตช์ / ปุ่มข้าง</th><td>${escapeHtml(COATING_LABELS[a.coating])} • ${escapeHtml(SWITCH_LABELS[a.switchType])} • ${escapeHtml(SIDEBTN_LABELS[a.sideButtons])}</td><td>${escapeHtml(COATING_LABELS[b.coating])} • ${escapeHtml(SWITCH_LABELS[b.switchType])} • ${escapeHtml(SIDEBTN_LABELS[b.sideButtons])}</td></tr>
            <tr><th>สายทรงเมาส์ (5 สายหลัก)</th><td>${escapeHtml(ARCHETYPE_INFO[getMouseArchetype(a)].label)}</td><td>${escapeHtml(ARCHETYPE_INFO[getMouseArchetype(b)].label)}</td></tr>
            <tr><th>รูปทรง / ตำแหน่งโหนก</th><td>${SHAPE_NAMES[a.shape]} • ${HUMP_SHORT[a.hump]}</td><td>${SHAPE_NAMES[b.shape]} • ${HUMP_SHORT[b.hump]}</td></tr>
            <tr><th>เอวจับจริง (Grip Width)</th><td>${formatGripWidth(a)} (${a.gripEst ? "ประมาณจากทรง" : "คาลิปเปอร์จริง"})</td><td>${formatGripWidth(b)} (${b.gripEst ? "ประมาณจากทรง" : "คาลิปเปอร์จริง"}) ${formatDiff(a.gripWidth, b.gripWidth, "mm")}</td></tr>
            <tr><th>ขนาดตัวเมาส์ (Max)</th><td>เมาส์${MOUSE_SIZE_LABELS[getMouseSizeClass(a)]} (${a.length} × ${a.width} × ${a.height} mm)</td><td>เมาส์${MOUSE_SIZE_LABELS[getMouseSizeClass(b)]} (${b.length} × ${b.width} × ${b.height} mm) ${formatDiff(a.length, b.length, "mm (ยาว)")}</td></tr>
            <tr><th>น้ำหนัก / Polling</th><td>${escapeHtml(a.weightLabel)} • ${escapeHtml(a.polling)}</td><td>${escapeHtml(b.weightLabel)} • ${escapeHtml(b.polling)} ${formatDiff(a.weight, b.weight, "g")}</td></tr>
            ${gameCompareRow}
            ${fitRowsHtml}
            <tr><th>จุดเด่น</th><td style="color:var(--muted)">${escapeHtml(a.note)}</td><td style="color:var(--muted)">${escapeHtml(b.note)}</td></tr>
          </tbody>
        </table>
      `;
      compareModal.classList.add("open");
    }

    function render() {
      const results = [];
      for (const m of MICE_DATA) {
        if (!matchesSecondary(m)) continue;
        const ergo = evaluateErgonomics(m);
        if (!ergo.match) continue;
        const gameEval = evaluateMouseGames(m);
        if (!gameEval.pass) continue;
        results.push({ mouse: m, unlockedByLongFingers: ergo.unlockedByLongFingers, gameEval });
      }
      results.sort((ra, rb) => {
        const a = ra.mouse, b = rb.mouse;
        if (state.sort === "newest") return b.released.localeCompare(a.released) || a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model);
        if (state.sort === "oldest") return a.released.localeCompare(b.released) || a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model);
        if (state.sort === "priceAsc") return a.price - b.price || b.released.localeCompare(a.released);
        if (state.sort === "priceDesc") return b.price - a.price || b.released.localeCompare(a.released);
        if (state.sort === "weightAsc") return a.weight - b.weight || b.released.localeCompare(a.released);
        if (state.sort === "lengthAsc") return a.length - b.length || a.brand.localeCompare(b.brand);
        if (state.sort === "lengthDesc") return b.length - a.length || a.brand.localeCompare(b.brand);
        return a.brand.localeCompare(b.brand) || b.released.localeCompare(a.released) || a.model.localeCompare(b.model);
      });

      const gripText = state.clawStyle !== "all" ? CLAW_STYLE_LABELS[state.clawStyle] : GRIP_LABELS[state.grip];
      const extraTags = [];
      if (state.customHandCm !== null && state.customHandCm >= 12 && state.customHandCm <= 26) extraTags.push(`มือจริง ${state.customHandCm} ซม.`);
      if (state.games.length > 0) {
        const gModeTxt = state.gameMatchMode === "all" ? "ตรงทุกเกม" : "รวมเกมที่เลือก";
        extraTags.push(`เกม: ${state.games.map(id => ALL_GAMES_MAP[id].short).join(" + ")} (${gModeTxt})`);
      }
      if (state.price !== "all") extraTags.push(`งบ: ${PRICE_FILTER_LABELS[state.price]}`);
      if (state.coating !== "all") extraTags.push(`ผิว: ${COATING_LABELS[state.coating]}`);
      if (state.switchType !== "all") extraTags.push(`สวิตช์: ${SWITCH_LABELS[state.switchType]}`);
      if (state.sideButtons !== "all") extraTags.push(`ปุ่มข้าง: ${SIDEBTN_LABELS[state.sideButtons]}`);
      if (state.hump !== "all") extraTags.push(`โหนก: ${HUMP_SHORT[state.hump]}`);
      if (state.fingerRatio !== "normal") extraTags.push(FINGER_LABELS[state.fingerRatio]);
      if (state.handWidth !== "normal") extraTags.push(HWIDTH_LABELS[state.handWidth]);
      if (state.msize !== "all") extraTags.push(`เมาส์${MOUSE_SIZE_LABELS[state.msize]}`);
      if (state.sensor !== "all") extraTags.push(`เซ็นเซอร์: ${SENSOR_FILTER_LABELS[state.sensor]}`);
      if (state.release !== "all") extraTags.push(`ช่วงเปิดตัว: ${RELEASE_FILTER_LABELS[state.release]}`);
      if (state.lenMin > BOUNDS.len.min || state.lenMax < BOUNDS.len.max) extraTags.push(`ยาว ${state.lenMin}–${state.lenMax} mm`);
      if (state.widMin > BOUNDS.wid.min || state.widMax < BOUNDS.wid.max) extraTags.push(`กว้าง ${state.widMin}–${state.widMax} mm`);
      if (state.heiMin > BOUNDS.hei.min || state.heiMax < BOUNDS.hei.max) extraTags.push(`สูง ${state.heiMin}–${state.heiMax} mm`);

      statusCondition.innerHTML = `เงื่อนไข: <strong>${escapeHtml(HAND_LABELS[state.hand])}</strong> + <strong>${escapeHtml(gripText)}</strong>${extraTags.length ? ` + <strong>${escapeHtml(extraTags.join(" • "))}</strong>` : ""}`;
      statusCount.textContent = `พบ ${results.length} จาก ${MICE_DATA.length} รุ่น`;

      renderTop5(results);
      allListHeader.style.display = results.length > 0 ? "flex" : "none";
      allListSub.textContent = `แสดงทั้งหมด ${results.length} รุ่น (เรียงตามตัวเลือกที่กำหนด)`;

      if (results.length === 0) {
        mouseGrid.innerHTML = `<div class="empty-state"><h3>ไม่พบรุ่นเมาส์ที่ตรงกับเงื่อนไขนี้</h3><p style="margin-top:6px;">ลองขยายงบประมาณ ปรับผิวสัมผัส/สวิตช์/โหนก หรือเปลี่ยนโหมดจับคู่เกมเป็น "รวมรุ่นที่เหมาะกับเกมที่เลือก"</p></div>`;
        return;
      }

      mouseGrid.innerHTML = results.map(({ mouse: m, unlockedByLongFingers, gameEval }) => {
        const sizeCls = getMouseSizeClass(m), isSelected = state.compareIds.includes(m.id), selIdx = state.compareIds.indexOf(m.id);
        const dateClass = m.released.startsWith("2026") ? "is-2026" : m.released.startsWith("2025") ? "is-2025" : "";
        const archShort = ARCHETYPE_INFO[getMouseArchetype(m)].short;
        const coatClass = m.coating === "sticky" ? "good-pill" : "";
        const swClass = (m.switchType === "optical" || m.switchType === "magnetic") ? "good-pill" : "";
        const sideClass = m.sideButtons === "small" ? "warn-pill" : m.sideButtons === "multi" ? "good-pill" : "";
        return `
          <article class="card ${isSelected ? "card-selected" : ""}">
            <div class="card-top">
              <div>
                <div class="brand-row">
                  <span class="brand-tag">${escapeHtml(m.brand)}</span>
                  <span class="size-tag">เมาส์${MOUSE_SIZE_LABELS[sizeCls]}</span>
                  <span class="price-tag">~${m.price.toLocaleString()} ฿</span>
                  <span class="date-badge ${dateClass}">${escapeHtml(formatReleasedDate(m.released))}</span>
                  ${unlockedByLongFingers ? `<span class="ergo-reach-tag">เหมาะนิ้วยาว (+เอื้อม)</span>` : ""}
                </div>
                <h2 class="model-name">${escapeHtml(m.model)}</h2>
                <div class="arch-tag">${escapeHtml(archShort)}</div>
              </div>
              <span class="shape-badge">${SHAPE_NAMES[m.shape]}</span>
            </div>
            ${renderGameFitBadge(gameEval)}
            <div class="specs-row">
              <div class="spec-cell"><span>เซ็นเซอร์ (Sensor)</span><strong>${escapeHtml(m.sensor)}</strong></div>
              <div class="spec-cell"><span>ตำแหน่งโหนก (Hump)</span><strong>${escapeHtml(HUMP_SHORT[m.hump])}</strong></div>
              <div class="spec-cell"><span>ขนาด (ย×Maxก×ส)</span><strong>${m.length}×${m.width}×${m.height}</strong></div>
              <div class="spec-cell"><span>เอวจับจริง (Grip) / หนัก</span><strong style="color:var(--green-text)">${formatGripWidth(m)}</strong> <strong>• ${escapeHtml(m.weightLabel)}</strong></div>
            </div>
            <div class="meta-pills">
              <span class="meta-pill ${coatClass}">${escapeHtml(COATING_LABELS[m.coating])}</span>
              <span class="meta-pill ${swClass}">${escapeHtml(SWITCH_LABELS[m.switchType])}</span>
              <span class="meta-pill ${sideClass}">${escapeHtml(SIDEBTN_LABELS[m.sideButtons])}</span>
            </div>
            <div class="fit-matrix">${HAND_ROWS.map(r => renderFitRow(r.key, r.label, m.fit[r.key])).join("")}</div>
            <div class="card-footer">
              <div class="card-note">${escapeHtml(m.note)}</div>
              <button class="compare-btn ${isSelected ? "selected" : ""}" onclick="toggleCompare('${m.id}')">
                ${isSelected ? `✓ เลือกเทียบแล้ว (${selIdx === 0 ? "ตัว A" : "ตัว B"}) — กดเพื่อนำออก` : "+ เปรียบเทียบ (เทียบ 2 ตัวข้างกัน)"}
              </button>
            </div>
          </article>
        `;
      }).join("");
    }

    function syncGripAndClawPills() {
      document.querySelectorAll("#gripPills .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.grip === state.grip));
      document.querySelectorAll("#clawStyleRow .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.claw === state.clawStyle));
    }

    document.querySelectorAll("#handPills .pill-btn").forEach(btn => {
      btn.addEventListener("click", () => { state.hand = btn.dataset.hand; syncHandPillUI(); updateHandBanner(); render(); });
    });
    document.querySelectorAll("#gripPills .pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.grip = btn.dataset.grip;
        if (state.grip === "Palm" || state.grip === "Fingertip") state.clawStyle = "all";
        syncGripAndClawPills(); updateHandBanner(); render();
      });
    });
    document.querySelectorAll("#clawStyleRow .pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.clawStyle = btn.dataset.claw;
        if (state.clawStyle !== "all") state.grip = "Claw";
        syncGripAndClawPills(); updateHandBanner(); render();
      });
    });
    document.querySelectorAll("#humpPills .pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#humpPills .pill-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active"); state.hump = btn.dataset.hump; render();
      });
    });
    document.querySelectorAll("#fingerPills .pill-btn").forEach(btn => {
      btn.addEventListener("click", () => { state.fingerRatio = btn.dataset.finger; syncFingerPillUI(); updateHandBanner(); render(); });
    });
    document.querySelectorAll("#widthRatioPills .pill-btn").forEach(btn => {
      btn.addEventListener("click", () => { state.handWidth = btn.dataset.hwidth; syncWidthPillUI(); updateHandBanner(); render(); });
    });
    document.querySelectorAll("#mouseSizePills .pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#mouseSizePills .pill-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active"); state.msize = btn.dataset.msize; render();
      });
    });

    priceSelect.addEventListener("change", e => { state.price = e.target.value; render(); });
    coatingSelect.addEventListener("change", e => { state.coating = e.target.value; render(); });
    switchSelect.addEventListener("change", e => { state.switchType = e.target.value; render(); });
    sideBtnSelect.addEventListener("change", e => { state.sideButtons = e.target.value; render(); });
    sensorSelect.addEventListener("change", e => { state.sensor = e.target.value; render(); });
    releaseSelect.addEventListener("change", e => { state.release = e.target.value; render(); });
    brandSelect.addEventListener("change", e => { state.brand = e.target.value; render(); });
    shapeSelect.addEventListener("change", e => { state.shape = e.target.value; render(); });
    weightSelect.addEventListener("change", e => { state.weight = e.target.value; render(); });
    sortSelect.addEventListener("change", e => { state.sort = e.target.value; render(); });
    searchInput.addEventListener("input", e => { state.search = e.target.value; render(); });
    openCompareBtn.addEventListener("click", openCompareModal);
    closeModalBtn.addEventListener("click", () => compareModal.classList.remove("open"));
    compareModal.addEventListener("click", e => { if (e.target === compareModal) compareModal.classList.remove("open"); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") compareModal.classList.remove("open"); });
    clearCompareBtn.addEventListener("click", () => { state.compareIds = []; updateDock(); render(); });

    document.getElementById("resetBtn").addEventListener("click", () => {
      Object.assign(state, {
        hand: "all", grip: "all", clawStyle: "all", hump: "all", fingerRatio: "normal", handWidth: "normal",
        msize: "all", price: "all", coating: "all", switchType: "all", sideButtons: "all",
        sensor: "all", release: "all", brand: "all", shape: "all", weight: "all", sort: "newest", search: "",
        lenMin: BOUNDS.len.min, lenMax: BOUNDS.len.max, widMin: BOUNDS.wid.min, widMax: BOUNDS.wid.max, heiMin: BOUNDS.hei.min, heiMax: BOUNDS.hei.max,
        customHandCm: null, customFingerCm: null, customWidthCm: null, widthMeasureMode: "with_thumb",
        games: [], gameMatchMode: "any"
      });
      userHandLenInput.value = ""; userFingerLenInput.value = ""; userHandWidthInput.value = "";
      const defRadio = document.querySelector('input[name="widthMeasureMode"][value="with_thumb"]');
      if (defRadio) defRadio.checked = true;
      widthFieldHint.textContent = "ขอบนอกนิ้วโป้งที่แนบชิด → สันมือฝั่งนิ้วก้อย (เช่น 9.4)";
      updateHandBanner();
      syncGamePillsUI();
      updateGameAnalysisBanner();
      syncHandPillUI(); syncGripAndClawPills(); syncFingerPillUI(); syncWidthPillUI();
      document.querySelectorAll("#humpPills .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.hump === "all"));
      document.querySelectorAll("#mouseSizePills .pill-btn").forEach(b => b.classList.toggle("active", b.dataset.msize === "all"));
      priceSelect.value = "all"; coatingSelect.value = "all"; switchSelect.value = "all"; sideBtnSelect.value = "all";
      sensorSelect.value = "all"; releaseSelect.value = "all"; brandSelect.value = "all";
      shapeSelect.value = "all"; weightSelect.value = "all"; sortSelect.value = "newest"; searchInput.value = "";
      syncLenUI(); syncWidUI(); syncHeiUI(); render();
    });

    const themeToggle = document.getElementById("themeToggle");
    themeToggle.addEventListener("click", () => {
      const isNight = document.documentElement.getAttribute("data-theme") === "night";
      if (isNight) {
        document.documentElement.removeAttribute("data-theme");
        themeToggle.textContent = "🌙 โหมดกลางคืน";
      } else {
        document.documentElement.setAttribute("data-theme", "night");
        themeToggle.textContent = "☀️ โหมดพาสเทล";
      }
    });
    render();
