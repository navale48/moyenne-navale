/* =========================================
   data.js — Matières, coefficients et pourcentages
   👉 Pour modifier une matière ou un coefficient, c'est ICI.
   ========================================= */

/* ======================================================================
   DONNÉES — Matières, coefficients et pondérations
   Type A : Test 15% | DS 35% | Examen 50%
   Type B : Test 15% | TP 20% | DS 25% | Examen 40%
   t:2 => 2 tests (moyenne des deux) ; d:2 => 2 DS (moyenne des deux)
   ====================================================================== */
const TYPES = {
  A: { test:.15, ds:.35, ex:.50 },
  B: { test:.15, tp:.20, ds:.25, ex:.40 }
};

const SEMESTERS = {
  s1: [
    { fr:"Mathématiques", ar:"الرياضيات", subjects:[
      { id:"an3",  fr:"Analyse 3",  ar:"التحليل 3", coef:1.5, type:"A", t:2, d:2 },
      { id:"alg3", fr:"Algèbre 3",  ar:"الجبر 3",   coef:1.5, type:"A", t:2, d:2 },
      { id:"stat", fr:"Statistiques", ar:"الإحصاء", coef:1.5, type:"A" }
    ]},
    { fr:"Physique", ar:"الفيزياء", subjects:[
      { id:"elm",  fr:"Électromagnétisme", ar:"الكهرومغناطيسية", coef:3, type:"B", d:2 },
      { id:"optg", fr:"Optique géométrique", ar:"البصريات الهندسية", coef:1, type:"B" },
      { id:"sc",   fr:"Physique des semi-conducteurs", ar:"فيزياء أشباه الموصلات", coef:1.5, type:"A" }
    ]},
    { fr:"Chimie", ar:"الكيمياء", subjects:[
      { id:"chmin", fr:"Chimie minérale", ar:"الكيمياء المعدنية", coef:1.5, type:"B" }
    ]},
    { fr:"Informatique", ar:"الإعلامية", subjects:[
      { id:"info3", fr:"Informatique 3", ar:"الإعلامية 3", coef:2, type:"A" }
    ]},
    { fr:"Conception et fabrication mécanique", ar:"التصميم والتصنيع الميكانيكي", subjects:[
      { id:"cm2",  fr:"Conception mécanique 2", ar:"التصميم الميكانيكي 2", coef:2, type:"A" },
      { id:"msi3", fr:"Mécanique des solides indéformables 3", ar:"ميكانيك الأجسام الصلبة 3", coef:1.5, type:"A" }
    ]},
    { fr:"Systèmes techniques automatisés", ar:"الأنظمة التقنية الآلية", subjects:[
      { id:"elec", fr:"Électronique", ar:"الإلكترونيك", coef:2, type:"B", d:2 }
    ]},
    { fr:"Langues", ar:"اللغات", subjects:[
      { id:"ang3", fr:"Anglais 3",  ar:"الإنجليزية 3", coef:1.5, type:"A" },
      { id:"fr3",  fr:"Français 3", ar:"الفرنسية 3",  coef:1.5, type:"A" }
    ]}
  ],
  s2: [
    { fr:"Mathématiques", ar:"الرياضيات", subjects:[
      { id:"an4",  fr:"Analyse 4", ar:"التحليل 4", coef:1.5, type:"A", t:2, d:2 },
      { id:"alg4", fr:"Algèbre 4", ar:"الجبر 4",   coef:1.5, type:"A", t:2, d:2 },
      { id:"anum", fr:"Analyse numérique", ar:"التحليل العددي", coef:1.5, type:"A" }
    ]},
    { fr:"Chimie", ar:"الكيمياء", subjects:[
      { id:"chorg", fr:"Chimie organique",   ar:"الكيمياء العضوية",  coef:1,   type:"B" },
      { id:"chind", fr:"Chimie industrielle", ar:"الكيمياء الصناعية", coef:1.5, type:"B" }
    ]},
    { fr:"Physique", ar:"الفيزياء", subjects:[
      { id:"tth",  fr:"Transferts thermiques", ar:"التحويلات الحرارية", coef:1.5, type:"A" },
      { id:"optw", fr:"Optique ondulatoire",   ar:"البصريات الموجية",   coef:2,   type:"B" },
      { id:"opel", fr:"Opto-électronique",     ar:"الإلكترونيات الضوئية", coef:1, type:"B" }
    ]},
    { fr:"Informatique", ar:"الإعلامية", subjects:[
      { id:"info4", fr:"Informatique 4", ar:"الإعلامية 4", coef:2, type:"A" }
    ]},
    { fr:"Conception et fabrication mécanique", ar:"التصميم والتصنيع الميكانيكي", subjects:[
      { id:"msi4", fr:"Mécanique des solides indéformables 4", ar:"ميكانيك الأجسام الصلبة 4", coef:1, type:"A" },
      { id:"popb", fr:"Procédés d'obtention des pièces brutes", ar:"طرق الحصول على القطع الخام", coef:1.5, type:"B" }
    ]},
    { fr:"Systèmes techniques automatisés", ar:"الأنظمة التقنية الآلية", subjects:[
      { id:"isa",  fr:"Initiation aux systèmes automatisés", ar:"مدخل إلى الأنظمة الآلية", coef:1.5, type:"A" },
      { id:"isn2", fr:"Initiation aux sciences de la navigation 2", ar:"مدخل إلى علوم الملاحة 2", coef:1, type:"A" },
      { id:"auto", fr:"Automatique", ar:"التحكم الآلي", coef:1.5, type:"B" }
    ]},
    { fr:"Langues", ar:"اللغات", subjects:[
      { id:"ang4", fr:"Anglais 4",  ar:"الإنجليزية 4", coef:1.5, type:"A" },
      { id:"fr4",  fr:"Français 4", ar:"الفرنسية 4",  coef:1.5, type:"A" }
    ]}
  ]
};
