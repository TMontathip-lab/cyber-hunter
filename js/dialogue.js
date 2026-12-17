/* =========================================
   CYBER HUNTER
   DIALOGUE ENGINE
========================================= */

const CHAR = {

  akara: {
    name: 'ผู้บัญชาการอัครา',
    img: 'akara',
    side: 'L'
  },

  ivy: {
    name: 'เจ้าหน้าที่ไอวี่',
    img: 'ivy',
    side: 'R'
  },

  unknown: {
    name: 'UNKNOWN',
    img: null
  },

  sys: {
    name: 'ระบบ NEXUS',
    img: null
  },

  natee: {
    name: 'นที',
    img: 'natee',
    side: 'L'
  },

  irin: {
    name: 'ไอริน',
    img: 'irin',
    side: 'L'
  },

  phakin: {
    name: 'ภาคิน',
    img: 'phakin',
    side: 'L'
  },

  mintra: {
    name: 'มินตรา',
    img: 'mintra',
    side: 'L'
  },

  thanwa: {
    name: 'ธันวา',
    img: 'thanwa',
    side: 'L'
  },

  pimdao: {
    name: 'พิมพ์ดาว',
    img: 'pimdao',
    side: 'L'
  },

  tonkla: {
    name: 'ต้นกล้า',
    img: 'tonkla',
    side: 'L'
  },

  rinrada: {
    name: 'รินรดา',
    img: 'rinrada',
    side: 'L'
  },

  wayu: {
    name: 'วายุ',
    img: 'wayu',
    side: 'L'
  }

};

/* =========================================
   ORIGINAL VOICE SCRIPT — 69 RECORDINGS
========================================= */

const SCRIPT = {

  /* MISSION 01 */

  M01_AKR_01:
    "เจ้าหน้าที่ {nick} ขอบคุณที่มาถึงทันเวลา ตอนนี้ศูนย์วิจัย NEXUS อยู่ในสถานการณ์ฉุกเฉิน",

  M01_AKR_02:
    "เวลา 21:47 น. ไฟล์ข้อมูลสำคัญของ PROJECT X ถูกถ่ายโอนออกจากระบบ และกล้องวงจรปิดบางตัวหยุดทำงานก่อนหน้านั้นไม่นาน",

  M01_IVY_01:
    "สวัสดีค่ะ ฉันไอวี่ ผู้ช่วยสืบสวนของคุณ ฉันจะช่วยอธิบายระบบและให้คำใบ้เมื่อคุณต้องการนะคะ",

  M01_AKR_03:
    "มีอีกเรื่องที่ต้องให้คุณดู ระบบได้รับข้อความนี้เมื่อ 21:49 น.",

  M01_UNK_01:
    "คุณไม่มีทางรู้ว่าฉันเป็นใคร เพราะทุกสิ่งที่คุณเห็น อาจไม่ใช่ความจริง",

  M01_AKR_04:
    "จำไว้ว่าเราจะไม่สรุปจากสิ่งที่เห็นเพียงผิวเผิน ทุกข้อสรุปต้องมีหลักฐานรองรับ",

  M01_IVY_02:
    "เริ่มจากทำความรู้จักผู้ต้องสงสัยทั้ง 9 คนในฐานข้อมูลบุคคลก่อนเลยค่ะ ตามฉันมาเลย",

  /* MISSION 02 */

  M02_IVY_01:
    "นี่คือแฟ้มผู้ต้องสงสัยทั้ง 9 คนค่ะ เปิดดูทีละคน ดูหน้าที่ สิทธิ์เข้าถึงระบบ และคำให้การนะคะ",

  M02_IVY_02:
    "ลองดูหน้าที่ของแต่ละคนก่อนค่ะ คนที่ทำงานเกี่ยวกับการพัฒนาโครงการอาจอยู่คนละฝ่ายกับคนที่ดูแลระบบ",

  M02_IVY_03:
    "เปิดครบทั้ง 9 คนแล้วค่ะ อย่าลืมว่าสิทธิ์เข้าถึงระบบไม่ได้แปลว่าคนนั้นทำผิดนะ",

  /* MISSION 03 */

  M03_AKR_01:
    "ห้องวิจัยแห่งนี้คือจุดที่ข้อมูลถูกเข้าถึงครั้งสุดท้าย ตรวจดูทุกอย่างให้ละเอียด",

  M03_IVY_01:
    "แตะวัตถุที่เรืองแสงเพื่อตรวจสอบได้เลยค่ะ ถ้าติดขัดกดปุ่มคำใบ้มาหาฉันนะ",

  M03_IVY_02:
    "บัตรใบนี้เป็นของต้นกล้าค่ะ แต่การพบบัตรไม่ได้หมายความว่าเจ้าของบัตรเป็นผู้กระทำผิด",

  M03_IVY_03:
    "ได้ข้อมูลสำคัญแล้วค่ะ รหัสอุปกรณ์ยังถูกซ่อนด้วยสัญลักษณ์ ต้องถอดรหัสภายหลัง",

  M03_IVY_04:
    "สังเกตเห็นรอยหมึกตรงนั้นไหมคะ ดูเหมือนจะมีอะไรซ่อนอยู่ เราอาจต้องใช้อุปกรณ์พิเศษตรวจสอบ",

  M03_IVY_05:
    "ตอนนี้เรามีข้อมูลเบื้องต้นแล้วค่ะ ต่อไปเราต้องตรวจสอบระบบรักษาความปลอดภัยและภาพจากกล้องวงจรปิด",

  /* MISSION 04 */

  M04_IVY_01:
    "ประตูถูกล็อกเพราะระบบฉุกเฉินค่ะ ระบบยืนยันตัวตนของเจ้าหน้าที่สืบสวนยังทำงานอยู่ ลองหาตัวเลขที่หายไปเพื่อเปิดประตูนะคะ",

  M04_IVY_02:
    "ยังไม่ถูกต้องค่ะ ไม่เป็นไร ลองสังเกตความสัมพันธ์ของตัวเลขอีกครั้งนะคะ",

  M04_IVY_03:
    "เข้ามาได้แล้วค่ะ นี่คือห้องควบคุมระบบรักษาความปลอดภัย มาดูกันว่ากล้องกู้คืนอะไรได้บ้าง",

  /* MISSION 05 */

  M05_SYS_01:
    "พบข้อมูลภาพที่กู้คืนได้ 5 รายการ",

  M05_IVY_01:
    "ลำดับบางช่องยังไม่ถูกต้องค่ะ ลองตรวจดูช่องที่มีเครื่องหมายกากบาทแล้วสลับใหม่นะคะ",

  M05_SYS_02:
    "กล้องโถงต้อนรับยังบันทึกต่อเนื่องจนถึง 21:50 น. ต้นกล้ายังอยู่ในบริเวณโถงต้อนรับในช่วง 21:47 น.",

  M05_IVY_02:
    "น่าสนใจค่ะ ถ้าต้นกล้าอยู่ที่โถงต้อนรับในเวลาเกิดเหตุ เราต้องตรวจสอบต่อว่าทำไมบัญชีของเขาจึงปรากฏในระบบ",

  /* MISSION 06 */

  M06_IVY_01:
    "อุปกรณ์สำรองอยู่ในพื้นที่ที่เราเข้าไปหยิบเองไม่ได้ค่ะ แต่ SCOUT-01 ไปได้ คุณกำหนดชุดคำสั่งให้มันเดินไปเก็บได้เลยนะคะ",

  M06_IVY_02:
    "คำสั่งนี้ทำให้หุ่นยนต์ชนค่ะ ลองเปลี่ยนทิศทางตรงนั้นดูนะคะ",

  M06_IVY_03:
    "SCOUT-01 ถึงเป้าหมายแล้วค่ะ เก็บอุปกรณ์สำรองข้อมูลได้สำเร็จ",

  /* MISSION 07 */

  M07_IVY_01:
    "จำรอยหมึกที่พบในสมุดบันทึกได้ไหมคะ เรามีไฟฉาย UV ที่ช่วยตรวจข้อความที่มองไม่เห็นได้ ลองส่องไปบนหน้ากระดาษดูนะคะ",

  M07_IVY_02:
    "พบข้อความแล้วค่ะ ส่องต่อไปอีก ยังมีข้อความที่ซ่อนอยู่",

  M07_IVY_03:
    "ข้อความนี้ตรงกับข้อมูลการซ่อมบำรุงที่เราพบค่ะ ตอนนี้เราทราบแล้วว่าต้องตรวจสอบอุปกรณ์ในกลุ่ม M-03",

  /* MISSION 08 */

  M08_IVY_01:
    "เราได้รหัสอุปกรณ์ที่ถูกแทนด้วยสัญลักษณ์ค่ะ ลองใช้ตารางถอดรหัสเพื่อค้นหาหมายเลขจริงนะคะ",

  M08_IVY_02:
    "ลองดูตารางอีกครั้งนะคะ สัญลักษณ์แต่ละรูปทรงมีตัวเลขของมันเอง",

  M08_SYS_01:
    "ตรวจพบอุปกรณ์ 053 กลุ่มอุปกรณ์ M-03",

  M08_IVY_03:
    "ถอดรหัสสำเร็จค่ะ อุปกรณ์หมายเลข 053 อยู่ในกลุ่มที่เรากำลังตามหา",

  /* MISSION 09 */

  M09_IVY_01:
    "เราพบหมายเลขอุปกรณ์แล้วค่ะ ต่อไปต้องกู้คืนบันทึกระบบเพื่อดูว่าเกิดอะไรขึ้นในเวลา 21:47 น.",

  M09_SYS_01:
    "พบข้อมูลเสียหายบางส่วน ขั้นตอนกู้คืนไม่ถูกต้อง",

  M09_IVY_02:
    "ลองคิดว่าต้องเชื่อมต่ออุปกรณ์ก่อน แล้วค่อยตรวจสอบ ก่อนจะกู้คืนข้อมูลนะคะ",

  M09_SYS_02:
    "กู้คืนประวัติการถ่ายโอนสำเร็จ",

  M09_IVY_03:
    "ข้อมูลที่กู้คืนได้มีรายละเอียดเยอะเลยค่ะ ไว้เราตรวจสอบด้วยตัวเองกันต่อในภารกิจถัดไปนะคะ",

  /* MISSION 10 */

  M10_IVY_01:
    "สิ่งที่ปรากฏในบันทึกระบบอาจไม่ใช่เรื่องราวทั้งหมดค่ะ เราต้องตรวจสอบทั้งบัญชีผู้ใช้ เวลา และอุปกรณ์ที่เกี่ยวข้อง",

  M10_IVY_02:
    "ลองกรองตามหมายเลขอุปกรณ์ดูนะคะ จะเห็นว่าเหตุการณ์ไหนเกี่ยวข้องกับการถ่ายโอนไฟล์",

  M10_IVY_03:
    "ถูกต้องค่ะ ชื่อบัญชีผู้ใช้ไม่ได้ยืนยันตัวบุคคลเสมอไป ตอนนี้เราต้องสอบถามผู้ที่เกี่ยวข้องกับอุปกรณ์หมายเลข 053",

  /* MISSION 11 */

  M11_IVY_01:
    "ถามคำถามที่เกี่ยวข้องกับหลักฐานนะคะ แล้วบันทึกประโยคสำคัญลงแฟ้มคดีไว้",

  M11_NTE_01:
    "ผมลบเฉพาะไฟล์ทดสอบที่หมดอายุครับ ข้อมูลหลักของโครงการไม่ได้ถูกแตะต้อง",

  M11_IRN_01:
    "ฉันไม่เห็นด้วยกับการเปิดใช้งานก่อนระบบจะพร้อม แต่ฉันไม่มีเหตุผลที่จะทำลายงานวิจัยของตัวเองค่ะ",

  M11_PKN_01:
    "ผมได้รับแจ้งว่ากล้องบางตัวมีปัญหา จึงออกไปตรวจสอบตามขั้นตอนครับ",

  M11_MTR_01:
    "ฉันเข้ามาส่งงานออกแบบเท่านั้นค่ะ ไม่ได้ใช้งานระบบจัดเก็บข้อมูล",

  M11_THW_01:
    "ผมตรวจสอบระบบตามปกติครับ คืนนี้ผมไม่ได้ใช้อุปกรณ์หมายเลข 053 เลย",

  M11_PMD_01:
    "อุปกรณ์กลุ่ม M-03 ถูกเบิกไปโดยฝ่ายเทคนิคค่ะ รายละเอียดผู้รับอุปกรณ์น่าจะอยู่ในระบบทะเบียน",

  M11_TKL_01:
    "ผมคืนอุปกรณ์ตั้งแต่ก่อนสามทุ่มแล้วครับ หลังจากนั้นผมอยู่ที่โถงต้อนรับ ผมไม่ได้ขโมยข้อมูลจริง ๆ",

  M11_RNR_01:
    "ฉันได้รับการแจ้งเตือนเวลา 21:48 น. ค่ะ แต่การถ่ายโอนเกิดขึ้นก่อนหน้านั้นแล้ว",

  M11_WYU_01:
    "PROJECT X มีข้อมูลที่จำกัดการเข้าถึง แต่ผมยินดีให้ความร่วมมือกับการสืบสวน",

  /* MISSION 12 */

  M12_IVY_01:
    "เรามีคำให้การและหลักฐานหลายชิ้นแล้วค่ะ ลองเปรียบเทียบดูว่าข้อมูลส่วนไหนไม่สอดคล้องกัน",

  M12_IVY_02:
    "คู่นี้ยังไม่เกี่ยวข้องกันค่ะ ข้อมูลยังไม่เพียงพอ ลองจับคู่ใหม่ดูนะคะ",

  M12_IVY_03:
    "เราพบคำให้การที่ขัดแย้งกับหลักฐานแล้วค่ะ แต่ก่อนสรุปคดี เราต้องนำเหตุการณ์ทั้งหมดมาเรียงลำดับอีกครั้ง",

  /* MISSION 13 */

  M13_IVY_01:
    "นำเหตุการณ์ทั้งหมดมาเรียงบนกระดานสืบสวนนะคะ แล้วเลือกหลักฐานที่สนับสนุนแต่ละช่วงเวลา",

  M13_IVY_02:
    "เหตุการณ์นี้ยังไม่ตรงตำแหน่งค่ะ ลองดูเวลาที่ระบุในหลักฐานอีกครั้งนะคะ",

  M13_IVY_03:
    "ลำดับเหตุการณ์ครบถ้วนแล้วค่ะ ลองดูภาพรวมของคืนนั้นตั้งแต่ต้นจนจบ",

  /* MISSION 14 */

  M14_AKR_01:
    "เจ้าหน้าที่ คุณได้ตรวจสอบหลักฐานทั้งหมดแล้ว ถึงเวลาสรุปผลการสืบสวน",

  M14_AKR_02:
    "ใครคือผู้ที่อยู่เบื้องหลังการโจรกรรม PROJECT X และคุณมีหลักฐานอะไรสนับสนุนข้อสรุปนั้น",

  M14_AKR_03:
    "ข้อสรุปนี้ยังไม่สอดคล้องกับหลักฐานทั้งหมด ลองตรวจสอบข้อมูลอีกครั้ง",

  M14_IVY_01:
    "ลองกลับไปดูหลักฐานที่ยังไม่ได้เลือกนะคะ หลักฐานที่ดีต้องชี้ไปที่บุคคลเดียวกันได้",

  M14_SYS_01:
    "ยืนยันผลการสืบสวน",

  /* MISSION 15 */

  M15_THW_01:
    "ผมยอมรับครับ ผมได้รับข้อเสนอจากบริษัทคู่แข่งให้ส่งข้อมูล PROJECT X ไปให้พวกเขา",

  M15_THW_02:
    "ผมใช้ช่วงเวลาซ่อมบำรุงและอุปกรณ์ 053 เพื่อถ่ายโอนข้อมูล โดยทำให้ระบบแสดงบัญชีของต้นกล้า",

  M15_AKR_01:
    "หลักฐานทั้งหมดสอดคล้องกับผลการสืบสวนของคุณ ข้อมูลที่กู้คืนได้ยืนยันความเกี่ยวข้องของธันวากับเหตุการณ์",

  M15_TKL_01:
    "ขอบคุณมากครับ เจ้าหน้าที่ ที่ช่วยพิสูจน์ความจริงให้ผม",

  M15_IVY_01:
    "คุณทำได้ยอดเยี่ยมเลยค่ะ การสืบสวนครั้งนี้แสดงให้เห็นว่าข้อมูลเพียงชิ้นเดียวอาจไม่เพียงพอ เราต้องตรวจสอบหลายแหล่งก่อนตัดสินใจ",

  M15_AKR_02:
    "ในนามของศูนย์วิจัย NEXUS ผมขอชื่นชมความสามารถในการวิเคราะห์และการแก้ปัญหาของคุณ",

  M15_SYS_01:
    "ปิดคดีสำเร็จ"

};

Object.freeze(SCRIPT);

/* =========================================
   DIALOGUE CONTROLLER
========================================= */

const DialogueEngine = (() => {

  'use strict';

  const CONFIG = {

    typingSpeed: 24,

    tipDuration: 8000

  };

  let active = null;

  let tipTimer = null;

  let tipToken = 0;

  let playerNickname = '';

  let initialized = false;

  /* =========================================
     PLAYER NAME
  ========================================= */

  function setNickname(value) {

    playerNickname = String(

      value || ''

    ).trim();

  }

  function getNickname() {

    if (

      typeof state !== 'undefined' &&

      state.nick

    ) {

      return state.nick;

    }

    return playerNickname || 'ผู้เล่น';

  }

  /* =========================================
     TEXT FORMAT
  ========================================= */

  function format(text) {

    return String(text || '')

      .replaceAll(

        '{nick}',

        getNickname()

      )

      .replaceAll(

        'ยี่สิบเอ็ดนาฬิกาสี่สิบเจ็ดนาที',

        '21:47 น.'

      )

      .replaceAll(

        'ยี่สิบเอ็ดนาฬิกาสี่สิบเก้านาที',

        '21:49 น.'

      )

      .replaceAll(

        'ยี่สิบเอ็ดนาฬิกาห้าสิบนาที',

        '21:50 น.'

      )

      .replaceAll(

        'ยี่สิบเอ็ดนาฬิกาสี่สิบสองนาที',

        '21:42 น.'

      )

      .replaceAll(

        'ยี่สิบเอ็ดนาฬิกาสี่สิบแปดนาที',

        '21:48 น.'

      )

      .replaceAll(

        'โปรเจกต์เอ็กซ์',

        'PROJECT X'

      )

      .replaceAll(

        'ศูนย์ห้าสาม',

        '053'

      )

      .replaceAll(

        'ศูนย์ ห้า สาม',

        '053'

      )

      .replaceAll(

        'เอ็มศูนย์สาม',

        'M-03'

      )

      .replaceAll(

        'เก้าคน',

        '9 คน'

      );

  }

  function getText(code, fallback) {

    return format(

      SCRIPT[code] || fallback || ''

    );

  }

  function getCharacter(who) {

    return CHAR[who] || {

      name: String(who || 'NEXUS'),

      img: null

    };

  }

  /* =========================================
     CHARACTER IMAGE
  ========================================= */

  async function getPortrait(character) {

    if (!character.img) {

      return '';

    }

    try {

      return (

        AssetEngine.getImage(character.img) ||

        await AssetEngine.image(character.img)

      );

    } catch (error) {

      console.warn(

        'Portrait unavailable:',

        character.img

      );

      return '';

    }

  }

  /* =========================================
     CLEANUP
  ========================================= */

  function finishActive() {

    if (!active) {

      return;

    }

    const item = active;

    active = null;

    clearInterval(item.timer);

    AudioEngine.stopVoice();

    if (item.resolve) {

      item.resolve();

    }

  }

  function hide() {

    finishActive();

    const container =

      document.getElementById('dlg');

    if (container) {

      container.className = '';

      container.innerHTML = '';

      container.dataset.who = '';

    }

  }

  /* =========================================
     ADVANCE DIALOGUE
  ========================================= */

  function advance() {

    if (!active) {

      return;

    }

    if (!active.ready) {

      return;

    }

    if (!active.typingDone) {

      clearInterval(active.timer);

      active.textElement.textContent =

        active.text;

      active.typingDone = true;

      active.nextElement.style.visibility =

        'visible';

      return;

    }

    AudioEngine.playSFX('click');

    finishActive();

  }

  /* =========================================
     TYPEWRITER
  ========================================= */

  function type(item) {

    const characters =

      Array.from(item.text);

    let index = 0;

    item.textElement.textContent = '';

    item.nextElement.style.visibility =

      'hidden';

    if (!characters.length) {

      item.typingDone = true;

      item.nextElement.style.visibility =

        'visible';

      return;

    }

    item.timer = setInterval(() => {

      if (active !== item) {

        clearInterval(item.timer);

        return;

      }

      index++;

      item.textElement.textContent =

        characters.slice(0, index).join('');

      if (index >= characters.length) {

        clearInterval(item.timer);

        item.typingDone = true;

        item.nextElement.style.visibility =

          'visible';

      }

    }, CONFIG.typingSpeed);

  }

  /* =========================================
     SINGLE DIALOGUE
  ========================================= */

  function say(who, text, code) {

    init();

    finishActive();

    hideTip();

    const character = getCharacter(who);

    const container =

      document.getElementById('dlg');

    if (!container) {

      return Promise.resolve();

    }

    return new Promise(resolve => {

      const item = {

        who,

        code,

        text: getText(code, text),

        resolve,

        ready: false,

        typingDone: false,

        timer: null,

        textElement: null,

        nextElement: null

      };

      active = item;

      container.className =

        'on ' +

        (

          character.img

            ? character.side === 'L'

              ? 'pl'

              : 'pr'

            : 'pn'

        );

      container.dataset.who = who;

      container.innerHTML = '';

      if (character.img) {

        const portrait =

          document.createElement('img');

        portrait.className = 'ptr';

        portrait.alt = character.name;

        portrait.hidden = true;

        container.appendChild(portrait);

        getPortrait(character).then(url => {

          if (active !== item || !url) {

            return;

          }

          portrait.src = url;

          portrait.hidden = false;

        });

      }

      const box =

        document.createElement('div');

      box.className = 'box';

      const name =

        document.createElement('div');

      name.className = 'nm';

      name.textContent = character.name;

      const message =

        document.createElement('div');

      message.className = 'tx';

      const next =

        document.createElement('i');

      next.className = 'nx';

      box.appendChild(name);

      box.appendChild(message);

      box.appendChild(next);

      container.appendChild(box);

      item.textElement = message;

      item.nextElement = next;

      item.ready = true;

      if (code && SCRIPT[code]) {

        AudioEngine.playVoice(code);

      }

      type(item);

    });

  }

  /* =========================================
     MULTIPLE DIALOGUES
  ========================================= */

  async function talk(lines) {

    if (!Array.isArray(lines)) {

      return;

    }

    for (const line of lines) {

      if (Array.isArray(line)) {

        await say(

          line[0],

          line[1],

          line[2]

        );

      } else if (line) {

        await say(

          line.who,

          line.text,

          line.code

        );

      }

    }

    hide();

  }

  /* =========================================
     HINT / TIP
  ========================================= */

  function hideTip() {

    tipToken++;

    clearTimeout(tipTimer);

    const container =

      document.getElementById('tip');

    if (container) {

      container.classList.remove('on');

    }

  }

  function tip(who, text, code) {

    init();

    hideTip();

    const token = tipToken;

    const character = getCharacter(who);

    const container =

      document.getElementById('tip');

    if (!container) {

      return;

    }

    container.innerHTML = '';

    if (character.img) {

      const portrait =

        document.createElement('img');

      portrait.alt = character.name;

      portrait.hidden = true;

      container.appendChild(portrait);

      getPortrait(character).then(url => {

        if (token !== tipToken || !url) {

          return;

        }

        portrait.src = url;

        portrait.hidden = false;

      });

    }

    const content =

      document.createElement('div');

    const name =

      document.createElement('b');

    name.textContent = character.name;

    const message =

      document.createTextNode(

        getText(code, text)

      );

    content.appendChild(name);

    content.appendChild(message);

    container.appendChild(content);

    container.classList.add('on');

    if (code && SCRIPT[code]) {

      AudioEngine.playVoice(code);

    }

    AudioEngine.playSFX('click');

    tipTimer = setTimeout(

      hideTip,

      CONFIG.tipDuration

    );

  }

  /* =========================================
     PRELOAD MISSION VOICES
  ========================================= */

  function getMissionVoiceIDs(mission) {

    const prefix =

      'M' +

      String(mission).padStart(2, '0') +

      '_';

    return Object.keys(SCRIPT).filter(

      id => id.startsWith(prefix)

    );

  }

  async function preloadMission(mission) {

    const ids = getMissionVoiceIDs(mission);

    return await AudioEngine.preloadVoices(

      ids

    );

  }

  /* =========================================
     INITIALIZATION
  ========================================= */

  function init() {

    if (initialized) {

      return;

    }

    const dialogue =

      document.getElementById('dlg');

    const hint =

      document.getElementById('tip');

    if (dialogue) {

      dialogue.addEventListener(

        'click',

        advance

      );

    }

    if (hint) {

      hint.addEventListener(

        'click',

        hideTip

      );

    }

    document.addEventListener(

      'keydown',

      event => {

        if (!active) {

          return;

        }

        if (

          event.key !== 'Enter' &&

          event.key !== ' '

        ) {

          return;

        }

        if (event.repeat) {

          return;

        }

        event.preventDefault();

        advance();

      }

    );

    initialized = true;

  }

  function getStatus() {

    return {

      initialized,

      active: Boolean(active),

      typing: Boolean(

        active && !active.typingDone

      ),

      currentVoice:

        active ? active.code : null,

      totalDialogues:

        Object.keys(SCRIPT).length,

      totalCharacters:

        Object.keys(CHAR).length

    };

  }

  /* =========================================
     PUBLIC API
  ========================================= */

  return Object.freeze({

    init,

    say,

    talk,

    tip,

    hide,

    hideTip,

    advance,

    format,

    getText,

    getCharacter,

    setNickname,

    getMissionVoiceIDs,

    preloadMission,

    getStatus

  });

})();

/* =========================================
   ORIGINAL CLAUDE ENGINE COMPATIBILITY

   Keep the original function names
   used by M01–M15.
========================================= */

function fmt(text) {

  return DialogueEngine.format(text);

}

function say(who, text, code) {

  return DialogueEngine.say(

    who,

    text,

    code

  );

}

function talk(lines) {

  return DialogueEngine.talk(lines);

}

function dlgHide() {

  DialogueEngine.hide();

}

function tip(who, text, code) {

  DialogueEngine.tip(

    who,

    text,

    code

  );

}