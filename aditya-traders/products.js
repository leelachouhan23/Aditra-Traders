/**
 * ============================================================
 *  ADITYA TRADERS — PRODUCTS & STOCK MANAGEMENT
 * ============================================================
 *
 *  HOW TO UPDATE STOCK:
 *    Change  stock: true  → product shows "In Stock"
 *    Change  stock: false → product shows "Out of Stock"
 *
 *  HOW TO ADD A NEW PRODUCT:
 *    Copy one of the objects below, paste it at the end of
 *    the array (before the closing ]), give it a unique id,
 *    fill in the details, and save the file.
 *
 *  IMAGE FILENAMES:
 *    Put the image file in the same folder as this file,
 *    then set  image: "your-filename.jpg"
 *
 *  CATEGORY VALUES (use exactly as written):
 *    "cement"  |  "sariya"
 * ============================================================
 */

const products = [

  /* ── CEMENT ─────────────────────────────────────────────── */
  {
    id: 1,
    nameEn: "UltraTech Cement",
    nameHi: "अल्ट्राटेक सीमेंट",
    category: "cement",
    image: "UltraTech_Cement.png",               // Replace with actual image file
    descEn: "India's #1 cement brand. Superior strength, consistent quality for all construction needs.",
    descHi: "भारत का नंबर 1 सीमेंट ब्रांड। सभी निर्माण जरूरतों के लिए बेहतरीन मजबूती।",
    unit: "50 kg Bag",
    unitHi: "50 किग्रा बैग",
    stock: true                           // true = In Stock | false = Out of Stock
  },
  {
    id: 2,
    nameEn: "Super Cement",
    nameHi: "सुपर सीमेंट",
    category: "cement",
    image: "Super_Cement.jpeg",                   // Replace with actual image file
    descEn: "High-performance blended cement ideal for residential and commercial structures.",
    descHi: "आवासीय और व्यावसायिक संरचनाओं के लिए उच्च-प्रदर्शन वाला मिश्रित सीमेंट।",
    unit: "50 kg Bag",
    unitHi: "50 किग्रा बैग",
    stock: true
  },
  {
    id: 3,
    nameEn: "Weather Plus Cement",
    nameHi: "वेदर प्लस सीमेंट",
    category: "cement",
    image: "Weather_Plus_Cement.png",             // Replace with actual image file
    descEn: "Weather-resistant formula. Excellent for plastering, waterproofing, and exposed surfaces.",
    descHi: "मौसम-प्रतिरोधी फॉर्मूला। पलस्तर, वाटरप्रूफिंग के लिए उत्कृष्ट।",
    unit: "50 kg Bag",
    unitHi: "50 किग्रा बैग",
    stock: false
  },

  /* ── SARIYA (STEEL BARS) ─────────────────────────────────── */
  {
    id: 4,
    nameEn: "MSP Premium TMT",
    nameHi: "MSP प्रीमियम TMT",
    category: "sariya",
    image: "MSP_Premium_TMT.jpg",               // Replace with actual image file
    descEn: "MSP Premium grade TMT bar. High yield strength, earthquake resistant, superior weldability.",
    descHi: "MSP प्रीमियम ग्रेड TMT सरिया। उच्च यील्ड स्ट्रेंथ, भूकंप प्रतिरोधी।",
    unit: "Per Kg / Bundle",
    unitHi: "प्रति किग्रा / बंडल",
    stock: true
  },
  {
    id: 5,
    nameEn: "TMT Bar 8mm",
    nameHi: "TMT सरिया 8mm",
    category: "sariya",
    image: "TMT_Bar_8mm.webp",               // Replace with actual image file
    descEn: "Fe-500D grade 8mm TMT bar. Perfect for slab reinforcement and smaller structural work.",
    descHi: "Fe-500D ग्रेड 8mm TMT सरिया। स्लैब रिइन्फोर्समेंट के लिए उपयुक्त।",
    unit: "Per Kg / Bundle",
    unitHi: "प्रति किग्रा / बंडल",
    stock: true
  },
  {
    id: 6,
    nameEn: "TMT Bar 10mm",
    nameHi: "TMT सरिया 10mm",
    category: "sariya",
    image: "TMT_Bar_10mm.webp",              // Replace with actual image file
    descEn: "Fe-500D grade 10mm TMT bar. Versatile bar for columns, beams, and RCC work.",
    descHi: "Fe-500D ग्रेड 10mm TMT सरिया। कॉलम, बीम और RCC कार्य के लिए बहुमुखी।",
    unit: "Per Kg / Bundle",
    unitHi: "प्रति किग्रा / बंडल",
    stock: true
  },
  {
    id: 7,
    nameEn: "TMT Bar 12mm",
    nameHi: "TMT सरिया 12mm",
    category: "sariya",
    image: "TMT_Bar_12mm.webp",              // Replace with actual image file
    descEn: "Fe-500D grade 12mm TMT bar. Heavy-duty reinforcement for large structures and foundations.",
    descHi: "Fe-500D ग्रेड 12mm TMT सरिया। बड़ी संरचनाओं और नींव के लिए।",
    unit: "Per Kg / Bundle",
    unitHi: "प्रति किग्रा / बंडल",
    stock: false
  }

];

/* ── DO NOT EDIT BELOW THIS LINE ───────────────────────────── */
if (typeof module !== "undefined") module.exports = products;
