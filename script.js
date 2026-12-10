/* =====================================================================
   DUNIA KUCING - script.js
   Isi: data, katalog, kuis, perawatan, alat bantu, navigasi, musik,
        tabel, formulir adopsi, galeri, dan fitur peliharaan.
   ===================================================================== */
/* ---------- Data ---------- */
var BREEDS=[
 {id:"domestik",n:"Domestik (Kampung)",o:"Seluruh dunia",s:"Sedang",f:"Pendek",t:"Aktif",b:true,g:1,c:"#c98a4b",e:"#8fbf4a",p:"tabby",m:1,
  d:"Kucing paling umum di Indonesia. Umumnya tangguh, pintar beradaptasi, dan jarang punya penyakit bawaan ras.",tip:"Cocok untuk pemula. Pastikan vaksin dan sterilisasi tetap dilakukan.",
  u:"12–18 th",w:"3–5 kg",lv:{e:4,a:3,v:3},sifat:"Mandiri, cerdas, mudah menyesuaikan diri",
  kes:"Umumnya tangguh. Waspadai cacingan, kutu, jamur kulit, dan flu kucing bila vaksin terlewat.",
  cocok:"Pemula, keluarga, dan rumah atau kos yang mengizinkan hewan peliharaan.",
  kurang:"Sifat dan penampilan sangat beragam karena tidak ada standar ras. Sterilisasi penting agar tidak beranak terus.",
  fakta:"Tidak ada dua kucing domestik yang persis sama: warna, pola, dan sifatnya sangat beragam."},
 {id:"persia",n:"Persia",o:"Iran",s:"Sedang",f:"Panjang",t:"Tenang",b:false,g:3,c:"#e8dcc8",e:"#d9892b",p:"none",flat:1,
  d:"Wajah pesek dan bulu tebal. Pendiam, suka bersantai, dan butuh perawatan bulu setiap hari.",tip:"Sisir tiap hari dan bersihkan area mata supaya tidak berair kerak.",
  u:"10–15 th",w:"3–5,5 kg",lv:{e:1,a:3,v:1},sifat:"Kalem, lembut, pendiam",
  kes:"Penyakit ginjal polikistik (PKD), napas berat karena wajah pesek, mata berair, dan jamur kulit bila bulu kusut.",
  cocok:"Rumah yang tenang dan pemilik yang telaten menyisir setiap hari.",
  kurang:"Bulu mudah kusut, mata sering berair, dan kurang tahan cuaca panas.",
  fakta:"Wajah pesek khasnya hasil seleksi pembiakan, karena itu pemeriksaan napas dan mata perlu rutin."},
 {id:"anggora",n:"Anggora",o:"Turki",s:"Sedang",f:"Panjang",t:"Manja",b:false,g:2,c:"#f4f1ee",e:"#4f9bd9",p:"none",
  d:"Bulu halus dan anggun. Cerdas, suka diajak bermain, dan dekat dengan pemiliknya.",tip:"Sisir 3 sampai 4 kali seminggu agar bulu tidak kusut.",
  u:"12–18 th",w:"2,5–5 kg",lv:{e:4,a:4,v:3},sifat:"Cerdas, lincah, suka perhatian",
  kes:"Kucing putih bermata biru berisiko tuli bawaan. Periksa juga jantung (HCM) secara berkala.",
  cocok:"Keluarga aktif yang bisa meluangkan waktu untuk bermain.",
  kurang:"Bulu rontok cukup banyak dan butuh penyisiran rutin.",
  fakta:"Ras ini dikaitkan dengan wilayah Ankara di Turki."},
 {id:"maine-coon",n:"Maine Coon",o:"Amerika Serikat",s:"Besar",f:"Panjang",t:"Manja",b:true,g:2,c:"#8d6e55",e:"#d6a62c",p:"tabby",m:1,
  d:"Kucing domestik berukuran besar dengan sifat ramah. Sering disebut gentle giant.",tip:"Butuh ruang gerak dan tiang garuk yang kokoh.",
  u:"12–15 th",w:"4,5–8 kg",lv:{e:3,a:4,v:2},sifat:"Ramah, sabar, suka ikut kegiatan pemilik",
  kes:"Kardiomiopati hipertrofik (HCM), displasia pinggul, dan atrofi otot spinal (SMA).",
  cocok:"Keluarga dengan anak dan rumah yang cukup luas.",
  kurang:"Makan banyak, butuh ruang besar, dan bulu tebalnya perlu disisir rutin.",
  fakta:"Salah satu ras kucing domestik terbesar, dan suaranya lebih mirip cicitan lembut daripada meong keras."},
 {id:"bengal",n:"Bengal",o:"Amerika Serikat",s:"Sedang",f:"Pendek",t:"Aktif",b:false,g:1,c:"#d9a05b",e:"#7fb04a",p:"spots",
  d:"Corak totol seperti macan tutul. Sangat energik, suka memanjat, dan butuh banyak mainan.",tip:"Sediakan area panjat dan jadwal bermain setiap hari.",
  u:"12–16 th",w:"3,5–7 kg",lv:{e:5,a:3,v:4},sifat:"Energik, cerdas, suka memanjat dan bermain air",
  kes:"HCM dan atrofi retina progresif (PRA).",
  cocok:"Pemilik aktif yang suka bermain bersama kucingnya.",
  kurang:"Mudah bosan dan bisa merusak barang bila kurang stimulasi.",
  fakta:"Corak totol (rosette) berasal dari persilangan dengan kucing hutan Asia."},
 {id:"british-shorthair",n:"British Shorthair",o:"Inggris",s:"Sedang",f:"Pendek",t:"Tenang",b:true,g:1,c:"#8e9bb0",e:"#e0963a",p:"none",flat:0.5,
  d:"Badan bulat dan bulu padat. Tenang, mandiri, dan nyaman ditinggal bekerja.",tip:"Jaga porsi makan karena mudah gemuk.",
  u:"12–17 th",w:"4–8 kg",lv:{e:2,a:3,v:1},sifat:"Tenang, mandiri, tidak terlalu menuntut",
  kes:"Obesitas, HCM, dan penyakit ginjal polikistik pada garis keturunan tertentu.",
  cocok:"Pekerja kantoran, penghuni apartemen, dan pemula.",
  kurang:"Tidak terlalu suka digendong dan mudah gemuk.",
  fakta:"Warna abu kebiruan (British Blue) adalah yang paling terkenal."},
 {id:"ragdoll",n:"Ragdoll",o:"Amerika Serikat",s:"Besar",f:"Panjang",t:"Manja",b:true,g:2,c:"#e4e6ec",e:"#4f8fd6",p:"point",pc:"#8a7a74",
  d:"Suka digendong dan lemas seperti boneka. Lembut dan cocok untuk keluarga.",tip:"Sebaiknya dipelihara di dalam rumah.",
  u:"12–17 th",w:"4,5–9 kg",lv:{e:2,a:5,v:1},sifat:"Lembut, santai, sangat dekat dengan pemilik",
  kes:"HCM dan masalah saluran kemih. Skrining jantung disarankan.",
  cocok:"Keluarga dengan kucing yang dipelihara di dalam rumah.",
  kurang:"Kurang waspada terhadap bahaya, jadi tidak aman dilepas keluar.",
  fakta:"Anak kucing lahir berwarna putih, warna khasnya muncul seiring bertambah usia."},
 {id:"siam",n:"Siam",o:"Thailand",s:"Kecil",f:"Pendek",t:"Aktif",b:false,g:1,c:"#efdcb8",e:"#3f8fe0",p:"point",pc:"#5a4338",
  d:"Mata biru dan suara nyaring. Sangat komunikatif dan butuh banyak perhatian.",tip:"Jangan ditinggal sendirian terlalu lama.",
  u:"12–20 th",w:"3–5 kg",lv:{e:5,a:5,v:5},sifat:"Cerewet, sosial, setia dan menuntut perhatian",
  kes:"Masalah gusi dan gigi, asma, serta mata juling pada sebagian garis keturunan.",
  cocok:"Rumah yang ada orang di dalamnya hampir sepanjang hari.",
  kurang:"Suaranya nyaring dan mudah stres bila ditinggal sendirian.",
  fakta:"Warna gelap di telinga, wajah, kaki, dan ekor dipengaruhi suhu tubuh: bagian yang lebih dingin tampak lebih gelap."},
 {id:"scottish-fold",n:"Scottish Fold",o:"Skotlandia",s:"Sedang",f:"Pendek",t:"Tenang",b:true,g:1,c:"#b5b0a8",e:"#e2a43a",p:"tabby",fold:1,
  d:"Telinga melipat ke depan dan wajah bulat. Ramah dan tenang.",tip:"Periksa kesehatan sendi secara rutin ke dokter hewan.",
  u:"11–14 th",w:"3–6 kg",lv:{e:2,a:4,v:2},sifat:"Manis, tenang, suka dekat dengan manusia",
  kes:"Gen telinga lipat terkait kelainan tulang rawan dan sendi (osteokondrodisplasia) yang bisa menimbulkan nyeri. Cek sendi rutin dan periksa juga jantung.",
  cocok:"Rumah tenang dengan pemilik yang rutin membawa kucing kontrol ke dokter hewan.",
  kurang:"Risiko masalah sendi bawaan cukup tinggi, jadi pilih sumber kucing yang bertanggung jawab.",
  fakta:"Tidak semua anak lahir dengan telinga terlipat. Lipatan baru muncul sekitar usia 3 sampai 4 minggu."},
 {id:"sphynx",n:"Sphynx",o:"Kanada",s:"Sedang",f:"Pendek",t:"Manja",b:false,g:3,c:"#e8b9a6",e:"#8fc06a",p:"bare",
  d:"Hampir tanpa bulu dan sangat hangat saat dipeluk. Kulitnya perlu dirawat khusus.",tip:"Perlu dimandikan rutin karena minyak kulit tidak terserap bulu.",
  u:"8–14 th",w:"3–5 kg",lv:{e:4,a:5,v:3},sifat:"Hangat, ekstrover, suka menempel",
  kes:"HCM, iritasi atau jerawat kulit, dan kulit mudah terbakar matahari.",
  cocok:"Pemilik yang mau memandikan rutin dan suka kucing yang selalu menempel.",
  kurang:"Mudah kedinginan dan kepanasan, kulit perlu dirawat.",
  fakta:"Sphynx tidak benar-benar gundul. Kulitnya tertutup bulu halus tipis seperti beludru."},
 {id:"munchkin",n:"Munchkin",o:"Amerika Serikat",s:"Kecil",f:"Pendek",t:"Aktif",b:true,g:1,c:"#c9a67a",e:"#7fb04a",p:"tabby",m:1,
  d:"Kaki pendek dan lincah. Penasaran dan suka bermain.",tip:"Hindari tempat tinggi karena kakinya pendek.",
  u:"12–15 th",w:"2,5–4 kg",lv:{e:4,a:4,v:2},sifat:"Penasaran, lincah, ramah",
  kes:"Lordosis serta potensi masalah sendi atau tulang belakang. Pilih sumber kucing yang bertanggung jawab.",
  cocok:"Rumah yang aman dari tempat tinggi dan pemilik yang suka bermain.",
  kurang:"Kaki pendek membatasi lompatan dan berisiko masalah tulang.",
  fakta:"Meski berkaki pendek, Munchkin tetap bisa berlari cepat."},
 {id:"russian-blue",n:"Russian Blue",o:"Rusia",s:"Sedang",f:"Pendek",t:"Tenang",b:true,g:1,c:"#7d8aa0",e:"#58b36b",p:"none",
  d:"Bulu abu kebiruan dan mata hijau. Pemalu pada orang asing tapi setia pada pemiliknya.",tip:"Suka rutinitas yang tetap, jadi hindari perubahan mendadak.",
  u:"15–20 th",w:"3–5,5 kg",lv:{e:2,a:3,v:1},sifat:"Pemalu, lembut, setia pada keluarga",
  kes:"Umumnya sehat. Jaga berat badan karena mudah gemuk.",
  cocok:"Rumah tenang dengan rutinitas yang teratur.",
  kurang:"Butuh waktu untuk akrab dengan tamu dan tidak suka perubahan mendadak.",
  fakta:"Bulunya berlapis ganda, padat, dan berujung keperakan."},
 {id:"exotic-shorthair",n:"Exotic Shorthair",o:"Amerika Serikat",s:"Sedang",f:"Pendek",t:"Tenang",b:true,g:2,c:"#dcb38a",e:"#d9892b",p:"none",flat:1,
  d:"Mirip Persia tetapi berbulu pendek. Wajah pesek, tubuh bulat, dan sifatnya manis serta tenang.",tip:"Lap area mata dan lipatan wajah setiap hari dengan kapas lembap.",
  u:"12–15 th",w:"3,5–6 kg",lv:{e:2,a:4,v:1},sifat:"Tenang, manis, suka dekat dengan pemilik",
  kes:"Seperti Persia: napas berat karena wajah pesek, mata berair, dan penyakit ginjal polikistik (PKD).",
  cocok:"Penghuni apartemen dan pemilik yang mau kucing mirip Persia dengan bulu lebih mudah dirawat.",
  kurang:"Wajah pesek perlu dibersihkan setiap hari dan kurang tahan cuaca panas.",
  fakta:"Sering dijuluki Persia berbulu pendek karena lahir dari persilangan dengan Persia."},
 {id:"american-shorthair",n:"American Shorthair",o:"Amerika Serikat",s:"Sedang",f:"Pendek",t:"Aktif",b:true,g:1,c:"#b9bec8",e:"#8fbf4a",p:"tabby",m:1,
  d:"Kucing berbulu pendek yang kuat dan mudah bergaul. Santai, suka bermain, dan cocok untuk keluarga.",tip:"Atur porsi makan dan sediakan mainan berburu agar tetap aktif.",
  u:"15–20 th",w:"4–7 kg",lv:{e:3,a:3,v:2},sifat:"Santai, ramah, mudah bergaul",
  kes:"Umumnya sehat. Waspadai obesitas dan HCM.",
  cocok:"Keluarga dengan anak, pemula, dan rumah dengan penghuni lain.",
  kurang:"Mudah gemuk bila porsi makan tidak dijaga.",
  fakta:"Leluhurnya dibawa pemukim Eropa ke Amerika sebagai pemburu tikus di kapal dan lumbung."},
 {id:"abyssinian",n:"Abyssinian",o:"Inggris",s:"Sedang",f:"Pendek",t:"Aktif",b:false,g:1,c:"#b9733d",e:"#c9b23a",p:"none",
  d:"Ramping dan atletis dengan bulu berkilau kemerahan. Sangat aktif, penasaran, dan suka memanjat.",tip:"Sediakan menara panjat dan mainan interaktif setiap hari.",
  u:"12–15 th",w:"3–5 kg",lv:{e:5,a:3,v:3},sifat:"Sangat aktif, penasaran, suka memanjat",
  kes:"Masalah gusi dan gigi, atrofi retina progresif (PRA), dan kekurangan piruvat kinase (PK).",
  cocok:"Pemilik aktif yang suka bermain dan punya ruang untuk memanjat.",
  kurang:"Mudah bosan dan tidak betah ditinggal lama.",
  fakta:"Warna bulunya bersifat ticking: tiap helai punya beberapa pita warna."},
 {id:"norwegian-forest",n:"Norwegian Forest",o:"Norwegia",s:"Besar",f:"Panjang",t:"Tenang",b:false,g:2,c:"#7a6a58",e:"#7fb04a",p:"tabby",m:1,
  d:"Kucing hutan berbulu tebal dan tubuh kekar. Tenang, mandiri, dan jago memanjat.",tip:"Sisir 2 sampai 3 kali seminggu, lebih sering saat musim rontok.",
  u:"14–16 th",w:"3,5–9 kg",lv:{e:3,a:3,v:2},sifat:"Tenang, mandiri, suka memanjat",
  kes:"Glikogenosis tipe IV (GSD IV), HCM, dan displasia pinggul.",
  cocok:"Rumah luas dengan tempat memanjat dan pemilik yang rutin menyisir.",
  kurang:"Bulu tebal rontok banyak saat pergantian musim dan kurang nyaman di cuaca panas.",
  fakta:"Bulunya berlapis ganda dan tahan air, adaptasi terhadap musim dingin Skandinavia."}
];
var FAVS=[];try{FAVS=JSON.parse(localStorage.getItem("kucing-fav")||"[]")}catch(e){}
function saveFavs(){try{localStorage.setItem("kucing-fav",JSON.stringify(FAVS))}catch(e){}}

var FACTS=[
 "Kucing tidur 12 sampai 16 jam per hari, anak kucing bahkan lebih lama.",
 "Dengkuran kucing berada di kisaran 25 sampai 150 Hz dan sering muncul saat kucing nyaman, tetapi juga bisa saat sakit atau stres.",
 "Kumis kucing berfungsi sebagai sensor untuk mengukur lebar celah dan merasakan arah angin.",
 "Kucing hampir tidak bisa mencicipi rasa manis.",
 "Sidik hidung setiap kucing unik, seperti sidik jari manusia.",
 "Kucing meong terutama untuk berkomunikasi dengan manusia, bukan dengan sesama kucing.",
 "Kucing bisa melompat sekitar lima kali tinggi badannya.",
 "Kedipan lambat dari kucing sering dianggap tanda percaya dan sayang.",
 "Kucing punya 18 jari: biasanya 5 di kaki depan dan 4 di kaki belakang, per kaki.",
 "Lidah kucing berduri kecil (papila) yang membantu merapikan bulu dan mengikis daging dari tulang.",
 "Kucing memakai bau untuk menandai wilayah, termasuk saat menggosokkan pipi ke benda atau tanganmu."
];

var FOODS=[
 {n:"Daging ayam matang (tanpa bumbu)",s:"aman",d:"Sumber protein yang baik. Pastikan tanpa tulang kecil dan tanpa bumbu."},
 {n:"Ikan tuna / salmon matang",s:"aman",d:"Boleh sesekali. Terlalu sering bisa mengganggu keseimbangan gizi."},
 {n:"Telur matang",s:"aman",d:"Berikan matang, tanpa garam atau minyak."},
 {n:"Labu kukus",s:"aman",d:"Serat baik untuk pencernaan, berikan sedikit."},
 {n:"Susu sapi",s:"hati",d:"Banyak kucing dewasa sulit mencerna laktosa dan bisa diare. Pilih susu khusus kucing."},
 {n:"Ikan mentah",s:"hati",d:"Berisiko parasit dan bakteri. Lebih aman dimasak."},
 {n:"Keju",s:"hati",d:"Tinggi lemak dan laktosa. Hanya sedikit sebagai camilan langka."},
 {n:"Tulang ayam matang",s:"bahaya",d:"Mudah pecah dan melukai tenggorokan atau usus."},
 {n:"Cokelat",s:"bahaya",d:"Mengandung teobromin yang beracun bagi kucing."},
 {n:"Bawang merah / putih / bombai",s:"bahaya",d:"Merusak sel darah merah dan bisa menyebabkan anemia."},
 {n:"Anggur / kismis",s:"bahaya",d:"Dapat memicu gangguan ginjal."},
 {n:"Alpukat",s:"bahaya",d:"Mengandung persin yang dapat mengganggu pencernaan."},
 {n:"Kopi / teh / kafein",s:"bahaya",d:"Kafein beracun bagi kucing."},
 {n:"Alkohol",s:"bahaya",d:"Sangat berbahaya, sedikit saja sudah bisa fatal."},
 {n:"Makanan manusia berbumbu / bergaram",s:"bahaya",d:"Garam, MSG, dan bumbu berlebih tidak cocok untuk kucing."},
 {n:"Tuna kaleng untuk manusia",s:"hati",d:"Biasanya tinggi garam dan tidak seimbang gizinya."},
 {n:"Lili (bunga)",s:"bahaya",d:"Semua bagian tanaman sangat beracun bagi ginjal kucing."}
];

var CUES=[
 {g:"Suara",k:"Meong pendek",v:"Sapaan atau permintaan perhatian, kadang minta makan."},
 {g:"Suara",k:"Mendengkur",v:"Biasanya tanda nyaman. Jika disertai lemas, bisa juga tanda tidak enak badan."},
 {g:"Suara",k:"Mendesis",v:"Takut atau terancam. Beri jarak dan jangan dipaksa."},
 {g:"Suara",k:"Mengeong panjang di malam hari",v:"Bosan, lapar, atau mencari perhatian. Pada kucing tua, periksakan ke dokter."},
 {g:"Suara",k:"Berkicau (chirp)",v:"Biasanya muncul saat melihat burung atau serangga dari jendela."},
 {g:"Tubuh",k:"Ekor tegak lurus",v:"Senang dan percaya diri, sering muncul saat menyambutmu."},
 {g:"Tubuh",k:"Ekor mengembang",v:"Kaget atau terancam. Biarkan kucing tenang sendiri."},
 {g:"Tubuh",k:"Kedip lambat",v:"Tanda percaya. Coba balas dengan kedip lambat juga."},
 {g:"Tubuh",k:"Menguleni (kneading)",v:"Kebiasaan sejak kecil saat menyusu, tanda nyaman dan aman."},
 {g:"Tubuh",k:"Perut terlihat",v:"Percaya padamu, tapi belum tentu ingin dielus perutnya."},
 {g:"Tubuh",k:"Telinga menekuk ke belakang",v:"Takut, kesal, atau siap bertahan."},
 {g:"Tubuh",k:"Menggosokkan pipi",v:"Menandai dirimu dengan baunya sebagai tanda sayang."}
];

var CARE={
 "Makanan":["Pilih makanan komplet dan seimbang sesuai usia (kitten, dewasa, senior).","Berikan air bersih setiap hari. Kucing sering lebih suka air yang mengalir.","Bagi porsi menjadi 2 sampai 3 kali sehari untuk kucing dewasa.","Makanan basah membantu asupan cairan dan kesehatan saluran kemih.","Ganti merek makanan bertahap selama 7 sampai 10 hari agar perut tidak kaget."],
 "Grooming":["Sisir bulu: harian untuk bulu panjang, 1 sampai 2 kali seminggu untuk bulu pendek.","Potong kuku tiap 2 sampai 3 minggu dan sediakan tiang garuk.","Mandi cukup sebulan sekali atau saat perlu. Pakai sampo khusus kucing.","Bersihkan telinga dan mata dengan kapas lembut bila terlihat kotor.","Biasakan sikat gigi atau beri camilan dental untuk mencegah karang gigi."],
 "Vaksin":["Vaksin dasar (F3/F4) umumnya mulai di usia sekitar 8 sampai 9 minggu, lalu booster 3 sampai 4 minggu kemudian.","Vaksin rabies umumnya mulai sekitar usia 12 minggu.","Booster tahunan menjaga kekebalan tetap baik.","Obat cacing diberikan berkala sejak kecil dan obat kutu mengikuti anjuran dokter.","Sterilisasi umumnya disarankan di usia sekitar 6 bulan, sesuaikan dengan saran dokter hewan."],
 "Anak kucing":["Jangan pisahkan dari induk sebelum usia sekitar 8 sampai 12 minggu.","Hangatkan area tidur, terutama untuk kitten yang masih sangat kecil.","Latih memakai litter box sejak hari pertama dan taruh di tempat tenang.","Beri makanan khusus kitten beberapa kali sehari.","Kenalkan perlahan dengan orang, suara, dan tempat baru agar tidak mudah stres."]
};

var NAMES={
 lucu:["Mochi","Bobo","Cimol","Pudding","Kiko","Nala","Boncel","Mimi","Gembul","Tompel","Poppy","Cumi","Ciko","Jelly"],
 makanan:["Boba","Nugget","Bakpao","Seblak","Cilok","Tahu","Onde","Pisang","Kopi","Dimsum","Mie","Roti","Keju","Susu"],
 keren:["Shadow","Zeus","Luna","Simba","Loki","Orion","Mochi Jr.","Thor","Milo","Leo","Cleo","Ninja","Storm","Blaze"],
 jawa:["Joko","Sari","Bejo","Ucok","Dewi","Tarno","Wati","Asep","Bagas","Cantik","Surti","Gareng","Petruk","Ayu"]
};

var QUIZ=[
 {q:"Seberapa banyak waktumu untuk merawat bulu?",o:[["Sedikit, yang praktis saja",{f:"Pendek"}],["Aku senang menyisir tiap hari",{f:"Panjang"}],["Terserah, yang penting lucu",{}]]},
 {q:"Kamu mau kucing yang seperti apa?",o:[["Manja dan suka dipangku",{t:"Manja"}],["Aktif dan suka bermain",{t:"Aktif"}],["Tenang dan mandiri",{t:"Tenang"}]]},
 {q:"Tempat tinggalmu?",o:[["Kos atau apartemen kecil",{small:true}],["Rumah dengan ruang cukup",{}],["Rumah luas, banyak ruang",{big:true}]]},
 {q:"Pengalaman memelihara kucing?",o:[["Belum pernah",{beg:true}],["Pernah sedikit",{}],["Sudah berpengalaman",{exp:true}]]}
];

/* ---------- Util ---------- */
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function shade(hex,amt){
  var n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;
  function f(v){return Math.max(0,Math.min(255,Math.round(v+(amt<0?v*amt:(255-v)*amt))))}
  return "rgb("+f(r)+","+f(g)+","+f(b)+")";
}
/* Ilustrasi wajah per ras: warna bulu, pola, mata, telinga */
function face(b){
  var c=b.c,dk=shade(c,-.28),lt=shade(c,.55),eye=b.e||"#8fbf4a",ey=b.flat?37:35,p=b.p||"none",o="";
  if(b.flat)o+='<circle cx="12" cy="40" r="9" fill="'+c+'"/><circle cx="52" cy="40" r="9" fill="'+c+'"/>';
  if(b.bare){}
  if(b.fold){
    o+='<path d="M9 24Q13 11 26 16h12Q51 11 55 24v10a23 23 0 0 1-46 0z" fill="'+c+'"/>'+
       '<path d="M10 23q3-9 13-6l-3 9z" fill="'+dk+'"/><path d="M54 23q-3-9-13-6l3 9z" fill="'+dk+'"/>';
  }else if(p==="bare"){
    o+='<path d="M4 3l18 15h20l18-15v31a28 28 0 0 1-56 0z" fill="'+c+'"/><path d="M10 10l8 9h-8zM54 10l-8 9h8z" fill="#f2a3a8"/>';
  }else if(p==="point"){
    o+='<path d="M8 6l15 13h18l15-13v28a24 24 0 0 1-48 0z" fill="'+c+'"/><path d="M8 6l9 8-4 8-5-2zM56 6l-9 8 4 8 5-2z" fill="'+b.pc+'"/>';
  }else{
    o+='<path d="M8 6l15 13h18l15-13v28a24 24 0 0 1-48 0z" fill="'+c+'"/><path d="M13 14l8 8h-8zM51 14l-8 8h8z" fill="rgba(0,0,0,.14)"/>';
  }
  if(p==="point")o+='<ellipse cx="32" cy="42" rx="12" ry="10" fill="'+b.pc+'" opacity=".85"/><path d="M22 28q10-6 20 0" stroke="'+b.pc+'" stroke-width="3" fill="none" opacity=".6"/>';
  if(p==="tabby")o+='<path d="M32 19v7M26 20l2 6M38 20l-2 6M12 36l7 1M12 41l7-1M52 36l-7 1M52 41l-7-1" stroke="'+dk+'" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>';
  if(p==="spots")o+='<g fill="'+dk+'" opacity=".75"><ellipse cx="32" cy="24" rx="3" ry="2.2"/><ellipse cx="23" cy="26" rx="2.4" ry="1.8"/><ellipse cx="41" cy="26" rx="2.4" ry="1.8"/><ellipse cx="14" cy="38" rx="2.6" ry="2"/><ellipse cx="50" cy="38" rx="2.6" ry="2"/><ellipse cx="18" cy="46" rx="2.2" ry="1.7"/><ellipse cx="46" cy="46" rx="2.2" ry="1.7"/></g>';
  if(p==="bare")o+='<path d="M24 24q8-3 16 0M26 28q6-2 12 0M28 31q4-1 8 0" stroke="#c98a7a" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".7"/>';
  if(b.m)o+='<ellipse cx="32" cy="44" rx="10" ry="7" fill="'+lt+'" opacity=".8"/>';
  o+='<ellipse cx="23" cy="'+ey+'" rx="4.6" ry="4.4" fill="'+eye+'"/><ellipse cx="41" cy="'+ey+'" rx="4.6" ry="4.4" fill="'+eye+'"/>'+
     '<ellipse cx="23" cy="'+ey+'" rx="1.5" ry="3.6" fill="#161616"/><ellipse cx="41" cy="'+ey+'" rx="1.5" ry="3.6" fill="#161616"/>'+
     '<circle cx="24.4" cy="'+(ey-1.6)+'" r="1.1" fill="#fff"/><circle cx="42.4" cy="'+(ey-1.6)+'" r="1.1" fill="#fff"/>';
  var ny=b.flat?41:42;
  o+='<path d="M29 '+ny+'h6l-3 3.4z" fill="#d86a7a"/><path d="M32 '+(ny+3.4)+'v3M32 '+(ny+6.4)+'c-2 2-4 2-5 1M32 '+(ny+6.4)+'c2 2 4 2 5 1" stroke="#222" stroke-width="1.4" fill="none" stroke-linecap="round"/>'+
     '<path d="M9 41l10 2M9 47l10-2M55 41l-10 2M55 47l-10-2" stroke="#222" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/>';
  return '<svg viewBox="0 0 64 64" aria-hidden="true">'+o+'</svg>';
}
/* Foto asli: taruh di folder img/ dengan nama <id>.jpg / .jpeg / .png / .webp, ukuran bebas.
   Kode memotong otomatis (object-fit:cover). Kalau tidak ada file, ilustrasi dipakai. */
var EXT=["jpg","jpeg","png","webp"],PH={persia:3};
function imgFail(el){
  var k=+el.dataset.k+1;
  if(k<EXT.length){el.dataset.k=k;el.src="img/"+el.dataset.id+"."+EXT[k]}else el.remove();
}
function photo(b,cls){
  var k=PH[b.id];
  if(k===-1)return "";
  k=k||0;
  return '<img class="'+(cls||"ph")+'" data-id="'+b.id+'" data-k="'+k+'" src="img/'+b.id+'.'+EXT[k]+'" alt="Foto kucing '+esc(b.n)+'" loading="lazy" onerror="imgFail(this)">';
}
/* muat foto di belakang layar dulu supaya transisi tidak patah */
function preloadPhoto(b,cb){
  var k=0,done=false;
  function fin(){if(!done){done=true;cb()}}
  setTimeout(fin,2500);
  (function t(){
    var im=new Image();
    im.onload=function(){PH[b.id]=k;fin()};
    im.onerror=function(){k++;if(k<EXT.length)t();else{PH[b.id]=-1;fin()}};
    im.src="img/"+b.id+"."+EXT[k];
  })();
}
function cover(b,extra){return '<div class="cover '+(extra||"")+'" style="--bc:'+b.c+'">'+face(b)+photo(b)+'</div>'}
function meter(n,max){var s="";for(var i=1;i<=max;i++)s+='<i'+(i<=n?' class="on"':'')+'></i>';return '<span class="meter" aria-label="'+n+' dari '+max+'">'+s+'</span>'}

/* ---------- Tema ---------- */
$("themeBtn").onclick=function(){
  var r=document.documentElement,cur=r.getAttribute("data-theme");
  if(!cur)cur=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
  var next=cur==="dark"?"light":"dark";r.setAttribute("data-theme",next);
  try{localStorage.setItem("kucing-tema",next)}catch(e){}
};
try{var th=localStorage.getItem("kucing-tema");if(th)document.documentElement.setAttribute("data-theme",th)}catch(e){}

/* ---------- Fakta harian ---------- */

var ROTASI_MENIT=0.25; /* jeda ganti otomatis (menit). 0.5 = 30 detik */
var FADE_MS=500,factIdx=-1,factBusy=false,factHover=false,factTimer=null;
function fillFact(i){
  var br=BREEDS[i];
  $("factImg").innerHTML=cover(br,"wide")+'<div class="or" style="color:var(--muted);margin-top:6px">'+esc(br.n)+'</div>';
  $("factText").textContent=br.fakta;
  $("fCount").textContent=(i+1)+" / "+BREEDS.length;
}
function goFact(dir){
  if(factBusy)return;
  var card=document.querySelector(".fact-card"),n=BREEDS.length,i=(factIdx+dir+n)%n;
  factBusy=true;
  card.style.setProperty("--dx",(dir>0?-24:24)+"px");
  card.classList.add("swap");                    /* 1. geser sedikit sambil menghilang */
  var ready=0;
  function done(){
    if(++ready<2)return;                         /* tunggu fade-out DAN foto baru siap */
    var h0=card.offsetHeight;
    factIdx=i;fillFact(i);
    card.style.height="auto";var h1=card.offsetHeight;
    card.style.height=h0+"px";
    card.classList.remove("swap");card.classList.add("pre"); /* posisi awal dari sisi seberang */
    void card.offsetHeight;
    card.classList.remove("pre");                /* 2. meluncur masuk sambil muncul */
    card.style.height=h1+"px";
    setTimeout(function(){card.style.height="";factBusy=false},FADE_MS+100);
  }
  setTimeout(done,FADE_MS);
  preloadPhoto(BREEDS[i],done);
}
function scheduleFact(){
  clearTimeout(factTimer);
  factTimer=setTimeout(function(){
    if(factHover||document.hidden||factBusy){scheduleFact();return}
    goFact(1);scheduleFact();
  },ROTASI_MENIT*60000);
}
function manualFact(dir){goFact(dir);scheduleFact()}   /* geser manual: hitung ulang timer otomatis */
factIdx=Math.floor(Date.now()/(ROTASI_MENIT*60000))%BREEDS.length;
fillFact(factIdx);scheduleFact();
$("fPrev").onclick=function(){manualFact(-1)};
$("fNext").onclick=function(){manualFact(1)};
(function(){
  var card=document.querySelector(".fact-card"),sx=0,sy=0,down=false;
  card.addEventListener("pointerdown",function(e){if(e.target.closest("button"))return;down=true;sx=e.clientX;sy=e.clientY});
  card.addEventListener("pointerup",function(e){
    if(!down)return;down=false;
    var dx=e.clientX-sx,dy=e.clientY-sy;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)manualFact(dx<0?1:-1);
  });
  card.addEventListener("pointercancel",function(){down=false});
  card.addEventListener("mouseenter",function(){factHover=true});
  card.addEventListener("mouseleave",function(){factHover=false});
  card.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")manualFact(-1);if(e.key==="ArrowRight")manualFact(1)});
})();

/* ---------- Katalog ---------- */
function renderBreeds(){
  var q=$("q").value.trim().toLowerCase(),fs=$("fSize").value,ff=$("fFur").value,ft=$("fTemp").value,fb=$("fBeg").checked,fv=$("fFav").checked;
  var list=BREEDS.map(function(b,i){return{b:b,i:i}}).filter(function(x){
    var b=x.b;
    return (!q||(b.n+" "+b.o).toLowerCase().indexOf(q)>-1)&&(!fs||b.s===fs)&&(!ff||b.f===ff)&&(!ft||b.t===ft)&&(!fb||b.b)&&(!fv||FAVS.indexOf(b.n)>-1);
  });
  $("breedGrid").innerHTML=list.length?list.map(function(x){
    var b=x.b,fav=FAVS.indexOf(b.n)>-1;
    return '<article class="card"><button class="fav" data-fav="'+x.i+'" aria-pressed="'+fav+'" aria-label="Favorit '+esc(b.n)+'">'+(fav?"♥":"♡")+'</button>'+
      cover(b)+
      '<div><div class="nm">'+esc(b.n)+'</div><div class="or">'+esc(b.o)+' · '+b.u+'</div></div>'+
      '<div class="tags"><span class="tag">'+b.s+'</span><span class="tag">Bulu '+b.f.toLowerCase()+'</span><span class="tag">'+b.t+'</span>'+(b.b?'<span class="tag ok">Cocok pemula</span>':'')+'</div>'+
      '<button class="more" data-open="'+x.i+'">Lihat detail</button></article>';
  }).join(""):'<div class="empty">Tidak ada ras yang cocok. Coba ubah pencarian atau filter.</div>';
}
["q","fSize","fFur","fTemp","fBeg","fFav"].forEach(function(id){$(id).addEventListener("input",renderBreeds)});
$("breedGrid").addEventListener("click",function(e){
  var f=e.target.closest("[data-fav]"),o=e.target.closest("[data-open]");
  if(f){var n=BREEDS[+f.dataset.fav].n,k=FAVS.indexOf(n);if(k>-1)FAVS.splice(k,1);else FAVS.push(n);saveFavs();renderBreeds()}
  if(o)openBreed(+o.dataset.open);
});
var curBreed=-1,lastFocus=null;
function openBreed(i){
  var b=BREEDS[i],fav=FAVS.indexOf(b.n)>-1;curBreed=i;
  if(document.getElementById("overlay").hidden)lastFocus=document.activeElement;
  pushRecent(i);
  var rows=[["Energi",b.lv.e],["Manja",b.lv.a],["Suara",b.lv.v]].map(function(r){return '<div class="rt"><span>'+r[0]+'</span>'+meter(r[1],5)+'</div>'}).join("")+
    '<div class="rt"><span>Perawatan bulu</span>'+meter(b.g,3)+'</div>';
  $("modal").innerHTML=
   '<div class="m-hero" style="--bc:'+b.c+'">'+face(b)+photo(b,"ph")+
     '<button class="m-x" id="closeM" type="button" aria-label="Tutup">✕</button>'+
     '<button class="m-fav" id="favM" type="button" aria-pressed="'+fav+'" aria-label="Favorit">'+(fav?"♥":"♡")+'</button>'+
   '</div>'+
   '<div class="m-body">'+
    '<div><h3 id="mTitle">'+esc(b.n)+'</h3><div class="or" style="color:var(--muted)">Asal: '+esc(b.o)+'</div></div>'+
    '<div class="tags"><span class="tag">'+b.s+'</span><span class="tag">Bulu '+b.f.toLowerCase()+'</span><span class="tag">'+b.t+'</span>'+(b.b?'<span class="tag ok">Cocok pemula</span>':'')+'</div>'+
    '<p>'+esc(b.d)+'</p>'+
    '<div class="stats"><div><b>Usia hidup</b>'+b.u+'</div><div><b>Berat dewasa</b>'+b.w+'</div></div>'+
    '<div class="m-sec"><h4>Karakter</h4><p>'+esc(b.sifat)+'</p><div class="rates">'+rows+'</div></div>'+
    '<div class="m-sec warn"><h4>Kesehatan yang perlu diperhatikan</h4><p>'+esc(b.kes)+'</p></div>'+
    '<div class="m-cols"><div class="m-sec good"><h4>Cocok untuk</h4><p>'+esc(b.cocok)+'</p></div><div class="m-sec bad"><h4>Perlu dipertimbangkan</h4><p>'+esc(b.kurang)+'</p></div></div>'+
    '<div class="m-sec"><h4>Tips merawat</h4><p>'+esc(b.tip)+'</p></div>'+
    '<div class="m-fact"><b>Tahukah kamu?</b> '+esc(b.fakta)+'</div>'+
    '<div class="m-nav"><button class="btn alt" id="prevM" type="button">← Sebelumnya</button><button class="btn alt" id="nextM" type="button">Berikutnya →</button></div>'+
   '</div>';
  $("overlay").hidden=false;document.body.style.overflow="hidden";$("modal").scrollTop=0;$("closeM").focus();
}
function closeModal(){$("overlay").hidden=true;document.body.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus()}
$("modal").addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.id==="closeM")closeModal();
  else if(t.id==="prevM")openBreed((curBreed-1+BREEDS.length)%BREEDS.length);
  else if(t.id==="nextM")openBreed((curBreed+1)%BREEDS.length);
  else if(t.id==="favM"){var n=BREEDS[curBreed].n,k=FAVS.indexOf(n);if(k>-1)FAVS.splice(k,1);else FAVS.push(n);saveFavs();renderBreeds();openBreed(curBreed)}
});
$("overlay").addEventListener("click",function(e){if(e.target===this)closeModal()});
document.addEventListener("keydown",function(e){
  if($("overlay").hidden)return;
  if(e.key==="Escape")closeModal();
  if(e.key==="ArrowLeft")openBreed((curBreed-1+BREEDS.length)%BREEDS.length);
  if(e.key==="ArrowRight")openBreed((curBreed+1)%BREEDS.length);
});
renderBreeds();

/* ---------- Kuis ---------- */
var step=0,ans={};
function renderQuiz(){
  var box=$("quiz");
  if(step>=QUIZ.length){
    var scored=BREEDS.map(function(b){
      var s=0;
      if(ans.f&&b.f===ans.f)s+=2;
      if(ans.t&&b.t===ans.t)s+=3;
      if(ans.small){if(b.s!=="Besar")s+=1;if(b.s==="Kecil")s+=1}
      if(ans.big&&b.s==="Besar")s+=2;
      if(ans.beg&&b.b)s+=2;
      if(ans.beg&&b.g===3)s-=2;
      return{b:b,s:s};
    }).sort(function(a,b){return b.s-a.s});
    var top=scored[0].b,alt=scored.slice(1,3).map(function(x){return x.b.n}).join(" dan ");
    box.innerHTML='<div class="result">'+cover(top,"res")+'<div><div class="eyebrow">Rekomendasi untukmu</div><h3 style="font-size:1.8rem">'+esc(top.n)+'</h3><p>'+esc(top.d)+'</p><p><b>Tips:</b> '+esc(top.tip)+'</p><p style="color:var(--muted)">Alternatif lain: '+esc(alt)+'.</p><div><button class="btn" id="redo" type="button">Ulangi kuis</button></div></div></div>';
    $("redo").onclick=function(){step=0;ans={};renderQuiz()};
    return;
  }
  var cur=QUIZ[step];
  box.innerHTML='<div class="bar"><i style="width:'+(step/QUIZ.length*100)+'%"></i></div><div class="eyebrow">Pertanyaan '+(step+1)+' dari '+QUIZ.length+'</div><h3 style="margin-top:6px">'+esc(cur.q)+'</h3><div class="opts">'+
    cur.o.map(function(o,i){return '<button class="opt" data-i="'+i+'" type="button">'+esc(o[0])+'</button>'}).join("")+'</div>';
}
$("quiz").addEventListener("click",function(e){
  var b=e.target.closest(".opt");if(!b)return;
  var v=QUIZ[step].o[+b.dataset.i][1];for(var k in v)ans[k]=v[k];
  step++;renderQuiz();
});
renderQuiz();

/* ---------- Perawatan ---------- */
var tabKeys=Object.keys(CARE),curTab=tabKeys[0];
function renderCare(){
  $("tabs").innerHTML=tabKeys.map(function(k){return '<button class="tab" role="tab" aria-selected="'+(k===curTab)+'" data-k="'+k+'" type="button">'+k+'</button>'}).join("");
  $("tabpanel").innerHTML='<h3>'+curTab+'</h3><ul>'+CARE[curTab].map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+'</ul>';
}
$("tabs").addEventListener("click",function(e){var t=e.target.closest(".tab");if(t){curTab=t.dataset.k;renderCare()}});
renderCare();

/* ---------- Alat bantu ---------- */
function calcAge(){
  var y=Math.max(0,+$("ageY").value||0),m=Math.min(11,Math.max(0,+$("ageM").value||0)),a=y+m/12,h=humanAge(a);
  var fase=a<1?"Masa kitten":a<7?"Dewasa":a<11?"Paruh baya":a<15?"Senior":"Sangat senior";
  $("ageOut").innerHTML='Setara sekitar <strong>'+Math.round(h)+' tahun</strong> manusia<br><span style="font-weight:400;color:var(--muted)">'+fase+'</span>';
}
function calcFood(){
  var w=+$("wt").value||0,k=+$("stage").value;
  if(w<=0){$("foodOut").textContent="Isi berat kucing.";return}
  var rer=70*Math.pow(w,0.75),kcal=Math.round(rer*k),g=Math.round(kcal/4);
  $("foodOut").innerHTML='Sekitar <strong>'+kcal+' kkal</strong> per hari<br><span style="font-weight:400;color:var(--muted)">Kira-kira '+g+' g makanan kering (dengan asumsi 4 kkal/g), dibagi 2 sampai 3 kali makan. Cek label kemasan karena kalori tiap merek berbeda.</span>';
}
["ageY","ageM"].forEach(function(id){$(id).addEventListener("input",calcAge)});
["wt","stage"].forEach(function(id){$(id).addEventListener("input",calcFood)});
calcAge();calcFood();

var LBL={aman:"Aman",hati:"Hati-hati",bahaya:"Bahaya"};
function renderFoods(){
  var q=$("foodQ").value.trim().toLowerCase();
  var l=FOODS.filter(function(f){return !q||f.n.toLowerCase().indexOf(q)>-1});
  $("foodList").innerHTML=l.length?l.map(function(f){return '<div class="food '+f.s+'"><b>'+LBL[f.s]+': '+esc(f.n)+'</b>'+esc(f.d)+'</div>'}).join(""):'<div class="empty">Belum ada di daftar. Kalau ragu, jangan diberikan dan tanya dokter hewan.</div>';
}
$("foodQ").addEventListener("input",renderFoods);renderFoods();

function randNames(){
  var l=NAMES[$("nameCat").value].slice().sort(function(){return Math.random()-.5}).slice(0,5);
  $("nameOut").innerHTML=l.map(function(n){return "<span>"+esc(n)+"</span>"}).join("");
}
$("nameBtn").onclick=randNames;$("nameCat").addEventListener("input",randNames);randNames();

/* ---------- Bahasa kucing ---------- */
(function(){
  var groups=[{k:"Suara",t:"Suara",d:"Bunyi yang kucing keluarkan"},{k:"Tubuh",t:"Bahasa tubuh",d:"Gerak dan posisi tubuh"}];
  $("cues").innerHTML=groups.map(function(g){
    var items=CUES.filter(function(c){return c.g===g.k});
    return '<section class="cue-col" aria-label="'+g.t+'"><header><h3>'+g.t+'</h3><span>'+items.length+' tanda &middot; '+g.d+'</span></header><ul>'+
      items.map(function(c){return '<li><b>'+esc(c.k)+'</b><span>'+esc(c.v)+'</span></li>'}).join("")+'</ul></section>';
  }).join("");
})();

/* ---------- Checklist kucing baru (progres tersimpan) ---------- */
(function(){
  var boxes=[].slice.call(document.querySelectorAll(".cl input")),KEY="dk_checklist",saved=[];
  try{saved=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){}
  function update(save){
    var n=boxes.filter(function(b){return b.checked}).length;
    $("clCount").textContent=n+" dari "+boxes.length+" selesai";
    $("clBar").style.width=(boxes.length?n/boxes.length*100:0)+"%";
    [].forEach.call(document.querySelectorAll(".steps>li"),function(li){
      var bs=li.querySelectorAll(".cl input"),all=bs.length>0&&[].every.call(bs,function(b){return b.checked});
      li.classList.toggle("done",all);
      var num=li.querySelector(".step-n");if(num)num.setAttribute("title",all?"Tahap selesai":"");
    });
    if(save){try{localStorage.setItem(KEY,JSON.stringify(boxes.map(function(b){return b.checked})))}catch(e){}}
  }
  boxes.forEach(function(b,i){b.checked=!!saved[i];b.addEventListener("change",function(){update(true)})});
  update(false);
})();

/* ---------- Helper umum ---------- */
var TOASTQ=[],toastBusy=false;                          /* antrean pesan: masuk duluan, tampil duluan */
function toast(msg){TOASTQ.push(msg);if(!toastBusy)nextToast()}
function nextToast(){
  var t=$("toast"),m=TOASTQ.shift();
  if(m===undefined){toastBusy=false;return}
  toastBusy=true;t.textContent=m;t.hidden=false;
  setTimeout(function(){t.hidden=true;setTimeout(nextToast,180)},2000);
}
function pad(n){return String(n).padStart(2,"0")}
function fmtTime(s){s=Math.floor(s||0);return Math.floor(s/60)+":"+pad(s%60)}
function save(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch(e){}}
function load(key,def){try{var v=JSON.parse(localStorage.getItem(key));return v==null?def:v}catch(e){return def}}
function imgSrc(b){return "img/"+b.id+(b.id==="persia"?".webp":".jpg")}

/* ---------- Navigasi: menu aktif, tinggi navbar, progress scroll, tombol ke atas ---------- */
(function(){
  var bar=document.querySelector(".topbar"),links=document.querySelectorAll(".nav-links a"),box=document.querySelector(".nav-links");
  function setNavH(){document.documentElement.style.setProperty("--navh",bar.offsetHeight+"px")}
  setNavH();addEventListener("resize",setNavH);addEventListener("load",setNavH);
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(!en.isIntersecting)return;
        links.forEach(function(a){
          var on=a.getAttribute("href")==="#"+en.target.id;a.classList.toggle("on",on);
          if(on&&box.scrollWidth>box.clientWidth)box.scrollTo({left:a.offsetLeft-12,behavior:"smooth"});
        });
      });
    },{rootMargin:"-35% 0px -60% 0px"});
    links.forEach(function(a){var s=document.getElementById(a.getAttribute("href").slice(1));if(s&&s.tagName==="SECTION")io.observe(s)});
  }
  addEventListener("scroll",function(){                 /* event scroll */
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    $("scrollBar").style.width=(max>0?h.scrollTop/max*100:0)+"%";
    $("toTop").hidden=h.scrollTop<600;
  },{passive:true});
  $("toTop").onclick=function(){scrollTo({top:0,behavior:"smooth"})};
})();

/* ---------- Musik & pemutar audio (Audio API) ---------- */
var aud=$("aud");aud.volume=.6;
function togglePlay(){
  if(aud.paused){var p=aud.play();if(p&&p.catch)p.catch(function(){toast("Browser menahan pemutaran, coba klik lagi.")})}
  else aud.pause();
}
function syncAudio(){
  $("audPlay").textContent=aud.paused?"Putar":"Jeda";
  $("musicBtn").setAttribute("aria-pressed",String(!aud.paused));
}
aud.addEventListener("play",syncAudio);aud.addEventListener("pause",syncAudio);
function syncTime(){
  $("audSeek").value=aud.duration?aud.currentTime/aud.duration*100:0;
  $("audTime").textContent=fmtTime(aud.currentTime)+" / "+fmtTime(aud.duration);
}
aud.addEventListener("timeupdate",syncTime);aud.addEventListener("loadedmetadata",syncTime);
$("audPlay").onclick=$("musicBtn").onclick=togglePlay;
$("audSeek").addEventListener("input",function(){if(aud.duration)aud.currentTime=aud.duration*this.value/100});
$("audVol").addEventListener("input",function(){aud.volume=+this.value});
document.addEventListener("play",function(e){          /* hanya satu media yang boleh berbunyi */
  document.querySelectorAll("audio,video").forEach(function(m){if(m!==e.target)m.pause()});
},true);
$("vidSpeed").addEventListener("change",function(){$("vid").playbackRate=+this.value});

/* ---------- Linked list: dipakai galeri foto ---------- */
class ListNode{constructor(value){this.value=value;this.next=null}}
class LinkedList{
  constructor(){this.head=null;this.length=0}
  append(value){                                        /* tambah di belakang: telusuri sampai node terakhir */
    var n=new ListNode(value);
    if(!this.head)this.head=n;else{var c=this.head;while(c.next)c=c.next;c.next=n}
    this.length++;return this.length-1;
  }
  prepend(value){var n=new ListNode(value);n.next=this.head;this.head=n;this.length++;return 0}
  insertAt(i,value){
    if(i<=0)return this.prepend(value);
    if(i>=this.length)return this.append(value);
    var c=this.head;for(var k=0;k<i-1;k++)c=c.next;
    var n=new ListNode(value);n.next=c.next;c.next=n;this.length++;return i;
  }
  remove(value){
    if(!this.head)return false;
    if(this.head.value===value){this.head=this.head.next;this.length--;return true}
    var c=this.head;while(c.next&&c.next.value!==value)c=c.next;
    if(!c.next)return false;
    c.next=c.next.next;this.length--;return true;
  }
  indexOf(value){var c=this.head,i=0;while(c){if(c.value===value)return i;c=c.next;i++}return -1}
  reverse(){var prev=null,c=this.head;while(c){var nx=c.next;c.next=prev;prev=c;c=nx}this.head=prev}
  clear(){this.head=null;this.length=0}
  nodeAt(i){var c=this.head;while(c&&i-->0)c=c.next;return c}
  prevOf(node){var c=this.head;while(c&&c.next!==node)c=c.next;return c}
  toArray(){var a=[],c=this.head;while(c){a.push(c.value);c=c.next}return a}
}
/* ---------- Tabel perbandingan ras (bisa diurutkan) ---------- */
var sortKey="n",sortDir=1;
function renderTable(){
  var rows=BREEDS.map(function(b,i){return{b:b,i:i}});
  rows.sort(function(x,y){
    var a=x.b[sortKey],c=y.b[sortKey];
    return (typeof a==="number"?a-c:String(a).localeCompare(String(c),"id"))*sortDir;
  });
  $("breedRows").innerHTML=rows.map(function(r){
    var b=r.b;
    return "<tr><th scope=\"row\"><button type=\"button\" data-i=\""+r.i+"\">"+esc(b.n)+"</button></th><td>"+esc(b.o)+"</td><td>"+b.s+"</td><td>"+b.f+"</td><td>"+b.t+"</td><td>"+["Ringan","Sedang","Rutin"][b.g-1]+"</td></tr>";
  }).join("");
  document.querySelectorAll("#tblBreeds thead button").forEach(function(btn){
    if(btn.dataset.key===sortKey)btn.dataset.dir=sortDir;else delete btn.dataset.dir;
  });
  var SN={n:"nama",o:"asal",s:"ukuran",f:"bulu",t:"sifat",g:"perawatan bulu"};
  $("tblNote").textContent=BREEDS.length+" ras, diurutkan menurut "+SN[sortKey]+(sortDir>0?" (A ke Z)":" (Z ke A)")+". Klik nama ras untuk melihat detail.";
}
$("tblBreeds").addEventListener("click",function(e){
  var h=e.target.closest("thead button"),n=e.target.closest("tbody button");
  if(h){sortDir=(sortKey===h.dataset.key)?-sortDir:1;sortKey=h.dataset.key;renderTable()}
  if(n)openBreed(+n.dataset.i);
});
renderTable();

/* ---------- Formulir adopsi ---------- */
$("daftarRas").innerHTML=BREEDS.map(function(b){return '<option value="'+esc(b.n)+'">'}).join("");
var today=new Date().toISOString().slice(0,10);
$("f_lahir").max=today;
$("f_kunjung").min=today+"T00:00";
var RULES={
  f_nama:function(v){return /^[A-Za-z' .]{3,40}$/.test(v.trim())?"":"Nama 3 sampai 40 huruf, tanpa angka."},
  f_email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?"":"Format email belum benar."},
  f_telp:function(v){return /^08\d{8,11}$/.test(v)?"":"Diawali 08, total 10 sampai 13 digit."},
  f_lahir:function(v){
    if(!v)return "Isi tanggal lahir.";
    var umur=(Date.now()-new Date(v).getTime())/31557600000;
    return umur>=17?"":"Usia minimal 17 tahun.";
  },
  f_pass:function(v){return /^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(v)?"":"Minimal 6 karakter, harus ada huruf dan angka."},
  f_ras:function(v){return v.trim()?"":"Pilih atau ketik ras."},
  f_ukuran:function(v){return v?"":"Pilih ukuran."},
  f_jumlah:function(v){return (+v>=1&&+v<=5)?"":"Jumlah 1 sampai 5."},
  f_setuju:function(){return $("f_setuju").checked?"":"Centang persetujuan dulu."}
};
function checkField(id){
  var msg=RULES[id]($(id).value),out=document.querySelector('.err[data-for="'+id+'"]');
  if(out)out.textContent=msg;
  return msg;
}
function updateProg(){
  var ids=Object.keys(RULES),ok=ids.filter(function(id){return RULES[id]($(id).value)===""}).length;
  $("formProg").value=Math.round(ok/ids.length*100);
}
var form=$("adoptForm");
form.addEventListener("input",function(e){
  if(RULES[e.target.id]&&form.classList.contains("touched"))checkField(e.target.id);
  updateProg();
});
form.addEventListener("focusout",function(e){if(RULES[e.target.id]&&e.target.type!=="checkbox"&&e.target.value!=="")checkField(e.target.id)});
$("f_usia").addEventListener("input",function(){$("usiaOut").textContent=this.value});
$("f_catatan").addEventListener("input",function(){
  var n=this.value.length;$("catCount").textContent=n+"/120";$("catMeter").value=n;
});
var ADOPT=load("kucing-adopsi",[]);
function renderAdopt(){
  $("adoptRows").innerHTML=ADOPT.length?ADOPT.map(function(a,i){
    return "<tr><td>"+(i+1)+"</td><td>"+esc(a.nama)+"</td><td>"+esc(a.email)+"</td><td>"+esc(a.ras)+" ("+esc(a.kelamin)+")</td><td>"+esc(a.jumlah)+"</td><td><button class=\"btn sm alt\" type=\"button\" data-del=\""+i+"\">Hapus</button></td></tr>";
  }).join(""):'<tr><td colspan="6">Belum ada pengajuan. Isi formulir di atas.</td></tr>';
}
form.addEventListener("submit",function(e){
  e.preventDefault();
  form.classList.add("touched");
  var errs=Object.keys(RULES).filter(function(id){return checkField(id)!==""});
  if(errs.length){
    $("formMsg").textContent="Ada "+errs.length+" isian yang perlu diperbaiki.";
    $(errs[0]).focus();return;
  }
  var fd=new FormData(form),data=Object.fromEntries(fd.entries());
  data.siap=fd.getAll("siap");
  data.foto=$("f_foto").files[0]?$("f_foto").files[0].name:"";
  delete data.pass;                                     /* kata sandi tidak disimpan */
  ADOPT.push(data);save("kucing-adopsi",ADOPT);renderAdopt();
  $("formMsg").textContent="Terima kasih, "+data.nama+"! Pengajuan untuk "+data.jumlah+" kucing "+data.ras+" tersimpan.";
  toast("Pengajuan tersimpan");
  form.reset();form.classList.remove("touched");
  document.querySelectorAll(".err").forEach(function(s){s.textContent=""});
  $("usiaOut").textContent="12";$("catCount").textContent="0/120";$("catMeter").value=0;updateProg();
});
$("formReset").addEventListener("click",function(){
  form.classList.remove("touched");$("formMsg").textContent="";
  document.querySelectorAll(".err").forEach(function(s){s.textContent=""});
  setTimeout(function(){updateProg();$("usiaOut").textContent="12";$("catCount").textContent="0/120";$("catMeter").value=0},0);
});
$("fillDemo").onclick=function(){
  var v={f_nama:"Kelsey Ananda",f_email:"kelsey@contoh.id",f_telp:"081234567890",f_lahir:"2005-05-17",f_pass:"meong123",f_ras:"Maine Coon",f_ukuran:"Besar",f_jumlah:"1"};
  for(var id in v){$(id).value=v[id]}
  $("f_setuju").checked=true;$("f_catatan").value="Rumah punya halaman kecil dan jendela besar.";
  $("f_catatan").dispatchEvent(new Event("input",{bubbles:true}));updateProg();
};
var delIdx=-1,dlg=$("confirmDlg");
$("adoptRows").addEventListener("click",function(e){
  var b=e.target.closest("[data-del]");if(!b)return;
  delIdx=+b.dataset.del;$("dlgText").textContent='Hapus pengajuan atas nama "'+ADOPT[delIdx].nama+'"?';
  if(dlg.showModal)dlg.showModal();else if(confirm("Hapus data ini?")){ADOPT.splice(delIdx,1);save("kucing-adopsi",ADOPT);renderAdopt()}
});
dlg.addEventListener("close",function(){
  if(dlg.returnValue==="yes"&&delIdx>-1){ADOPT.splice(delIdx,1);save("kucing-adopsi",ADOPT);renderAdopt();toast("Data dihapus")}
  dlg.returnValue="";delIdx=-1;
});
renderAdopt();updateProg();

/* ---------- Galeri foto dan papan jejak kaki ---------- */
var GAL=new LinkedList();BREEDS.forEach(function(b){GAL.append(b)});
var galCur=GAL.head,galTimer=null;
$("galThumbs").innerHTML=BREEDS.map(function(b,i){
  return '<li><button type="button" data-g="'+i+'" aria-label="Foto '+esc(b.n)+'"><img src="'+imgSrc(b)+'" alt="" loading="lazy"></button></li>';
}).join("");
function showGal(node){
  galCur=node;var img=$("galImg"),b=node.value;img.classList.add("fade");
  setTimeout(function(){
    img.src=imgSrc(b);img.alt="Foto kucing "+b.n;
    var src=img.parentNode.querySelector("source");if(src)src.srcset=imgSrc(b);
    $("galCap").textContent=b.n+" ("+b.o+") - foto "+(BREEDS.indexOf(b)+1)+" dari "+GAL.length;
    img.classList.remove("fade");
  },180);
  document.querySelectorAll("#galThumbs button").forEach(function(btn,i){btn.setAttribute("aria-current",String(GAL.nodeAt(i)===node))});
}
function galNext(){showGal(galCur.next||GAL.head)}                      /* ujung list: kembali ke head (melingkar) */
function galPrev(){showGal(GAL.prevOf(galCur)||GAL.nodeAt(GAL.length-1))}
$("galNext").onclick=galNext;$("galPrev").onclick=galPrev;
$("galThumbs").addEventListener("click",function(e){var b=e.target.closest("[data-g]");if(b)showGal(GAL.nodeAt(+b.dataset.g))});
$("galAuto").onclick=function(){
  if(galTimer){clearInterval(galTimer);galTimer=null;this.textContent="Putar otomatis"}
  else{galTimer=setInterval(galNext,2500);this.textContent="Berhenti"}
};
showGal(GAL.head);

(function(){
  var cv=$("pawCanvas"),ctx=cv.getContext("2d"),down=false,lx=-99,ly=-99;
  function paw(x,y){
    ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--accent")||"#e8573f";
    ctx.beginPath();ctx.ellipse(x,y+7,9,7.5,0,0,Math.PI*2);ctx.fill();
    [[-10,-4],[-4,-10],[4,-10],[10,-4]].forEach(function(o){ctx.beginPath();ctx.arc(x+o[0],y+o[1],3.6,0,Math.PI*2);ctx.fill()});
  }
  function at(e){
    var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;
    if(Math.hypot(x-lx,y-ly)>22){paw(x,y);lx=x;ly=y}
  }
  cv.addEventListener("pointerdown",function(e){down=true;lx=ly=-99;at(e)});
  cv.addEventListener("pointermove",function(e){if(down)at(e)});
  addEventListener("pointerup",function(){down=false});
  $("pawClear").onclick=function(){ctx.clearRect(0,0,cv.width,cv.height)};
})();

/* ---------- Umur kucing dalam tahun manusia (dipakai kalkulator & kartu peliharaan) ---------- */
function humanAge(a){
  if(a<=1)return a*15;
  if(a<=2)return 15+(a-1)*9;
  return 24+(a-2)*4;
}

/* ---------- Daftar belanja kucing ---------- */
var TODO=load("kucing-belanja",[{t:"Makanan kering",d:false},{t:"Pasir kucing",d:true}]);
function renderTodo(){
  var ul=$("todoList");ul.innerHTML="";
  TODO.forEach(function(it,i){
    var li=document.createElement("li"),sp=document.createElement("span"),bt=document.createElement("button");
    li.dataset.i=i;li.className=it.d?"done":"";
    sp.textContent=it.t;bt.type="button";bt.textContent="\u2715";bt.setAttribute("aria-label","Hapus "+it.t);
    li.appendChild(sp);li.appendChild(bt);ul.appendChild(li);
  });
  var done=TODO.filter(function(x){return x.d}).length;
  $("todoCount").textContent=TODO.length?done+" dari "+TODO.length+" item sudah dibeli. Klik teks untuk mencoret.":"Daftar kosong.";
  save("kucing-belanja",TODO);
}
$("todoForm").addEventListener("submit",function(e){
  e.preventDefault();var v=$("todoIn").value.trim();
  if(!v)return toast("Tulis nama item dulu");
  if(TODO.some(function(x){return x.t.toLowerCase()===v.toLowerCase()}))return toast("Item sudah ada");
  TODO.push({t:v,d:false});$("todoIn").value="";renderTodo();$("todoIn").focus();
});
$("todoList").addEventListener("click",function(e){
  var li=e.target.closest("li");if(!li)return;var i=+li.dataset.i;
  if(e.target.tagName==="BUTTON")TODO.splice(i,1);else TODO[i].d=!TODO[i].d;
  renderTodo();
});
renderTodo();

/* ---------- Kartu kucing peliharaan (class + pewarisan) ---------- */
class Kucing{
  #umur;static jumlah=0;
  constructor(nama,ras,umur=1){this.nama=nama;this.ras=ras;this.umur=umur;Kucing.jumlah++}
  get umur(){return this.#umur}
  set umur(v){if(isNaN(v)||v<0)throw new RangeError("Umur tidak boleh kosong atau negatif.");this.#umur=v}
  get umurManusia(){return Math.round(humanAge(this.#umur))}
  suara(){return "Meong!"}
  sapa(){return this.nama+" berkata: "+this.suara()}
}
class KucingTenang extends Kucing{suara(){return "Meong... (pelan dan santai)"}}
class KucingAktif extends Kucing{suara(){return "Meong! Meong! (minta main)"}}
function buatKucing(nama,b,umur){
  return b.t==="Tenang"?new KucingTenang(nama,b.n,umur):b.t==="Aktif"?new KucingAktif(nama,b.n,umur):new Kucing(nama,b.n,umur);
}
$("petRas").innerHTML=BREEDS.map(function(b,i){return '<option value="'+i+'">'+esc(b.n)+"</option>"}).join("");
var PET=load("kucing-peliharaan",null);
function renderPet(){
  if(!PET){$("petOut").innerHTML="";return}
  var b=BREEDS[PET.ras],k;
  try{k=buatKucing(PET.nama,b,PET.umur)}catch(err){$("petOut").textContent=err.message;return}
  $("petOut").innerHTML=cover(b)+'<div><div class="nm">'+esc(k.nama)+'</div><div class="or">'+esc(k.ras)+' &middot; '+k.umur+' tahun (setara '+k.umurManusia+' tahun manusia)</div><p>'+esc(k.sapa())+'</p></div>';
}
$("petBtn").onclick=function(){
  var nama=$("petNama").value.trim()||"Tanpa nama",umur=parseFloat($("petUmur").value);
  try{buatKucing(nama,BREEDS[+$("petRas").value],umur)}catch(err){toast(err.message);return}
  PET={nama:nama,ras:+$("petRas").value,umur:umur};save("kucing-peliharaan",PET);renderPet();
};
if(PET){$("petNama").value=PET.nama;$("petUmur").value=PET.umur;$("petRas").value=PET.ras}
renderPet();

/* ---------- Terakhir dilihat (tumpukan: yang terbaru di atas) ---------- */
var RECENT=load("kucing-terakhir",[]);
function pushRecent(i){
  var k=RECENT.indexOf(i);if(k>-1)RECENT.splice(k,1);
  RECENT.push(i);if(RECENT.length>5)RECENT.shift();
  save("kucing-terakhir",RECENT);renderRecent();
}
function renderRecent(){
  var box=$("recent");
  if(!RECENT.length){box.hidden=true;return}
  box.hidden=false;
  box.innerHTML='<span class="lb">Terakhir dilihat</span>'+RECENT.slice().reverse().map(function(i){
    return '<button type="button" class="chip" data-r="'+i+'">'+esc(BREEDS[i].n)+'</button>';
  }).join("")+'<button type="button" class="chip clr" id="recentClr">Hapus riwayat</button>';
}
$("recent").addEventListener("click",function(e){
  if(e.target.id==="recentClr"){RECENT.length=0;save("kucing-terakhir",RECENT);renderRecent();return}
  var c=e.target.closest("[data-r]");if(c)openBreed(+c.dataset.r);
});
renderRecent();
