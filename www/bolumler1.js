/* Akıl Var Mı? – 1–50. bölümler ve ilk bölümlerin yem eşyaları (Türkçe asıl metin)
   İngilizcesi araclar/cevir.js ile bu dosyadan üretilir (bolumler.en.js); çeviriler ceviri/en.json içindedir. */
window.LEVELS = [
  {
    title: "Çay demlenmiyor! ☕",
    story: "Misafir kapıda, çay yok! Ama ocak bir türlü yanmıyor...",
    bg: "linear-gradient(180deg,#ffe7b8 0%,#ffd08a 100%)",
    hint: "Ocakla uğraşma. Mutfakta elektrikle çalışan bir şey var...",
    win: "Su ısıtıcısını akıl ettin, misafir çayını içti!",
    items: [
      {id:"ocak", em:"cz-ocak", lb:"Ocak", x:28, y:30, target:true, look:"Düğmeyi çeviriyorsun... tık tık... alev yok."},
      {id:"tup", em:"cz-tup", lb:"Tüp", x:12, y:66, target:true, look:"Tüpü kaldırdın. Tüy gibi hafif!"},
      {id:"priz", em:"cz-priz", lb:"Priz", x:86, y:22, target:true, look:"Duvarda bir priz. Boşta duruyor."},
      {id:"demlik", em:"🫖", lb:"Demlik", x:58, y:34, drag:true, target:true, look:"Demlikte çay hazır, sadece kaynar su lazım."},
      {id:"kibrit", em:"cz-kibrit", lb:"Kibrit", x:40, y:72, drag:true, look:"Kibrit kutusu. İçinde birkaç çöp var."},
      {id:"kettle", em:s=> s.hot ? "cz-isiticiS" : "cz-isitici", lb:s=> s.hot ? "Su ısıtıcısı ♨️ (kaynadı)" : "Su ısıtıcısı (fişi çekik)", x:76, y:70, drag:true, look:s=> s.hot ? "Su fokur fokur kaynamış!" : "İçinde su var ama fişi takılı değil."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kettle>priz"){ if(s.hot) return {type:"info", msg:"Zaten kaynadı, şimdi demliğe dök!"}; s.hot=true; return {type:"progress", msg:"Fişi taktın... Fokur fokur! Su kaynadı ♨️", flash:"kettle"}; }
      if(k==="kettle>demlik") return s.hot ? {type:"win", msg:"Kaynar su demliğe! Çay demlendi ☕"} : {msg:"Su buz gibi! Önce kaynatman lazım."};
      if(k==="demlik>ocak") return {msg:"Demliği ocağa koydun... ama ocak yanmıyor ki! 🤔"};
      if(k==="kibrit>ocak") return {msg:"Kibriti çaktın... gaz gelmiyor. Tüpe bir baksan?"};
      if(k==="kibrit>tup") return {msg:"Tüpe kibrit mi?! 😱 Sakın! Ayrıca tüp bomboş."};
      if(k==="demlik>priz") return {msg:"Demliği prize mi takacaksın? 😂"};
      if(k==="kettle>ocak") return {msg:"Elektrikli ısıtıcı ocakta ısınmaz 😅"};
      if(t==="tup") return {msg:"Tüpü salladın... bomboş. Tüp bitmiş!"};
      return null;
    }
  },
  {
    title: "Dolmuşta bozuk yok! 🚐",
    story: "Okula geç kalıyorsun. Cebinde sadece 200 TL var. Şoför bozuk istiyor!",
    bg: "linear-gradient(180deg,#bfe6ff 0%,#8fd0ff 100%)",
    hint: "Şoför bozamıyor... Peki durakta kim seve seve para bozar? Karnın da aç zaten 😉",
    win: "Simit aldın, üstünü bozuk aldın, dolmuşa bindin. Hem tok hem zamanında!",
    items: [
      {id:"sofor", em:"🧔", lb:"Şoför", x:22, y:28, target:true, look:"\"Bozuk ver abi, 200'lük bozamam!\""},
      {id:"teyze", em:"👵", lb:"Teyze", x:74, y:26, target:true, look:"Teyze çantasını karıştırıyor, gözlüğünü arıyor."},
      {id:"simitci", em:"🧑‍🍳", lb:"Simitçi", x:78, y:66, target:true, look:"\"Taze simit! Sıcak sıcak!\""},
      {id:"para", em:"💵", lb:"200 TL", x:30, y:72, drag:true, show:s=>!s.bozuk, look:"Koca bir 200'lük. Kimse bozamıyor."},
      {id:"bozuk", em:"🪙", lb:"Bozuk para", x:30, y:72, drag:true, show:s=>s.bozuk, look:"Şıngır şıngır bozuk para!"},
      {id:"simit", em:"🥯", lb:"Simit", x:52, y:80, drag:true, show:s=>s.bozuk, look:"Mis gibi susamlı simit."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="para>sofor") return {msg:"Şoför: \"Abi bozamam dedim ya! Bozuk ver!\""};
      if(k==="para>teyze") return {msg:"Teyze: \"Evladım bende de yok, maaşı bekliyorum\" 😄"};
      if(k==="para>simitci"){ s.bozuk=true; return {type:"progress", msg:"Bir simit aldın, simitçi üstünü bozuk verdi! 🥯🪙", flash:"bozuk"}; }
      if(k==="bozuk>sofor") return {type:"win", msg:"Şoför: \"Sağ ol abi, buyur geç!\" 🚐"};
      if(k==="simit>sofor") return {msg:"Şoför simidi aldı, teşekkür etti... ama hâlâ para istiyor 😂"};
      if(k==="simit>teyze") return {msg:"Teyze çok sevindi, dua etti 🤲 Ama yol parası duruyor."};
      if(k==="bozuk>teyze") return {msg:"Teyzeye para mı veriyorsun? O da şaşırdı 😅"};
      if(k==="bozuk>simitci") return {msg:"Simitçi: \"Bir simit daha mı? Doydun bence!\""};
      return null;
    }
  },
  {
    title: "Bebek uyumuyor! 👶",
    story: "Bebek bir türlü uyumuyor, anne yorgun. Ona yardım et!",
    bg: "linear-gradient(180deg,#e2d6ff 0%,#c8b5ff 100%)",
    hint: "Bebeğe bir şey vermeden önce kulağını aç: bu odada çok ses var...",
    win: "Gürültünün kaynağını buldun, ninniyle bebek uyudu. Anne sana dua ediyor!",
    items: [
      {id:"bebek", em:s=> s.done ? "😴" : "👶", lb:"Bebek", x:30, y:32, target:true, look:"Gözleri kocaman açık, etrafı dinliyor."},
      {id:"amca", em:"👴", lb:s=> s.quiet ? "Amca (kulaklıkla)" : "Amca (telefonda maç izliyor)", x:76, y:30, target:true, look:s=> s.quiet ? "Amca kulaklıkla mutlu mutlu izliyor." : "Telefonda yüksek sesle maç özeti izliyor! 📢 GOOOL!"},
      {id:"biberon", em:"🍼", lb:"Biberon", x:14, y:72, drag:true, look:"Ilık süt dolu biberon."},
      {id:"oyuncak", em:"🪇", lb:"Çıngırak", x:36, y:78, drag:true, look:"Şıkır şıkır çıngırak."},
      {id:"ninni", em:"🎵", lb:"Ninni", x:60, y:76, drag:true, look:"\"Dandini dandini dastana...\""},
      {id:"kulak", em:"🎧", lb:"Kulaklık", x:86, y:72, drag:true, show:s=>!s.quiet, look:"Kablosuz kulaklık. Kimin acaba?"}
    ],
    waves:s=> s.quiet ? null : {x:88, y:14},
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="biberon>bebek") return {msg:"Karnı tok, biberonu itti 🙅"};
      if(k==="oyuncak>bebek") return {msg:"Çıngırağı görünce daha da uyandı! 😆"};
      if(k==="ninni>bebek"){ if(s.quiet){ s.done=true; return {type:"win", msg:"Dandini dandini... ve mışıl mışıl uyudu 😴"}; } return {msg:"Ninni söylüyorsun ama amcanın telefonundan \"GOOOL!\" sesi geliyor, duyulmuyor!"}; }
      if(k==="kulak>amca"){ s.quiet=true; return {type:"progress", msg:"Amca kulaklığı taktı. Ohh, sessizlik! 🤫", flash:"amca"}; }
      if(k==="kulak>bebek") return {msg:"Bebeğe kulaklık mı? 😂 Olmaz!"};
      if(k==="biberon>amca") return {msg:"Amca biberona garip garip baktı 🤨"};
      if(k==="oyuncak>amca") return {msg:"Amca çıngırağı salladı, ses daha da arttı! 🙉"};
      if(k==="ninni>amca") return {msg:"Amca ninniyi duymadı bile, maç izliyor."};
      return null;
    }
  },
  {
    il: "Malatya",
    title: "Kayısı hasadı! 🍑",
    story: "Dedenin bahçesinde kayısılar olmuş, ama hepsi ağacın tepesinde. Ezmeden toplaman lazım!",
    bg: "linear-gradient(180deg,#ffe9c7 0%,#ffc879 55%,#9fd67a 100%)",
    hint: "Malatyalılar kayısıyı tek tek toplamaz. Önce ağacın altına bir şey serer...",
    win: "Tam bir Malatyalı gibi topladın: önce çarşafı serdin, sonra ağacı silktin. Tek bir kayısı bile ezilmedi!",
    items: [
      {id:"agac", em:"🌳", lb:s=> s.done ? "Kayısı ağacı 🍑🍑🍑" : "Kayısı ağacı", x:50, y:30, target:true, look:"Dallar kayısıdan eğilmiş, ama en tepedeler."},
      {id:"serili", em:"cz-carsaf", lb:"Serili çarşaf", x:50, y:58, target:true, show:s=>s.serili, look:"Ağacın altına kocaman bir çarşaf serili."},
      {id:"merdiven", em:"🪜", lb:"Merdiven", x:13, y:40, drag:true, look:"Eski bir merdiven. Bir basamağı kırık!"},
      {id:"sopa", em:"cz-sopa", lb:"Uzun sopa", x:85, y:42, drag:true, look:"Uzun bir sopa. Dallara yetişir."},
      {id:"carsaf", em:"cz-carsaf", lb:"Çarşaf", x:20, y:78, drag:true, show:s=>!s.serili, look:"Annenin eski çarşafı. Kocaman!"},
      {id:"sepet", em:"🧺", lb:"Sepet", x:78, y:78, drag:true, look:"Hasır sepet. Kayısılar buraya."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="merdiven>agac") return {msg:"Merdiveni dayadın... ama basamağı kırık, çıkamazsın! 😬"};
      if(k==="sepet>agac") return {msg:"Sepeti havaya kaldırdın, tepeye yetişmiyor 😅"};
      if(k==="carsaf>agac"){ s.serili=true; return {type:"progress", msg:"Çarşafı ağacın altına serdin. Şimdi ne yapacaksın? 🤔", flash:"serili"}; }
      if(k==="sopa>agac" || k==="sopa>serili"){
        if(s.serili){ s.done=true; return {type:"win", msg:"Dallara vurdun... kayısılar yumuşacık çarşafa yağdı! 🍑🍑🍑"}; }
        return {msg:"Kayısılar yere düştü, hepsi ezildi! 😱 Önce yere bir şey sermen lazım."};
      }
      if(k==="sepet>serili") return {msg:"Sepet hazır, ama önce kayısıların düşmesi lazım."};
      return null;
    }
  },
  {
    il: "Antalya",
    title: "Turist yol soruyor! 🏖️",
    story: "Bir turist sana \"Where is the beach?\" diye soruyor. Sen İngilizce bilmiyorsun!",
    bg: "linear-gradient(180deg,#9ee3ff 0%,#5cc8f2 50%,#ffe3a1 100%)",
    hint: "Cevap gözünün önünde. Ve bazen bir insanı da sürükleyebilirsin 😉",
    win: "Hiç İngilizce bilmeden işi çözdün: turisti tabelaya götürdün!",
    items: [
      {id:"turist", em:"👱‍♀️", lb:"Turist", x:30, y:32, drag:true, target:true, look:"\"Excuse me! Where is the beach?\" Haritası da yok."},
      {id:"tabela", em:"🪧", lb:"Tabela", x:84, y:26, target:true, look:"Tabelada ok ve \"PLAJ / BEACH 200 m\" yazıyor."},
      {id:"sozluk", em:"📕", lb:"Sözlük", x:14, y:74, drag:true, look:"Cep sözlüğü... biraz ıslak."},
      {id:"telefon", em:"📱", lb:"Telefon", x:40, y:78, drag:true, look:"Ekran kararmış. Şarj %0 🪫"},
      {id:"krem", em:"🧴", lb:"Güneş kremi", x:66, y:76, drag:true, look:"Yüksek korumalı güneş kremi."},
      {id:"dondurma", em:"🍦", lb:"Dondurma", x:88, y:66, drag:true, look:"Erimek üzere olan bir dondurma."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="turist>tabela") return {type:"win", msg:"Turist tabelayı gördü: \"Ooo, beach! Teşekkürler!\" 🏖️"};
      if(k==="sozluk>turist") return {msg:"Sözlüğü açtın... sayfalar ıslaktan yapışmış! 📕💦"};
      if(k==="telefon>turist") return {msg:"Telefonla çeviri yapacaktın ama şarj bitmiş 🪫"};
      if(k==="krem>turist") return {msg:"Turist teşekkür edip kremi sürdü... ama hâlâ plajı soruyor 😄"};
      if(k==="dondurma>turist") return {msg:"Turist dondurmayı sevdi! \"Thank you!\" Ama yine \"Beach?\" diyor."};
      if(t==="tabela") return {msg:"Tabelaya bir şey göstermenin anlamı yok, okuyacak kişi lazım 😉"};
      return null;
    }
  },
  {
    il: "Çorum",
    title: "Leblebi kavanozu açılmıyor! 🫙",
    story: "Misafire meşhur Çorum leblebisi ikram edeceksin, ama kavanozun kapağı inatla açılmıyor!",
    bg: "linear-gradient(180deg,#fff1c9 0%,#f6d58a 100%)",
    hint: "Kuvvet değil akıl! Kapağa hava girmesi ya da kapağın biraz genleşmesi lazım...",
    win: "Kuvvet değil akıl! Kapağı açtın, misafir Çorum leblebisinin tadına baktı.",
    items: [
      {id:"misafir", em:"🧓", lb:"Misafir", x:76, y:28, target:true, look:"\"Hiç zahmet etme evladım\" diyor, ama gözü leblebide 😄"},
      {id:"musluk", em:"🚰", lb:"Sıcak su", x:18, y:26, target:true, look:"Musluktan sıcak su akıyor."},
      {id:"kavanoz", em:"🫙", lb:"Leblebi kavanozu", x:46, y:44, drag:true, target:true, show:s=>!s.acik, look:"Kapak sımsıkı. Çevirmeye çalıştın, kımıldamıyor!"},
      {id:"leblebi", em:"🥜", lb:"Çorum leblebisi", x:46, y:44, drag:true, show:s=>s.acik, look:"Çıtır çıtır, mis gibi leblebi!"},
      {id:"bicak", em:"🔪", lb:"Bıçak", x:14, y:76, drag:true, look:"Keskin mutfak bıçağı."},
      {id:"eldiven", em:"🧤", lb:"Eldiven", x:40, y:80, drag:true, look:"Kalın bir iş eldiveni."},
      {id:"kasik", em:"🥄", lb:"Kaşık", x:68, y:76, drag:true, look:"Metal bir tatlı kaşığı."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kasik>kavanoz"){ s.acik=true; return {type:"progress", msg:"Kaşıkla kapağın kenarından kanırttın... \"Pıt!\" Hava girdi, kapak açıldı! 🎉", flash:"leblebi"}; }
      if(k==="kavanoz>musluk"){ s.acik=true; return {type:"progress", msg:"Kapağı sıcak suya tuttun, metal genleşti... Açıldı! 🎉", flash:"leblebi"}; }
      if(k==="bicak>kavanoz") return {msg:"Bıçakla mı? Elini keseceksin! 😱 Daha güvenli bir şey bul."};
      if(k==="eldiven>kavanoz") return {msg:"Eldivenle sımsıkı tuttun, çevirdin... ama kapak yine dönmedi 😤"};
      if(k==="kavanoz>misafir") return {msg:"Misafir de denedi: \"Yok evladım, bu açılmaz!\" 😅"};
      if(k==="leblebi>misafir") return {type:"win", msg:"Misafir: \"Hah, Çorum leblebisi bu ya!\" 😋"};
      return null;
    }
  },
  // ---------- YENİ BÖLÜMLER (7–16) ----------
  {
    title: "Kumanda kayboldu! 📺",
    story: "Maç 1 dakika sonra başlıyor, televizyon başka kanalda ve kumanda ortada yok!",
    bg: "linear-gradient(180deg,#ffd9d0 0%,#ffb6a3 100%)",
    hint: "Kumanda hep en sıcak, en yumuşak yerde kaybolur... Ama oradaki birini kaldırman lazım 🐾",
    win: "Kediyi mamayla kaldırdın, kumanda altından çıktı. Maçın ilk dakikasını kaçırmadın!",
    items: [
      {id:"tv", em:"📺", lb:s=> s.done ? "Televizyon ⚽" : "Televizyon (dizi açık)", x:50, y:20, target:true, look:"Kanalda yemek programı var. Maç kanalı lazım!"},
      {id:"koltuk", em:"🛋️", lb:"Koltuk", x:22, y:48, target:true, look:"Minderlerin arasına baktın: iki bozuk para, bir de cips kırıntısı."},
      {id:"kedi", em:"🐈", lb:s=> s.kalkti ? "Kedi (mamada)" : "Kedi (yerinden kalkmıyor)", x:76, y:48, target:true, look:s=> s.kalkti ? "Mamasını yiyor, mutlu." : "Mışıl mışıl uyuyor. Altında bir şey var gibi... ama kalkmıyor!"},
      {id:"kumanda", em:"🎮", lb:"Kumanda", x:68, y:70, drag:true, show:s=>s.kalkti, look:"İşte kumanda! Kedinin altında sıcacık kalmış."},
      {id:"mama", em:"🥫", lb:"Kedi maması", x:16, y:80, drag:true, show:s=>!s.kalkti, look:"Ton balıklı kedi maması. Kokusu her yeri sardı."},
      {id:"yastik", em:"🧸", lb:"Oyuncak", x:42, y:84, drag:true, look:"Kedinin peluş oyuncağı."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="mama>kedi"){ s.kalkti=true; return {type:"progress", msg:"Mama kutusunu açtın... Kedi bir sıçrayışta kalktı! Altında ne var? 👀", flash:"kumanda"}; }
      if(k==="kumanda>tv"){ s.done=true; return {type:"win", msg:"Kanal değişti: GOOOL! Tam zamanında ⚽"}; }
      if(k==="yastik>kedi") return {msg:"Kedi oyuncağa bir pati attı, sonra yine uyudu 😴"};
      if(k==="mama>tv") return {msg:"Televizyon mama yemez 😂"};
      if(k==="yastik>koltuk") return {msg:"Oyuncağı koltuğa koydun. Kumanda hâlâ yok."};
      if(k==="mama>koltuk") return {msg:"Koltuğa mama döktün, anne görmesin 😬"};
      if(t==="tv") return {msg:"Televizyonun tuşları bozuk, kumanda lazım!"};
      return null;
    }
  },
  {
    title: "Takı töreninde iğne yok! 💍",
    story: "Takı sırası sende! Çeyrek altını gelinin kurdelesine takacaksın ama elinde iğne yok.",
    bg: "linear-gradient(180deg,#ffe0ef 0%,#ffc2dd 100%)",
    hint: "Düğünlerde çengelli iğne kimde bulunur? Biraz gönlünü al, sonra iste 😉",
    win: "Teyzeden iğneyi aldın, altını iğneledin, kurdeleye taktın. Salon alkışladı!",
    items: [
      {id:"gelin", em:"👰", lb:"Gelin", x:34, y:28, target:true, look:"Gelinin kurdelesinde altınlar sıralanmış."},
      {id:"damat", em:"🤵", lb:"Damat", x:58, y:28, target:true, look:"Damat heyecandan terlemiş."},
      {id:"teyze", em:"👵", lb:s=> s.igne ? "Teyze (mutlu)" : "Teyze (yakası iğne dolu)", x:84, y:34, target:true, look:"Yakasında beş tane çengelli iğne var! Ama biraz küskün, kimse ona ikram etmemiş."},
      {id:"altin", em:"🪙", lb:s=> s.igneli ? "İğneli altın" : "Çeyrek altın", x:22, y:74, drag:true, target:true, look:"Pırıl pırıl bir çeyrek altın."},
      {id:"lokum", em:"🍬", lb:"Lokum", x:50, y:80, drag:true, show:s=>!s.igne, look:"Bir tabak gül lokumu."},
      {id:"igne", em:"🧷", lb:"Çengelli iğne", x:50, y:80, drag:true, show:s=>s.igne && !s.igneli, look:"Sağlam bir çengelli iğne."},
      {id:"zarf", em:"✉️", lb:"Zarf", x:80, y:76, drag:true, look:"İçinde para olan bir zarf."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="lokum>teyze"){ s.igne=true; return {type:"progress", msg:"Teyze lokumu yedi, yüzü güldü: \"Al evladım, iğne bende bol!\" 🧷", flash:"igne"}; }
      if(k==="igne>altin"){ s.igneli=true; return {type:"progress", msg:"Altını iğneye geçirdin. Şimdi takabilirsin! ✨", flash:"altin"}; }
      if(k==="altin>gelin"){ if(s.igneli) return {type:"win", msg:"Altını kurdeleye iğneledin. \"Maşallah!\" sesleri yükseldi 💍👏"}; return {msg:"Altını kurdeleye koydun... şıngır! Yere düştü 😱 İğne lazım."}; }
      if(k==="altin>teyze") return {msg:"Teyze: \"Bana değil evladım, geline tak!\" 😄"};
      if(k==="zarf>gelin") return {msg:"Gelin zarfı aldı ama herkes altını bekliyor, sıradakiler sabırsız 😅"};
      if(k==="altin>damat") return {msg:"Damadın kurdelesi dolu, gelininki boş! 😄"};
      if(k==="lokum>gelin") return {msg:"Gelin şimdi lokum yiyemez, makyajı bozulur 💄"};
      if(k==="igne>gelin") return {msg:"Boş iğneyi mi takacaksın? 😂 Önce altını geçir!"};
      return null;
    }
  },
  {
    title: "Bayramda şeker bitti! 🍬",
    story: "Kapı çaldı, mahallenin çocukları bayram şekeri istiyor. Ama şeker kutusu bomboş!",
    bg: "linear-gradient(180deg,#d6f5d6 0%,#a7e3a7 100%)",
    hint: "Anneanne lokumu hep çocukların yetişemeyeceği yere saklar. Sen de yetişemiyorsan... üstüne bir şey koy.",
    win: "Sandalyeye çıkıp saklanan lokumu buldun. Çocuklar \"İyi bayramlar!\" diye sevinçle gitti!",
    items: [
      {id:"cocuk", em:"🧒", lb:"Çocuklar", x:82, y:30, target:true, look:"\"Şeker var mıııı?\" Gözleri parlıyor."},
      {id:"dolap", em:"🗄️", lb:s=> s.cikti ? "Dolap (üst rafta lokum!)" : "Yüksek dolap", x:24, y:26, target:true, look:"En üst raf. Ne olduğu görünmüyor, elin yetişmiyor."},
      {id:"kutu", em:"📦", lb:"Şeker kutusu", x:52, y:46, drag:true, look:"Bomboş! Sadece şeker kâğıtları kalmış."},
      {id:"sandalye", em:"🪑", lb:"Sandalye", x:16, y:76, drag:true, show:s=>!s.cikti, look:"Sağlam bir mutfak sandalyesi."},
      {id:"lokum", em:"🍬", lb:"Lokum kutusu", x:24, y:52, drag:true, show:s=>s.cikti, look:"Anneannenin sakladığı fıstıklı lokum!"},
      {id:"kolonya", em:"🧴", lb:"Kolonya", x:48, y:80, drag:true, look:"Limon kolonyası."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sandalye>dolap"){ s.cikti=true; return {type:"progress", msg:"Sandalyeye çıktın... Üst rafta saklanmış lokum kutusu! 🍬", flash:"lokum"}; }
      if(k==="lokum>cocuk") return {type:"win", msg:"Çocuklar lokumu kaptı: \"İyi bayramlar abla/abi!\" 🎉"};
      if(k==="kutu>cocuk") return {msg:"Boş kutuyu açtılar... yüzleri düştü 😢"};
      if(k==="kolonya>cocuk") return {msg:"Kolonyayı ellerine döktün, mis koktular... ama \"Şeker?\" diyorlar 😄"};
      if(k==="kutu>dolap") return {msg:"Kutuyu dolaba koydun, yine boş 😅"};
      if(t==="dolap") return {msg:"Elin üst rafa yetişmiyor. Bir şeyin üstüne çıkman lazım!"};
      return null;
    }
  },
  {
    title: "Sınavda kalem kırıldı! ✏️",
    story: "Sınav başladı, kalemin ucu kırıldı ve kalemtıraşın yok. Konuşmak da yasak!",
    bg: "linear-gradient(180deg,#e0ecff 0%,#b9d3ff 100%)",
    hint: "Yan sıradaki arkadaşın kalemtıraşı var ama uyuyor. Konuşmadan uyandırmanın yolu?",
    win: "Arkadaşını sessizce uyandırdın, kalemtıraşı ödünç aldın. Sınava yetiştin!",
    items: [
      {id:"ogretmen", em:"👩‍🏫", lb:"Öğretmen", x:50, y:18, target:true, look:"\"Sınavda konuşmak YOK!\" Kartal gibi bakıyor."},
      {id:"arkadas", em:s=> s.uyandi ? "🙂" : "😪", lb:s=> s.uyandi ? "Arkadaş (uyanık)" : "Arkadaş (uyukluyor)", x:80, y:48, target:true, look:s=> s.uyandi ? "Kalemtıraşını uzattı." : "Sırada uyukluyor. Kalem kutusunda kalemtıraş var!"},
      {id:"kalem", em:"✏️", lb:s=> s.done ? "Kalem (sivri)" : "Kalem (ucu kırık)", x:24, y:50, target:true, look:"Ucu kırık. Yazmıyor."},
      {id:"cetvel", em:"📏", lb:"Cetvel", x:16, y:80, drag:true, look:"30 santimlik plastik cetvel."},
      {id:"silgi", em:"🧽", lb:"Silgi", x:42, y:82, drag:true, look:"Yumuşak bir silgi."},
      {id:"tiras", em:"🔺", lb:"Kalemtıraş", x:66, y:76, drag:true, show:s=>s.uyandi, look:"Arkadaşının kalemtıraşı."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="cetvel>arkadas"){ s.uyandi=true; return {type:"progress", msg:"Cetvelle hafifçe dürttün, arkadaşın uyandı ve kalemtıraşı sessizce uzattı 🤫", flash:"tiras"}; }
      if(k==="tiras>kalem"){ s.done=true; return {type:"win", msg:"Kalemi açtın, sivri sivri! Sınava devam ✏️"}; }
      if(k==="silgi>arkadas") return {msg:"Silgiyi attın, kafasına yumuşacık değdi... uyanmadı bile 😴"};
      if(t==="ogretmen") return {msg:"Öğretmen: \"Yerine otur! Sınavda kalkmak yok!\" 😠"};
      if(k==="silgi>kalem") return {msg:"Silgi kalemin ucunu düzeltmez 😅"};
      if(k==="cetvel>kalem") return {msg:"Cetvelle kalemi mi açacaksın? 😂"};
      return null;
    }
  },
  {
    il: "Trabzon",
    title: "Karadeniz yağmuru geliyor! ☔",
    story: "Çamaşırlar ipte, gök gürledi. Karadeniz'de yağmur bir dakikaya başlar!",
    bg: "linear-gradient(180deg,#c9d6df 0%,#9fb4c4 60%,#7fbf7f 100%)",
    hint: "Sepete bir bak, içi dolu mu? Önce boşaltacak bir yer bul.",
    win: "Sepeti boşalttın, çamaşırları topladın. Yağmur başladığında hepsi içerideydi!",
    items: [
      {id:"ip", em:"👕", lb:"Çamaşır ipi", x:50, y:24, target:true, look:"İpte gömlekler, havlular, çoraplar..."},
      {id:"masa", em:"cz-masa", lb:s=> s.bos ? "Masa (fındıklar üstünde 🌰)" : "Bahçe masası", x:20, y:52, target:true, look:s=> s.bos ? "Fındıklar masada, kuru ve güvende." : "Boş bir tahta masa."},
      {id:"bulut", em:"⛈️", lb:"Kara bulut", x:84, y:14, target:true, look:"Gürül gürül! Birazdan bardaktan boşanırcasına yağacak."},
      {id:"sepet", em:"🧺", lb:s=> s.bos ? "Sepet (boş)" : "Sepet (fındık dolu)", x:74, y:60, drag:true, look:s=> s.bos ? "Bomboş sepet, hazır." : "Ağzına kadar fındık dolu!"},
      {id:"semsiye", em:"🌂", lb:"Şemsiye", x:20, y:82, drag:true, look:"Telleri kırık bir şemsiye."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sepet>masa"){ if(s.bos) return {type:"info", msg:"Sepet zaten boş, şimdi çamaşırlara!"}; s.bos=true; return {type:"progress", msg:"Fındıkları masaya boşalttın. Sepet hazır! 🧺", flash:"sepet"}; }
      if(k==="sepet>ip"){ if(s.bos) return {type:"win", msg:"Çamaşırları sepete doldurdun, içeri koştun. Tam o an şakır şakır yağmur! ☔"}; return {msg:"Sepet fındık dolu! Çamaşırları nereye koyacaksın? 🌰"}; }
      if(k==="semsiye>ip") return {msg:"Şemsiyeyi açtın... rüzgâr ters çevirdi! 🌂💨"};
      if(k==="semsiye>bulut") return {msg:"Buluta şemsiye mi açıyorsun? 😂"};
      if(k==="sepet>bulut") return {msg:"Bulutu sepete koyamazsın 😄"};
      return null;
    }
  },
  {
    il: "Kayseri",
    title: "Pazarda 100 TL eksik! 🧺",
    story: "Mantı malzemesi alacaksın. Satıcı 600 TL diyor, cebinde 500 TL var.",
    bg: "linear-gradient(180deg,#fff0d6 0%,#ffd9a0 100%)",
    hint: "Pazarlığı sen bilmiyorsan, Kayseri'de bilen birini bulursun 😉 Bazı insanlar da sürüklenebilir.",
    win: "Kayserili dayı pazarlığı yaptı, 500 TL'ye anlaştınız. Akşam mantı var!",
    items: [
      {id:"satici", em:"🧑‍🌾", lb:s=> s.indirim ? "Satıcı (500 TL dedi)" : "Satıcı (600 TL)", x:30, y:30, target:true, look:s=> s.indirim ? "\"Tamam abi, 500 olsun, hayırlı olsun!\"" : "\"Fiyat 600, son söz! Bir kuruş inmem!\""},
      {id:"dayi", em:"👴", lb:"Kayserili dayı", x:80, y:30, drag:true, target:true, look:"Pazarda herkes onu tanıyor. \"Ben bu işleri bilirim evlat\" diyor."},
      {id:"para", em:"💵", lb:"500 TL", x:22, y:78, drag:true, look:"Beş tane 100'lük. 100 TL eksik!"},
      {id:"kumbara", em:"🐷", lb:"Kumbara", x:50, y:80, drag:true, look:"Kardeşinin kumbarası... almak olmaz!"},
      {id:"telefon", em:"📱", lb:"Telefon", x:80, y:76, drag:true, look:"Bankada para yok, kart da evde kalmış."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="dayi>satici"){ s.indirim=true; return {type:"progress", msg:"Dayı satıcıyla 3 dakika pazarlık etti: \"Hadi 500, bereketli olsun!\" 🤝", flash:"satici"}; }
      if(k==="para>satici"){ if(s.indirim) return {type:"win", msg:"500 TL'yi verdin, malzemeleri aldın. Mantı akşama hazır! 🥟"}; return {msg:"Satıcı: \"Abi 100 eksik! 600 dedim!\" 😤"}; }
      if(k==="kumbara>satici") return {msg:"Kardeşinin kumbarasını mı veriyorsun?! Ayıp! 😱"};
      if(k==="telefon>satici") return {msg:"Satıcı: \"Kart geçmez abi, nakit!\""};
      if(k==="para>dayi") return {msg:"Dayı: \"Paranı cebine koy evlat, para değil akıl lazım!\" 😄"};
      return null;
    }
  },
  {
    title: "Kedi ağaçta kaldı! 🐱",
    story: "Sokak kedisi ağaca çıkmış, inemiyor. Miyavlıyor ama kimse yetişemiyor!",
    bg: "linear-gradient(180deg,#d8f3ff 0%,#a9e2ff 55%,#9bd68a 100%)",
    hint: "Kediye sen gitme, kedi sana gelsin. Burnu çok iyi koku alır...",
    win: "Mamanın kokusunu alan kedi kendi kendine indi. Kimse merdivenden düşmedi!",
    items: [
      {id:"agac", em:"🌳", lb:s=> s.done ? "Ağaç (boş)" : "Ağaç (tepede kedi)", x:50, y:28, target:true, look:"Tepede minik bir kedi: \"Miyaaav!\""},
      {id:"merdiven", em:"🪜", lb:"Kısa merdiven", x:14, y:50, drag:true, look:"Kısa bir merdiven. Yarı yola bile çıkmaz."},
      {id:"sandalye", em:"🪑", lb:"Sandalye", x:86, y:52, drag:true, look:"Plastik bir sandalye."},
      {id:"mama", em:"🐟", lb:"Balıklı mama", x:22, y:82, drag:true, look:"Ton balıklı kedi maması. Kokusu çok güçlü."},
      {id:"top", em:"🧶", lb:"Yün yumağı", x:56, y:82, drag:true, look:"Kırmızı bir yün yumağı."},
      {id:"kopek", em:"🐕", lb:"Mahalle köpeği", x:84, y:80, drag:true, look:"Kuyruğunu sallıyor, kediye bakıyor."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="mama>agac"){ s.done=true; return {type:"win", msg:"Mamayı ağacın dibine koydun. Kedi kokuyu aldı ve tıpış tıpış indi! 🐟🐱"}; }
      if(k==="merdiven>agac") return {msg:"Merdiveni dayadın, yarı yola bile ulaşmıyor 😅"};
      if(k==="sandalye>agac") return {msg:"Sandalyeye çıktın... daha da uzak görünüyor 😂"};
      if(k==="top>agac") return {msg:"Yumağı yukarı attın, dalda takıldı. Kedi bakıyor ama inmiyor 🧶"};
      if(k==="kopek>agac") return {msg:"Köpek havladı, kedi daha da yukarı tırmandı! 🙀"};
      return null;
    }
  },
  {
    title: "İnternet yok, ödev yarın! 📶",
    story: "Ödevi gece 12'ye kadar göndermen lazım. Modemin ışıkları sönük!",
    bg: "linear-gradient(180deg,#e9e4ff 0%,#cfc4ff 100%)",
    hint: "Modem çalışmıyorsa fişi takılı mı? Takılı değilse... priz neden dolu?",
    win: "Süpürgeyi kaldırıp modemi prize taktın. Işıklar yandı, ödev gitti!",
    items: [
      {id:"modem", em:"cz-modem", lb:s=> s.done ? "Modem (ışıklar yandı)" : "Modem (ışıklar sönük)", x:24, y:28, target:true, look:"Tek bir ışığı bile yanmıyor. Fişi sarkıyor."},
      {id:"priz", em:"cz-priz", lb:s=> s.bosPriz ? "Priz (boş)" : "Priz (süpürge takılı)", x:76, y:24, target:true, look:s=> s.bosPriz ? "Priz boş." : "Tek priz var ve süpürgenin fişi takılı!"},
      {id:"supurge", em:"cz-esupurge", lb:"Elektrik süpürgesi", x:76, y:58, drag:true, show:s=>!s.bosPriz, look:"Annen temizlik yapmış, fişi prizde kalmış."},
      {id:"dolap", em:"🚪", lb:"Dolap", x:46, y:58, target:true, look:"Temizlik dolabı. Süpürgenin yeri burası."},
      {id:"fis", em:"🔌", lb:"Modem fişi", x:20, y:78, drag:true, look:"Modemin adaptörü."},
      {id:"telefon", em:"📱", lb:"Telefon", x:52, y:84, drag:true, look:"Mobil veri bitmiş: \"Paketiniz sona erdi\" 😩"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="supurge>dolap"){ s.bosPriz=true; return {type:"progress", msg:"Süpürgeyi fişinden çekip dolaba kaldırdın. Priz boşaldı! 🔌", flash:"priz"}; }
      if(k==="fis>priz"){ if(s.bosPriz){ s.done=true; return {type:"win", msg:"Modem açıldı, ışıklar yeşil yandı! Ödev gönderildi ✅"}; } return {msg:"Priz dolu! Süpürgenin fişi takılı 🧹"}; }
      if(k==="telefon>modem") return {msg:"Telefonu modeme yaklaştırdın... bir şey değişmedi 😅"};
      if(k==="fis>modem") return {msg:"Fiş zaten modeme bağlı. Diğer ucu prize gitmeli!"};
      if(k==="supurge>priz") return {msg:"Süpürge zaten takılı. Onu kaldırman lazım."};
      if(k==="supurge>modem") return {msg:"Modemi süpürge ile çalıştıramazsın 😂"};
      return null;
    }
  },
  {
    il: "Gaziantep",
    title: "Baklava tepsisi sıcak! 🥮",
    story: "Misafirler sofrada, baklava fırından yeni çıktı. Tepsiyi masaya taşıman lazım!",
    bg: "linear-gradient(180deg,#fff3d1 0%,#ffd98a 100%)",
    hint: "Fırından çıkan tepsiye çıplak elle dokunulmaz. Mutfakta elleri koruyan bir şey var.",
    win: "Fırın eldiveniyle tepsiyi taşıdın. Misafirler: \"Antep'in baklavası başka!\"",
    items: [
      {id:"tepsi", em:"🥮", lb:s=> s.tutuldu ? "Baklava tepsisi (tutuldu)" : "Baklava tepsisi (çok sıcak!)", x:26, y:34, drag:true, target:true, look:"Fırından yeni çıktı, cızır cızır! Dokunursan yanarsın."},
      {id:"masa", em:"cz-masaY", lb:"Sofra", x:76, y:34, target:true, look:"Misafirler çatal bıçak bekliyor."},
      {id:"eldiven", em:"🧤", lb:"Fırın eldiveni", x:18, y:80, drag:true, show:s=>!s.tutuldu, look:"Kalın fırın eldiveni."},
      {id:"pecete", em:"🧻", lb:"Peçete", x:46, y:82, drag:true, look:"İnce kâğıt peçete."},
      {id:"buz", em:"🧊", lb:"Buz", x:74, y:80, drag:true, look:"Dondurucudan buz."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="eldiven>tepsi"){ s.tutuldu=true; return {type:"progress", msg:"Eldivenleri taktın, tepsiyi güvenle tuttun 🧤", flash:"tepsi"}; }
      if(k==="tepsi>masa"){ if(s.tutuldu) return {type:"win", msg:"Tepsi sofrada! Şerbet parlıyor, misafirler bayıldı 😋"}; return {msg:"Ahh! Elin yandı 🔥 Çıplak elle tutulmaz!"}; }
      if(k==="pecete>tepsi") return {msg:"Peçete ince, sıcaklık geçiyor! Yandın 🔥"};
      if(k==="buz>tepsi") return {msg:"Buzu baklavaya koydun... şerbet suya döndü! 😱"};
      return null;
    }
  },
  {
    il: "Erzurum",
    title: "Arabanın camı buz tuttu! ❄️",
    story: "Sabah -20 derece. İşe gideceksin ama ön cam buz kaplı, hiçbir şey görünmüyor!",
    bg: "linear-gradient(180deg,#eaf6ff 0%,#c4e4ff 100%)",
    hint: "Sıcak su döksen cam çatlayabilir! Cüzdanında kazıyıcı gibi sert ve düz bir şey var...",
    win: "Eski bir kartla buzu kazıdın, cam tertemiz oldu. Hem camı kırmadın hem işe yetiştin!",
    items: [
      {id:"cam", em:"🚗", lb:s=> s.done ? "Ön cam (temiz)" : "Ön cam (buz kaplı)", x:50, y:30, target:true, look:"Kalın bir buz tabakası. Hiçbir şey görünmüyor."},
      {id:"su", em:"cz-kaynar", lb:"Kaynar su", x:16, y:62, drag:true, look:"Çaydanlıkta kaynar su."},
      {id:"cekic", em:"🔨", lb:"Çekiç", x:84, y:62, drag:true, look:"Ağır bir çekiç."},
      {id:"kart", em:"💳", lb:"Eski kart", x:30, y:84, drag:true, look:"Süresi dolmuş eski bir kart. Sert ve düz kenarlı."},
      {id:"fon", em:"cz-fon", lb:"Saç kurutma makinesi", x:70, y:84, drag:true, look:"Kablosu 1 metre. Priz evin içinde."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kart>cam"){ s.done=true; return {type:"win", msg:"Kartın kenarıyla buzu kazıdın... cam pırıl pırıl! ❄️➡️✨"}; }
      if(k==="su>cam") return {msg:"Dur! Buzlu cama kaynar su dökersen cam çatlayabilir! 😱"};
      if(k==="cekic>cam") return {msg:"Çekiçle mi?! Camı kıracaksın! 😱"};
      if(k==="fon>cam") return {msg:"Kablo yetişmedi, priz evin içinde kaldı 🔌"};
      return null;
    }
  },
  // ---------- 2. PAKET (17–26) ----------
  {
    title: "Kayınvalide geliyor! 🍽️",
    story: "Kayınvalide 5 dakikaya kapıda. Lavabo kirli bulaşık dolu, mutfak rezalet!",
    bg: "linear-gradient(180deg,#e6f7ff 0%,#bfe6f5 100%)",
    hint: "Kirli tabakları makineye koyacaksın ama makine zaten dolu... İçindekiler temiz mi acaba?",
    win: "Temizleri dolaba, kirlileri makineye. Kayınvalide: \"Maşallah, ne düzenli bir ev!\"",
    items: [
      {id:"makine", em:"cz-bulasik", lb:s=> s.bos ? "Bulaşık makinesi (boş)" : "Bulaşık makinesi (dolu)", x:24, y:28, target:true, look:s=> s.bos ? "Bomboş, hazır." : "Açtın: içi pırıl pırıl TEMİZ tabak dolu! Kimse boşaltmamış."},
      {id:"dolap", em:"🗄️", lb:"Tabak dolabı", x:76, y:26, target:true, look:"Tabak rafları bomboş."},
      {id:"temiz", em:"🍽️", lb:"Temiz tabaklar", x:24, y:56, drag:true, show:s=>!s.bos, look:"Makineden yeni çıkmış, kurumuş tabaklar."},
      {id:"kirli", em:"🥘", lb:"Kirli bulaşık", x:70, y:72, drag:true, look:"Lavabo tepeleme dolu. Yağlı tencereler, tabaklar..."},
      {id:"sunger", em:"🧽", lb:"Sünger", x:30, y:84, drag:true, look:"Bir sünger. Elde yıkamak 1 saat sürer!"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="temiz>dolap"){ s.bos=true; return {type:"progress", msg:"Temiz tabakları dolaba dizdin. Makine boşaldı! 👌", flash:"makine"}; }
      if(k==="kirli>makine"){ if(s.bos) return {type:"win", msg:"Kirlileri makineye dizdin, düğmeye bastın. Zil çaldı: kayınvalide geldi! 🔔"}; return {msg:"Makine dolu! İçindekiler ne, bir bak 👀"}; }
      if(k==="kirli>dolap") return {msg:"Kirli tabak dolaba mı?! Kayınvalide bunu görürse... 😱"};
      if(k==="sunger>kirli") return {msg:"Elde yıkamaya başladın... 5 dakikada bitmez bu! ⏰"};
      if(k==="temiz>makine") return {msg:"Temizler zaten makinede 😅"};
      return null;
    }
  },
  {
    title: "Şarj %1, yol bilinmiyor! 🔋",
    story: "Otobüsle ilk kez gittiğin bir yere gidiyorsun. Telefonun kapanmak üzere, nerede ineceğini bilmiyorsun!",
    bg: "linear-gradient(180deg,#fff3c4 0%,#ffe08a 100%)",
    hint: "Otobüslerde koltukların arkasına bak. Kabloyu oraya, sonra telefonu kabloya...",
    win: "Koltuğun arkasındaki USB'yi buldun, telefon şarj oldu, durağını kaçırmadın!",
    items: [
      {id:"telefon", em:"📱", lb:"Telefon (%1)", x:24, y:30, drag:true, look:"Ekran kırmızı: Şarj %1! 🪫"},
      {id:"usb", em:"cz-priz", lb:s=> s.takili ? "Koltuk USB'si (kablo takılı)" : "Koltuk arkası", x:72, y:30, target:true, look:s=> s.takili ? "Kablo takılı, ışığı yanıyor." : "Ön koltuğun arkasında küçük bir USB girişi var!"},
      {id:"powerbank", em:"🔋", lb:"Powerbank", x:18, y:74, drag:true, look:"Göstergesi: 0 ışık. Dün şarj etmeyi unutmuşsun."},
      {id:"kablo", em:"cz-kabloB", lb:"Şarj kablosu", x:48, y:80, drag:true, show:s=>!s.takili, look:"Çantandan çıkan kablo. Adaptörü yok ama."},
      {id:"sofor", em:"🧔", lb:"Şoför", x:82, y:72, target:true, look:"\"Abi ben otobüs sürüyorum, şarjcı değilim!\""}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kablo>usb"){ s.takili=true; return {type:"progress", msg:"Kabloyu koltuğun USB'sine taktın. Işık yandı! ⚡", flash:"usb"}; }
      if(k==="telefon>usb"){ if(s.takili) return {type:"win", msg:"Telefonu bağladın: şarj oluyor! Haritadan durağını da buldun 🗺️"}; return {msg:"Telefonu direkt mi sokacaksın? 😂 Kablo lazım!"}; }
      if(k==="powerbank>telefon") return {msg:"Powerbank'in de şarjı bitmiş 😩"};
      if(k==="kablo>telefon") return {msg:"Kabloyu telefona taktın, öbür ucu boşta sallanıyor 😅"};
      if(k==="telefon>sofor"||k==="kablo>sofor") return {msg:"Şoför: \"Abi otobüste priz yok, arkaya bak!\""};
      return null;
    }
  },
  {
    il: "İzmir",
    title: "Kordon'da şapka uçtu! 🎩",
    story: "Kordon'da imbat esti, dedenin şapkası uçtu, iskelenin ucunda denize düşmek üzere!",
    bg: "linear-gradient(180deg,#bfe9ff 0%,#7fd0f5 55%,#4aa8d8 100%)",
    hint: "Şapkaya sen yetişemezsin ama balıkçının elindeki şey uzanabilir...",
    win: "Balıkçının oltasıyla şapkayı kancaladın. Dede: \"Aferin evladım, 40 yıllık şapkam!\"",
    items: [
      {id:"sapka", em:"🎩", lb:"Şapka (iskelenin ucunda)", x:80, y:46, target:true, look:"Rüzgârla sallanıyor, her an denize düşebilir!"},
      {id:"dede", em:"👴", lb:"Dede", x:20, y:28, target:true, look:"\"Şapkam! Rahmetli ninen almıştı onu!\""},
      {id:"olta", em:"🎣", lb:"Balıkçının oltası", x:50, y:24, drag:true, look:"Balıkçı amca: \"Al evlat, kullan!\" Uzun bir olta."},
      {id:"kopek", em:"🐕", lb:"Köpek", x:22, y:76, drag:true, look:"Kuyruğunu sallayan bir sokak köpeği."},
      {id:"simit", em:"🥯", lb:"Gevrek", x:50, y:82, drag:true, look:"İzmir'de simide gevrek denir!"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="olta>sapka") return {type:"win", msg:"Oltayı uzattın, kanca şapkaya takıldı. Kurtuldu! 🎣🎩"};
      if(k==="kopek>sapka") return {msg:"Köpek havladı, şapka daha da uca kaydı! 😱"};
      if(k==="simit>sapka") return {msg:"Gevreği attın, martılar geldi, şapka sallandı! 🕊️"};
      if(k==="simit>dede") return {msg:"Dede gevreği yedi ama gözü hâlâ şapkada 😄"};
      if(k==="olta>dede") return {msg:"Dede: \"Balık tutmanın sırası mı evladım!\""};
      return null;
    }
  },
  {
    il: "Konya",
    title: "Etli ekmek yanıyor! 🔥",
    story: "Taş fırında etli ekmek pişti, kenarları kararmaya başladı. Fırın küreğinin sapı kırık!",
    bg: "linear-gradient(180deg,#ffe2c4 0%,#ffbf87 100%)",
    hint: "Kırık kürekle uzanamazsın. Bahçede uzun bir şey var, ikisini birleştir!",
    win: "Küreğe uzun sapı bağladın, etli ekmeği tam zamanında çıkardın. Bir metrelik Konya etli ekmeği masada!",
    items: [
      {id:"firin", em:"🔥", lb:"Taş fırın (çok derin)", x:30, y:30, target:true, look:"Etli ekmek en dipte! Kenarları kararmaya başladı."},
      {id:"kurek", em:s=> s.sapli ? "cz-firinK" : "cz-firinKK", lb:s=> s.sapli ? "Uzun saplı kürek" : "Kürek (sapı kırık)", x:22, y:72, drag:true, target:true, look:s=> s.sapli ? "Artık fırının dibine yetişir!" : "Sapı yarıdan kırılmış. Fırının dibine yetişmez."},
      {id:"sopa", em:"cz-sopa", lb:"Uzun sırık", x:76, y:30, drag:true, show:s=>!s.sopaK, look:"Bahçede duran uzun bir sırık."},
      {id:"eldiven", em:"🧤", lb:"Fırın eldiveni", x:52, y:80, drag:true, look:"Kalın eldiven. Ama fırın çok derin!"},
      {id:"ip", em:"🪢", lb:"Sağlam ip", x:80, y:76, drag:true, show:s=>!s.ipK, look:"Kalın bir ip."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sopa>kurek"||k==="ip>kurek"){ s[d+"K"]=true; if(s.sopaK && s.ipK){ s.sapli=true; return {type:"progress", msg:"Sırığı iple küreğe sımsıkı bağladın. Uzun saplı kürek hazır! 💪", flash:"kurek"}; } return {type:"progress", msg: d==="sopa" ? "Sırığı küreğin yanına koydun... ama tutturacak bir şey lazım!" : "İpi küreğe sardın, şimdi bağlamak için uzun bir şey lazım."}; }
      if(k==="kurek>firin"){ if(s.sapli) return {type:"win", msg:"Uzun kürekle dibe uzandın, etli ekmek dışarıda! 😋"}; return {msg:"Kırık kürek dibe yetişmiyor, elin yanacak! 🔥"}; }
      if(k==="eldiven>firin") return {msg:"Eldivenle elini soktun... kolun yetişmiyor, fırın çok derin! 😬"};
      if(k==="sopa>firin") return {msg:"Sırıkla dürttün, etli ekmek daha da içeri kaydı! 😱"};
      return null;
    }
  },
  {
    title: "Asansör arızalı, 8. kat! 🏢",
    story: "Elinde koca pazar poşetleri var, ev 8. katta ve asansörde \"ARIZALI\" yazıyor!",
    bg: "linear-gradient(180deg,#e8e8f0 0%,#c9c9da 100%)",
    hint: "Eski apartmanlarda annelerin balkondan sarkıttığı bir şey vardır... Önce anneni çağır!",
    win: "Annen balkondan sepeti sarkıttı, poşetleri koydun, yukarı çekti. Merdivene gerek kalmadı!",
    items: [
      {id:"anne", em:"👩", lb:s=> s.sepet ? "Annen (sepeti sarkıttı)" : "Annen (8. kat balkonu)", x:74, y:14, target:true, look:"Balkonda çiçek suluyor. Yanında ipli bir hasır sepet!"},
      {id:"asansor", em:"🛗", lb:"Asansör (ARIZALI)", x:22, y:32, target:true, look:"Kapıda kâğıt: \"ARIZALI. Usta yarın gelecek.\""},
      {id:"merdiven", em:"🪜", lb:"Merdiven", x:22, y:58, target:true, look:"8 kat... 160 basamak!"},
      {id:"sepet", em:"🧺", lb:"İpli sepet", x:74, y:58, target:true, show:s=>s.sepet, look:"Annenin sarkıttığı sepet, aşağıda bekliyor."},
      {id:"poset", em:"🛍️", lb:"Pazar poşetleri", x:46, y:80, drag:true, look:"Patates, soğan, karpuz... Taş gibi ağır!"},
      {id:"islik", em:"📣", lb:"Seslen", x:80, y:84, drag:true, show:s=>!s.sepet, look:"\"Anneeee!\" diye bağırabilirsin."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="islik>anne"){ s.sepet=true; return {type:"progress", msg:"\"Anneee!\" Annen anladı, sepeti iple aşağı sarkıttı 🧺", flash:"sepet"}; }
      if(k==="poset>sepet") return {type:"win", msg:"Poşetleri sepete koydun, annen yukarı çekti. Sen de elin boş çıktın 😎"};
      if(k==="poset>asansor") return {msg:"Düğmeye bastın... hiçbir şey olmadı. ARIZALI 😩"};
      if(k==="poset>merdiven") return {msg:"Çıkmaya başladın... 3. katta nefesin kesildi 😮‍💨"};
      if(k==="poset>anne") return {msg:"8. kata poşet mi atacaksın?! 😂"};
      if(k==="islik>asansor") return {msg:"Asansöre bağırmak işe yaramaz 😅"};
      return null;
    }
  },
  {
    title: "Sahura 10 dakika! 🥁",
    story: "Herkes uyuyakaldı! Sahura 10 dakika var, babanı kimse uyandıramıyor.",
    bg: "linear-gradient(180deg,#1f2a5a 0%,#3b4a8a 100%)",
    hint: "Ramazan'da sokakta herkesi uyandıran biri dolaşır. Onu doğru yere götür!",
    win: "Davulcu tam pencerenin altında çaldı: DÜM DÜM! Bütün ev uyandı, sahura yetiştiniz.",
    items: [
      {id:"baba", em:"😴", lb:"Baba (derin uykuda)", x:24, y:30, target:true, look:"Horluyor... Hiçbir şey duymuyor."},
      {id:"pencere", em:"🪟", lb:"Yatak odası penceresi", x:74, y:26, target:true, look:"Pencere sokağa bakıyor."},
      {id:"davulcu", em:"🥁", lb:"Davulcu", x:76, y:66, drag:true, look:"Sokakta dolaşıyor, \"Hadi kalk sahura!\" diye mani söylüyor."},
      {id:"telefon", em:"📱", lb:"Babanın telefonu", x:18, y:66, drag:true, look:"Alarm kurulu ama telefon SESSİZDE 🔕"},
      {id:"tencere", em:"🍲", lb:"Tencere ve kaşık", x:50, y:86, drag:true, look:"Tıngır mıngır ses çıkarır."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="davulcu>pencere") return {type:"win", msg:"DÜM DÜM DÜM! \"Hadi kalk sahura!\" Baba yataktan fırladı 😄"};
      if(k==="davulcu>baba") return {msg:"Davulcuyu yatak odasına mı sokacaksın?! 😂 Dışarıdan çalsın."};
      if(k==="telefon>baba") return {msg:"Alarm çaldı... ama telefon sessizde 🔕"};
      if(k==="tencere>baba") return {msg:"Tıngır mıngır! Baba döndü, yine uyudu 😴"};
      if(k==="tencere>pencere") return {msg:"Pencereden tencere çaldın, komşu kızdı 😅"};
      return null;
    }
  },
  {
    title: "Piknikte karınca istilası! 🐜",
    story: "Örtüyü serdin, köfteler hazır... ama karıncalar sıraya girmiş, sofraya doğru geliyor!",
    bg: "linear-gradient(180deg,#d9f5c6 0%,#a6dd85 100%)",
    hint: "Karıncalarla savaşma! Onlara daha cazip bir yer göster, uzağa...",
    win: "Şekeri uzaktaki ağacın dibine koydun, karıncalar oraya yöneldi. Piknik kurtuldu, kimse de ezilmedi!",
    items: [
      {id:"ortu", em:"🧺", lb:"Piknik örtüsü", x:30, y:32, target:true, look:"Köfte, ekmek, salata... Her şey hazır."},
      {id:"karinca", em:"🐜", lb:"Karınca sırası", x:62, y:46, target:true, look:"Yüzlerce karınca tek sıra halinde örtüye yürüyor!"},
      {id:"agac", em:"🌳", lb:"Uzaktaki ağaç", x:84, y:20, target:true, look:"Biraz uzakta, gölgeli bir ağaç."},
      {id:"seker", em:"🍬", lb:"Şeker", x:20, y:78, drag:true, look:"Çaya atmak için getirdiğin küp şekerler."},
      {id:"terlik", em:"🩴", lb:"Terlik", x:50, y:82, drag:true, look:"Bir tek terlik."},
      {id:"su", em:"💧", lb:"Su şişesi", x:80, y:78, drag:true, look:"Buz gibi su."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="seker>agac") return {type:"win", msg:"Şekerleri ağacın dibine koydun. Karıncalar yön değiştirdi! 🐜➡️🌳"};
      if(k==="seker>ortu") return {msg:"Örtüye şeker mi koydun?! Karıncalar daha da hızlandı 😱"};
      if(k==="seker>karinca") return {msg:"Şekeri karıncaların yanına koydun, hepsi oraya üşüştü... ama örtüye çok yakın!"};
      if(k==="terlik>karinca") return {msg:"Terlik mi?! Hem çok kalabalıklar, hem de günah 🙅"};
      if(k==="su>karinca") return {msg:"Suyu döktün, örtü ıslandı, karıncalar devam ediyor 😩"};
      return null;
    }
  },
  {
    il: "Bursa",
    title: "İskender'e tereyağı! 🧈",
    story: "Müşteri İskender bekliyor, usta \"tereyağını dök!\" diyor. Ama tereyağı buz gibi, taş kesilmiş!",
    bg: "linear-gradient(180deg,#ffe9d6 0%,#ffc9a0 100%)",
    hint: "Bursa'da İskender'in tereyağı cızırdayarak dökülür. Önce ısıtman lazım!",
    win: "Tereyağını ocakta erittin, cız cız İskender'in üstüne döktün. Müşteri: \"Bursa'da yenir bu!\"",
    items: [
      {id:"iskender", em:"🍖", lb:"İskender tabağı", x:70, y:30, target:true, look:"Döner, pide, domates sosu hazır. Eksik: tereyağı!"},
      {id:"ocak", em:"cz-ocakY", lb:"Ocak", x:22, y:30, target:true, look:"Ocak yanıyor."},
      {id:"tereyag", em:"🧈", lb:s=> s.eridi ? "Erimiş tereyağı (cızırdıyor)" : "Tereyağı (buz gibi)", x:24, y:74, drag:true, look:s=> s.eridi ? "Cız cız köpürüyor!" : "Dolaptan yeni çıkmış, taş gibi."},
      {id:"yogurt", em:"🥛", lb:"Yoğurt", x:52, y:82, drag:true, look:"Kremalı yoğurt."},
      {id:"kasik", em:"🥄", lb:"Kaşık", x:80, y:76, drag:true, look:"Büyük bir servis kaşığı."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tereyag>ocak"){ if(s.eridi) return {type:"info", msg:"Zaten eridi, şimdi dök!"}; s.eridi=true; return {type:"progress", msg:"Tereyağı ocakta eridi, cız cız köpürüyor! 🔥🧈", flash:"tereyag"}; }
      if(k==="tereyag>iskender"){ if(s.eridi) return {type:"win", msg:"CIZZZ! Tereyağı İskender'in üstünde. Müşteri bayıldı 😋"}; return {msg:"Buz gibi tereyağı topak topak kaldı 😅 Önce erit!"}; }
      if(k==="yogurt>iskender") return {msg:"Yoğurt zaten yanında var. Eksik olan tereyağı!"};
      if(k==="kasik>tereyag") return {msg:"Kaşıkla kazıdın... taş gibi, kaşık büküldü 😬"};
      if(k==="yogurt>ocak") return {msg:"Yoğurdu ocağa mı koyuyorsun?! Kesildi 😱"};
      return null;
    }
  },
  {
    title: "Su birikintisi tehlikesi! 🌧️",
    story: "Mülakata gidiyorsun, takım elbiselisin. Yol kenarında koca bir su birikintisi var ve araba hızla geliyor!",
    bg: "linear-gradient(180deg,#cfd8e3 0%,#9fb1c6 100%)",
    hint: "Yağmurdan korunmak için kullandığın şey, yandan gelen sudan da korur...",
    win: "Şemsiyeyi kalkan gibi yana tuttun, sular şemsiyeye çarptı. Takım elbise tertemiz, mülakat başarılı!",
    items: [
      {id:"araba", em:"🚙", lb:"Hızla gelen araba", x:20, y:30, target:true, look:"Hiç yavaşlamıyor! Birikintiye 3 saniye!"},
      {id:"birikinti", em:"💦", lb:"Su birikintisi", x:56, y:46, target:true, look:"Koca, çamurlu bir birikinti."},
      {id:"semsiye", em:"☂️", lb:"Şemsiye", x:20, y:78, drag:true, look:"Kocaman, sağlam bir şemsiye."},
      {id:"gazete", em:"📰", lb:"Gazete", x:50, y:82, drag:true, look:"Bugünün gazetesi."},
      {id:"canta", em:"💼", lb:"Evrak çantası", x:80, y:78, drag:true, look:"İçinde CV'n var. Islanmasın!"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="semsiye>birikinti") return {type:"win", msg:"Şemsiyeyi yana açtın: ŞLAP! Bütün su şemsiyeye geldi ☂️💦"};
      if(k==="semsiye>araba") return {msg:"Arabaya şemsiye mi sallıyorsun? Şoför görmedi bile 😅"};
      if(k==="gazete>birikinti") return {msg:"Gazete suya düştü, eriyip gitti 📰💦"};
      if(k==="canta>birikinti") return {msg:"Çantayı kalkan yaptın... CV sırılsıklam! 😱"};
      if(t==="araba") return {msg:"Arabayı durduramazsın, kendini koru!"};
      return null;
    }
  },
  {
    il: "Van",
    title: "Kedi kahvaltıya göz dikti! 🐈",
    story: "Meşhur Van kahvaltısı hazır, ama Van kedisi gözünü otlu peynire dikmiş, atlamak üzere!",
    bg: "linear-gradient(180deg,#e9f4ff 0%,#bcdcff 100%)",
    hint: "Van kedileri diğer kedilere benzemez: suyu çok sever! Onu oyalayacak şey...",
    win: "Leğene su doldurdun, Van kedisi suda oynamaya daldı. Kahvaltı kurtuldu, kedi de mutlu!",
    items: [
      {id:"kahvalti", em:"🧀", lb:"Otlu peynir", x:28, y:30, target:true, look:"Van'ın meşhur otlu peyniri, murtuğa, kavut..."},
      {id:"kedi", em:"🐈", lb:"Van kedisi", x:74, y:30, target:true, look:"Bir gözü mavi, bir gözü yeşil. Peynire kilitlenmiş!"},
      {id:"legen", em:s=> s.dolu ? "cz-legen" : "cz-legenB", lb:s=> s.dolu ? "Su dolu leğen" : "Boş leğen", x:20, y:76, drag:true, look:s=> s.dolu ? "Leğen su dolu!" : "Plastik bir leğen."},
      {id:"musluk", em:"🚰", lb:"Musluk", x:52, y:62, target:true, look:"Musluktan su akıyor."},
      {id:"yumak", em:"🧶", lb:"Yün yumağı", x:50, y:86, drag:true, look:"Kırmızı yün yumağı."},
      {id:"supurge", em:"🧹", lb:"Süpürge", x:84, y:78, drag:true, look:"Saplı süpürge."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="legen>musluk"){ if(s.dolu) return {type:"info", msg:"Leğen zaten dolu!"}; s.dolu=true; return {type:"progress", msg:"Leğene su doldurdun 💧 Şimdi bu kime lazım olabilir?", flash:"legen"}; }
      if(k==="legen>kedi"){ if(s.dolu) return {type:"win", msg:"Van kedisi suyu görünce peyniri unuttu, leğende şapır şupur oynuyor! 💦🐈"}; return {msg:"Boş leğeni kediye gösterdin... içine kıvrılıp yattı, ama gözü hâlâ peynirde 😄"}; }
      if(k==="yumak>kedi") return {msg:"Yumakla 2 saniye oynadı, gözü yine peynirde 🧀"};
      if(k==="supurge>kedi") return {msg:"Kediye süpürge sallamak yok! 🙀"};
      if(k==="legen>kahvalti") return {msg:"Kahvaltıyı leğenle mi kapatacaksın? 😂"};
      return null;
    }
  },
  // ---------- YENİ BÖLÜMLER (27–50) ----------
  {
    title: "Lamba yandı, ampul patladı! 💡",
    story: "Akşam oldu, salonun lambası 'pıt' diye söndü. Babaannen karanlıkta örgü öremiyor!",
    bg: "linear-gradient(180deg,#3d3566 0%,#6b5fa3 100%)",
    hint: "Yedek ampul kilitli bir yerde. Lambaya da sağlam bir şeyin üstüne çıkarak yetişirsin; her şey sağlam değil!",
    win: "Çekmeceyi açtın, tabureye çıktın, ampulü taktın. Salon pırıl pırıl, babaanne örgüsüne döndü!",
    items: [
      {id:"lamba", em:s=> s.done ? "cz-avize1" : "cz-avize0", lb:s=> s.done ? "Lamba (yandı!)" : "Tavandaki lamba", x:50, y:14, target:true, look:"Ampul kararmış, patlamış. Tavan da çok yüksek!"},
      {id:"cekmece", em:"🗄️", lb:s=> s.acik ? "Çekmece (açık)" : "Kilitli çekmece", x:16, y:42, target:true, look:s=> s.acik ? "İçinde yedek ampul vardı!" : "Kilitli. 'Yedek ampuller' yazıyor."},
      {id:"kurulu", em:"🪑", lb:"Kurulu tabure", x:50, y:44, target:true, show:s=>s.tabure, look:"Tabure tam lambanın altında, sapasağlam."},
      {id:"anahtar", em:"🔑", lb:"Küçük anahtar", x:84, y:42, drag:true, look:"Minicik bir anahtar. Bir çekmeceye benziyor."},
      {id:"ampul", em:"💡", lb:"Yedek ampul", x:16, y:66, drag:true, show:s=>s.acik && !s.done, look:"Yepyeni bir ampul."},
      {id:"tabure", em:"🪑", lb:"Tabure", x:40, y:84, drag:true, show:s=>!s.tabure, look:"Alçak ama sağlam bir tabure."},
      {id:"sandalye", em:"💺", lb:"Eski sandalye", x:64, y:68, drag:true, look:"Bir ayağı sallanıyor... gıcır gıcır."},
      {id:"mum", em:"🕯️", lb:"Mum", x:86, y:84, drag:true, look:"Kokulu bir mum."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="anahtar>cekmece"){ if(s.acik) return {type:"info", msg:"Çekmece zaten açık!"}; s.acik=true; return {type:"progress", msg:"Tık! Çekmece açıldı, içinden yedek ampul çıktı 💡", flash:"ampul"}; }
      if(k==="tabure>lamba"){ s.tabure=true; return {type:"progress", msg:"Tabureyi tam lambanın altına koydun. Sapasağlam! 🪑", flash:"kurulu"}; }
      if(k==="sandalye>lamba") return {msg:"Sandalyenin ayağı sallanıyor! Çıksan düşersin 😬"};
      if(k==="ampul>lamba" || k==="ampul>kurulu"){ if(s.tabure){ s.done=true; return {type:"win", msg:"Tabureye çıktın, ampulü çevirdin... Işık geldi! 💡"}; } return {msg:"Lamba tavanda, elin yetişmiyor! Bir şeye çıkman lazım."}; }
      if(k==="mum>lamba") return {msg:"Mum ışığı romantik ama babaanne örgüyü göremiyor 🕯️"};
      if(t==="cekmece") return {msg:"Çekmece kilitli, böyle açılmaz 🔒"};
      return null;
    }
  },
  {
    il: "Rize",
    title: "Çay kamyonu kalkıyor! 🍃",
    story: "Taze çay yaprakları fabrikaya gidecek. Kamyon 5 dakika sonra kalkıyor, sen daha toplamadın bile!",
    bg: "linear-gradient(180deg,#c7f0c2 0%,#5fbf6a 100%)",
    hint: "Rize'de çay elle değil çay makasıyla toplanır. Yapraklar yere düşmesin diye önce bir şey koyarsın. Kamyoncu da tartısız almaz!",
    win: "Sepeti koydun, makasla topladın, tarttırdın, kamyona yetiştirdin. Tam bir Rizeli!",
    items: [
      {id:"bahce", em:"🌿", lb:s=> s.sepet ? "Çay bahçesi (sepet hazır)" : "Çay bahçesi", x:28, y:24, target:true, look:"Yemyeşil filizler! Toplanmayı bekliyor."},
      {id:"kamyon", em:"🚚", lb:"Fabrika kamyonu", x:78, y:22, target:true, look:"Şoför saatine bakıyor: \"Çabuk ol!\""},
      {id:"tarti", em:"⚖️", lb:"Kantar", x:78, y:50, target:true, look:"Yaprak kantarı. Kaç kilo topladığını gösterir."},
      {id:"sepet", em:"🧺", lb:"Boş sepet", x:20, y:58, drag:true, show:s=>!s.sepet, look:"Sırtta taşınan çay sepeti."},
      {id:"dolu", em:"🧺", lb:s=> s.tartildi ? "Dolu sepet (tartıldı ✔)" : "Dolu sepet", x:20, y:58, drag:true, show:s=>s.dolu, look:"Ağzına kadar taze çay yaprağı!"},
      {id:"makas", em:"✂️", lb:"Çay makası", x:46, y:80, drag:true, look:"Üstünde torbası olan büyük çay makası."},
      {id:"orak", em:"cz-orak", lb:"Orak", x:16, y:84, drag:true, look:"Keskin, kıvrık bir orak."},
      {id:"semsiye", em:"☂️", lb:"Şemsiye", x:76, y:80, drag:true, look:"Rize'de şemsiyesiz gezilmez ☔"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sepet>bahce"){ s.sepet=true; return {type:"progress", msg:"Sepeti bahçeye koydun. Şimdi toplama zamanı! 🧺", flash:"bahce"}; }
      if(k==="makas>bahce"){ if(!s.sepet) return {msg:"Makasladın ama yapraklar yere saçıldı! Önce bir sepet koy 😩"}; if(s.dolu) return {type:"info", msg:"Sepet zaten dolu!"}; s.dolu=true; return {type:"progress", msg:"Şırp şırp! Sepet taze yaprakla doldu 🍃", flash:"dolu"}; }
      if(k==="orak>bahce") return {msg:"Orakla çay biçilmez! Dalları kırdın 😱"};
      if(k==="dolu>tarti"){ s.tartildi=true; return {type:"progress", msg:"Kantar: 18 kilo! Fişini aldın ✔", flash:"dolu"}; }
      if(k==="dolu>kamyon"){ if(s.tartildi) return {type:"win", msg:"Şoför: \"Aferin, tam vaktinde!\" 🚚🍃"}; return {msg:"Şoför: \"Tartılmamış yaprak almam! Önce kantara.\""}; }
      if(k==="semsiye>bahce") return {msg:"Çaylar ıslanmasın diye şemsiye mi? Yağmur sever onlar 😄"};
      return null;
    }
  },
  {
    title: "Pastaya yazı yazılacak! 🎂",
    story: "Annenin doğum günü pastası hazır. Üstüne krema ile \"İyi ki doğdun\" yazacaksın ama sıkma torbası yok!",
    bg: "linear-gradient(180deg,#ffe6f2 0%,#ffc2dc 100%)",
    hint: "Sıkma torbası yoksa yapılır! Bir poşete kremayı doldur, ucundan minicik kes. Dikkat: buzdolabındaki krema henüz çırpılmadı.",
    win: "Kremayı çırptın, poşete doldurdun, ucunu kestin, yazıyı yazdın. Annen gözyaşlarını tutamadı! 🥹",
    items: [
      {id:"pasta", em:"🎂", lb:s=> s.done ? "Pasta (yazılı!)" : "Pasta (yazısız)", x:50, y:22, target:true, look:"Bembeyaz, yazı için yer hazır."},
      {id:"mikser", em:"cz-mikser", lb:"Mikser", x:84, y:26, target:true, look:"Fişi takılı, çalışıyor."},
      {id:"krema", em:"🥛", lb:s=> s.cirpildi ? "Çırpılmış krema" : "Sıvı krema", x:16, y:30, drag:true, show:s=>!s.dolu, look:s=> s.cirpildi ? "Kaskatı, tam kıvamında!" : "Sıvı sıvı... böyle yazı olmaz."},
      {id:"poset", em:"cz-poset", lb:s=> (s.dolu ? "Krema dolu poşet" : "Boş buzdolabı poşeti") + (s.kesik ? " (ucu kesik)" : ""), x:30, y:62, drag:true, target:true, look:"Kilitli buzdolabı poşeti."},
      {id:"makas", em:"✂️", lb:"Makas", x:62, y:60, drag:true, look:"Mutfak makası."},
      {id:"ketcap", em:"cz-ketcap", lb:"Ketçap şişesi", x:86, y:62, drag:true, look:"Sıkmalı ketçap şişesi."},
      {id:"kalem", em:"🖊️", lb:"Tükenmez kalem", x:22, y:86, drag:true, look:"Mavi tükenmez."},
      {id:"macun", em:"🪥", lb:"Diş macunu", x:56, y:86, drag:true, look:"Naneli diş macunu."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="krema>mikser"){ if(s.cirpildi) return {type:"info", msg:"Fazla çırparsan tereyağı olur! Yeter 😄"}; s.cirpildi=true; return {type:"progress", msg:"Vıııızzz! Krema kaskatı oldu 🥛", flash:"krema"}; }
      if(k==="krema>poset"){ if(!s.cirpildi) return {msg:"Sıvı kremayı poşete döktün, her yer krema! 😩 Önce çırp."}; s.dolu=true; return {type:"progress", msg:"Kremayı poşete doldurdun 🛍️", flash:"poset"}; }
      if(k==="makas>poset"){ if(!s.dolu) return {msg:"Boş poşetin ucunu kesmenin anlamı yok... önce doldur, yoksa krema delikten akar!"}; s.kesik=true; return {type:"progress", msg:"Ucundan minicik kestin ✂️", flash:"poset"}; }
      if(k==="poset>pasta"){ if(!s.dolu) return {msg:"Poşet boş!"}; if(!s.kesik) return {msg:"Sıktın sıktın... krema çıkmıyor, poşet kapalı!"}; s.done=true; return {type:"win", msg:"Sıkıştırdın: \"İyi ki doğdun Anne ❤️\" 🎂"}; }
      if(k==="krema>pasta") return {msg:"Kremayı döktün... yazı değil göl oldu! 😅"};
      if(k==="ketcap>pasta") return {msg:"Ketçapla yazı?! Kıpkırmızı ve ekşi 🤢"};
      if(k==="kalem>pasta") return {msg:"Pastaya tükenmezle yazılmaz! 😱"};
      if(k==="macun>pasta") return {msg:"Diş macunu?! Naneli pasta kimse yemez 🤢"};
      return null;
    }
  },
  {
    il: "Eskişehir",
    title: "Tramvay kartı boş! 🚋",
    story: "Tramvaya bineceksin ama kartında 0 TL var. Dolum makinesi bozuk para almıyor!",
    bg: "linear-gradient(180deg,#d6ecff 0%,#9ccaf5 100%)",
    hint: "Kumbaradaki paralar bozuk. Makine kâğıt para istiyor; bozukları kâğıda çevirecek biri lazım...",
    win: "Kumbarayı açtın, bozukları büfede kâğıda çevirdin, kartı doldurdun. Tramvay seni bekledi!",
    items: [
      {id:"turnike", em:"🚋", lb:"Tramvay turnikesi", x:80, y:20, target:true, look:"Kartı okut, geç."},
      {id:"makine", em:"🏧", lb:"Dolum makinesi", x:50, y:22, target:true, look:"\"Sadece kâğıt para\" yazıyor."},
      {id:"bufe", em:"🏪", lb:"Büfe", x:18, y:24, target:true, look:"Büfeci: \"Bozuk paraya hep ihtiyacım var!\""},
      {id:"kumbara", em:"🐷", lb:"Kumbara", x:22, y:58, drag:true, target:true, show:s=>!s.bozuk, look:"Çok ağır! Altında vidalı bir kapak var."},
      {id:"bozuk", em:"🪙", lb:"Bozuk paralar", x:22, y:58, drag:true, show:s=>s.bozuk && !s.kagit, look:"Şıngır şıngır bir avuç bozuk para."},
      {id:"kagit", em:"💵", lb:"Kâğıt para", x:22, y:58, drag:true, show:s=>s.kagit && !s.yuklu, look:"Güzel bir kâğıt para."},
      {id:"tornavida", em:"🪛", lb:"Tornavida", x:50, y:66, drag:true, look:"Küçük bir tornavida."},
      {id:"kart", em:"💳", lb:s=> s.yuklu ? "Kart (dolu ✔)" : "Kart (0 TL)", x:78, y:58, drag:true, look:s=> s.yuklu ? "Bakiye yüklendi!" : "Bakiye: 0,00 TL"},
      {id:"kimlik", em:"🪪", lb:"Öğrenci kimliği", x:36, y:86, drag:true, look:"Fotoğrafın çok komik çıkmış 😅"},
      {id:"cekic", em:"🔨", lb:"Çekiç", x:70, y:86, drag:true, look:"Ağır bir çekiç."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tornavida>kumbara"){ s.bozuk=true; return {type:"progress", msg:"Vidaları söktün, kapak açıldı. Şıngır şıngır! 🪙", flash:"bozuk"}; }
      if(k==="cekic>kumbara") return {msg:"Kumbarayı kırmak mı?! O senin domuzcuğun! 🐷 Başka yolu var."};
      if(k==="kumbara>makine") return {msg:"Kumbarayı makineye mi sokacaksın? 😂"};
      if(k==="bozuk>makine") return {msg:"Makine bozukları geri tükürdü: \"SADECE KÂĞIT PARA\" 🙄"};
      if(k==="bozuk>bufe"){ s.kagit=true; return {type:"progress", msg:"Büfeci sevindi: \"Tam ihtiyacım vardı!\" Kâğıt para verdi 💵", flash:"kagit"}; }
      if(k==="kagit>makine"){ s.yuklu=true; return {type:"progress", msg:"Para yüklendi! Kartında artık bakiye var ✔", flash:"kart"}; }
      if(k==="kart>turnike"){ if(s.yuklu) return {type:"win", msg:"Bip! Turnike açıldı, tramvaya yetiştin 🚋"}; return {msg:"Biiip! \"Yetersiz bakiye\" 😩"}; }
      if(k==="kimlik>turnike") return {msg:"Turnike kimlik okumaz, kart ister!"};
      if(k==="kart>makine") return {msg:"Kart hazır, ama makineye para atman lazım."};
      return null;
    }
  },
  {
    il: "Hatay",
    title: "Künefenin şerbeti yok! 🍯",
    story: "Künefe fırından çıktı, peyniri uzuyor... ama şerbet unutulmuş! İki kavanoz var, etiketleri yok.",
    bg: "linear-gradient(180deg,#ffe2b0 0%,#ffb86b 100%)",
    hint: "Şerbet = su + şeker, sonra kaynatılır. Kavanozlar aynı görünüyor; dokunup yakından bak, biri tuz!",
    win: "Doğru kavanozu buldun, şerbeti kaynattın, künefeye döktün. Hatay usulü, tam kıvamında!",
    items: [
      {id:"kunefe", em:"🥮", lb:"Künefe", x:50, y:22, target:true, look:"Kıtır kıtır, peyniri uzuyor. Ama kupkuru!"},
      {id:"cesme", em:"🚰", lb:"Musluk", x:16, y:26, target:true, look:"Tertemiz su."},
      {id:"ocak", em:"cz-ocakY", lb:"Ocak", x:84, y:26, target:true, look:"Ocak yanıyor."},
      {id:"tencere", em:"🍲", lb:s=> s.serbet ? "Sıcak şerbet" : s.seker ? "Şekerli su" : s.su ? "Su dolu tencere" : "Boş tencere", x:50, y:56, drag:true, target:true, look:s=> s.serbet ? "Kıvamında, mis gibi şerbet!" : "Küçük bir tencere."},
      {id:"seker", em:"🫙", lb:"Kavanoz A", x:16, y:80, drag:true, look:"İçinde beyaz taneler... parmağını değdirdin: TATLI! 🍬"},
      {id:"tuz", em:"🫙", lb:"Kavanoz B", x:40, y:84, drag:true, look:"İçinde beyaz taneler... parmağını değdirdin: TUZLU! 🧂"},
      {id:"bal", em:"🍯", lb:"Bal", x:64, y:84, drag:true, look:"Kavanozun dibinde birkaç damla kalmış."},
      {id:"ketcap", em:"cz-ketcap", lb:"Ketçap", x:86, y:64, drag:true, look:"Neden mutfakta bu? 🤔"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tencere>cesme"){ if(s.su) return {type:"info", msg:"Tencere zaten dolu!"}; s.su=true; return {type:"progress", msg:"Tencereye su doldurdun 💧", flash:"tencere"}; }
      if(k==="seker>tencere"){ if(!s.su) return {msg:"Kuru tencereye şeker mi? Önce su lazım."}; s.seker=true; return {type:"progress", msg:"Şekeri ekledin, karıştırdın 🥄", flash:"tencere"}; }
      if(k==="tuz>tencere"){ return {msg:"Tadına baktın... TUZLU! 🤢 Döktün, baştan. Kavanozlara dikkat et!"}; }
      if(k==="tencere>ocak"){ if(!s.seker) return {msg:"Neyi kaynatıyorsun? Şerbet için su ve şeker lazım."}; s.serbet=true; return {type:"progress", msg:"Fokur fokur kaynadı, kıvam aldı! 🍯", flash:"tencere"}; }
      if(k==="tencere>kunefe"){ if(s.serbet) return {type:"win", msg:"Cızzz! Şerbet künefeye çekildi. Afiyet olsun! 🥮"}; return {msg:"Bu daha şerbet değil!"}; }
      if(k==="bal>kunefe") return {msg:"Birkaç damla bal... künefe yine kupkuru 😕"};
      if(k==="ketcap>kunefe") return {msg:"Künefeye KETÇAP mı?! Hataylılar duymasın 😱"};
      if(k==="tuz>kunefe") return {msg:"Künefeye tuz! Tadına bakan yüzünü buruşturdu 🤢"};
      if(k==="seker>kunefe") return {msg:"Kuru şeker serptin, tozlandı... şerbet sıvı olur!"};
      return null;
    }
  },
  {
    title: "Bisikletin lastiği indi! 🚲",
    story: "Arkadaşlarınla tura çıkacaktın, ama ön lastik dümdüz. Pompaladıkça hava kaçıyor!",
    bg: "linear-gradient(180deg,#d2f5ff 0%,#9ee0f5 100%)",
    hint: "Önce deliği bulmalısın. Lastiği suya batırınca delikten ne çıkar? Sonra yamala, en son pompala.",
    win: "Suyla deliği buldun, yamaladın, pompaladın. Tura sen önden gidiyorsun!",
    items: [
      {id:"bisiklet", em:"🚲", lb:s=> s.yamali ? "Bisiklet (yamalı)" : s.delik ? "Bisiklet (delik bulundu)" : "Bisiklet (lastik inik)", x:50, y:26, target:true, look:s=> s.delik ? "Delik tam burada!" : "Lastik dümdüz. Delik nerede acaba?"},
      {id:"legen", em:"cz-legen", lb:"Su dolu leğen", x:18, y:56, drag:true, look:"Ağzına kadar su."},
      {id:"pompa", em:"cz-pompa", lb:"Pompa", x:82, y:52, drag:true, look:"El pompası. Sağlam."},
      {id:"yama", em:"🩹", lb:"Lastik yaması", x:50, y:62, drag:true, show:s=>!s.yamali, look:"Bisikletçi yaması. Delikleri kapatır."},
      {id:"bant", em:"cz-bant", lb:"Selobant", x:16, y:84, drag:true, look:"Şeffaf selobant."},
      {id:"sakiz", em:"🍬", lb:"Sakız", x:42, y:86, drag:true, look:"Naneli sakız."},
      {id:"tebesir", em:"🖍️", lb:"Tebeşir", x:72, y:84, drag:true, look:"Renkli tebeşir."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="legen>bisiklet"){ if(s.delik) return {type:"info", msg:"Deliği zaten buldun!"}; s.delik=true; return {type:"progress", msg:"Lastiği suya batırdın... kabarcıklar çıktı! Delik burada 🫧", flash:"bisiklet"}; }
      if(k==="yama>bisiklet"){ if(!s.delik) return {msg:"Deliğin yerini bilmeden nereye yapıştıracaksın? 🤔"}; s.yamali=true; return {type:"progress", msg:"Yamayı deliğe bastırdın. Tıpa gibi kapandı! 🩹", flash:"bisiklet"}; }
      if(k==="pompa>bisiklet"){ if(s.yamali) return {type:"win", msg:"Pof pof pof... Lastik taş gibi! Hava kaçmıyor 🚲💨"}; return {msg:"Pompaladın... fısss! Hava bir yerden kaçıyor 😩"}; }
      if(k==="bant>bisiklet") return {msg:"Selobant hava basıncına dayanmadı, pıt diye açıldı!"};
      if(k==="sakiz>bisiklet") return {msg:"İğrenç... ve tutmadı da 🤢"};
      if(k==="tebesir>bisiklet") return {msg:"Deliği tebeşirle işaretlemek güzel fikir... ama önce bulman lazım!"};
      return null;
    }
  },
  {
    il: "Kars",
    title: "Kazlar yolu kesti! 🪿",
    story: "Kars'ta köy yolundasın. Koca bir kaz sürüsü yolun ortasında, kimseyi geçirmiyor. Tıslıyorlar!",
    bg: "linear-gradient(180deg,#eaf6ff 0%,#cde9c4 100%)",
    hint: "Kazları kovalayamazsın. Ama yemi severler! Onları çayıra çekmek için önce çayırın kapısını aç.",
    win: "Ambardan yem aldın, çayırın kapısını açtın, kazlar yemin peşinden gitti. Yol açık!",
    items: [
      {id:"kazlar", em:"🪿", lb:"Kaz sürüsü", x:50, y:30, target:true, look:"Tısss! Kanatlarını açtılar. Korkutucu!"},
      {id:"cayir", em:"🌾", lb:s=> s.acik ? "Çayır (kapı açık)" : "Çayır (kapı kapalı)", x:84, y:22, target:true, look:s=> s.acik ? "Kapı ardına kadar açık." : "Tahta kapının mandalı çok yüksekte."},
      {id:"ambar", em:"🏚️", lb:"Ambar", x:16, y:22, target:true, look:"İçeride yem çuvalları var."},
      {id:"kova", em:"🪣", lb:s=> s.yem ? "Yem dolu kova" : "Boş kova", x:20, y:60, drag:true, look:s=> s.yem ? "Kazların en sevdiği arpa!" : "Boş bir kova."},
      {id:"sopa", em:"cz-sopa", lb:"Uzun sopa", x:82, y:58, drag:true, look:"Çobanın uzun değneği."},
      {id:"ekmek", em:"🍞", lb:"Ekmek", x:24, y:86, drag:true, look:"Bayat ekmek."},
      {id:"duduk", em:"📯", lb:"Düdük", x:52, y:62, drag:true, look:"Kocaman bir düdük."},
      {id:"semsiye", em:"🌂", lb:"Şemsiye", x:66, y:86, drag:true, look:"Kapalı şemsiye."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kova>ambar"){ if(s.yem) return {type:"info", msg:"Kova zaten dolu."}; s.yem=true; return {type:"progress", msg:"Kovayı arpayla doldurdun 🌾", flash:"kova"}; }
      if(k==="sopa>cayir"){ s.acik=true; return {type:"progress", msg:"Sopayla mandalı kaldırdın, kapı açıldı! 🚪", flash:"cayir"}; }
      if(k==="kova>cayir"){ if(!s.yem) return {msg:"Boş kovayı çayıra götürdün... kazlar bakmadı bile."}; if(!s.acik) return {msg:"Çayırın kapısı kapalı! Yemi koyacak yer yok."}; return {type:"win", msg:"Yemi çayıra döktün, kazlar paytak paytak peşinden gitti! 🪿🪿🪿"}; }
      if(k==="kova>kazlar") return s.yem ? {msg:"Kazlar yemi yolun ortasında yediler... hâlâ yoldalar! 😅"} : {msg:"Boş kova! Kazlar sinirlendi 😠"};
      if(k==="sopa>kazlar") return {msg:"Kazlara sopa sallamak yok! Saldırdılar, kaçtın 🏃"};
      if(k==="duduk>kazlar") return {msg:"Düdüğü öttürdün... kazlar daha yüksek tısladı! 🪿📢"};
      if(k==="ekmek>kazlar") return {msg:"Ekmek kazlara iyi gelmez, hem de yolda kaldılar!"};
      if(k==="semsiye>kazlar") return {msg:"Şemsiyeyi açtın, kazlar daha da sinirlendi 🌂😠"};
      return null;
    }
  },
  {
    title: "Servis kapıda! 🎒",
    story: "Okul servisi korna çalıyor! Bir tek ayakkabın kayıp, çantanın fermuarı da sıkıştı.",
    bg: "linear-gradient(180deg,#fff0c4 0%,#ffd77a 100%)",
    hint: "Ayakkabıyı kim kaçırmış olabilir? Onu bir şeyle kandır. Sıkışan fermuara kurşun kalem sürersen kayar.",
    win: "Köpeği kandırdın, fermuarı kaydırdın, ayakkabıyı giydin. Servise son saniyede bindin!",
    items: [
      {id:"servis", em:"🚌", lb:"Okul servisi", x:82, y:20, target:true, look:"Düüüt! Şoför abi sabırsızlanıyor."},
      {id:"kopek", em:"🐕", lb:s=> s.kemik ? "Köpek (kemikle mutlu)" : "Köpek", x:20, y:24, target:true, look:s=> s.kemik ? "Kemiğini kemiriyor." : "Ağzında bir şey var... senin ayakkabın!"},
      {id:"sen", em:s=> s.giydi ? "🧒" : "🦶", lb:s=> s.giydi ? "Sen (hazır!)" : "Sen (tek ayak çıplak)", x:50, y:40, target:true, look:"Bir ayağın çorapla kaldı!"},
      {id:"ayakkabi", em:"👟", lb:"Ayakkabın", x:22, y:52, drag:true, show:s=>s.kemik && !s.giydi, look:"Biraz salyalı ama sağlam 😄"},
      {id:"kemik", em:"🦴", lb:"Kemik", x:80, y:52, drag:true, show:s=>!s.kemik, look:"Köpeğin en sevdiği oyuncak kemik."},
      {id:"canta", em:"🎒", lb:s=> s.fermuar ? "Çanta (kapalı)" : "Çanta (fermuar sıkıştı)", x:50, y:64, drag:true, target:true, look:s=> s.fermuar ? "Fermuar kapandı!" : "Fermuar yarıda sıkışmış, kımıldamıyor!"},
      {id:"kalem", em:"✏️", lb:"Kurşun kalem", x:18, y:86, drag:true, look:"Yumuşak uçlu kurşun kalem."},
      {id:"yag", em:"🫒", lb:"Zeytinyağı", x:82, y:84, drag:true, look:"Mutfaktan kalma zeytinyağı şişesi."},
      {id:"terlik", em:"🩴", lb:"Terlik", x:50, y:86, drag:true, look:"Evde giydiğin terlik."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kemik>kopek"){ s.kemik=true; return {type:"progress", msg:"Köpek kemiği görünce ayakkabıyı bıraktı! 🦴", flash:"ayakkabi"}; }
      if(k==="ayakkabi>sen"){ s.giydi=true; return {type:"progress", msg:"Ayakkabını giydin 👟", flash:"sen"}; }
      if(k==="kalem>canta"){ if(s.fermuar) return {type:"info", msg:"Fermuar zaten kapalı."}; s.fermuar=true; return {type:"progress", msg:"Kalemi fermuara sürdün... vızzz diye kaydı! ✏️", flash:"canta"}; }
      if(k==="yag>canta") return {msg:"Fermuar kaydı ama defterler yağ lekesi oldu! 😱 Daha temiz bir yol var."};
      if(k==="terlik>sen") return {msg:"Terlikle okula mı? Öğretmen ne der! 😂"};
      if(k==="canta>servis"){ if(!s.giydi) return {msg:"Tek ayak çıplak servise mi bineceksin? 😄"}; if(!s.fermuar) return {msg:"Çanta açık! Kitaplar yola dökülür."}; return {type:"win", msg:"Şoför abi: \"Hadi bakalım, tam zamanında!\" 🚌"}; }
      if(t==="kopek") return {msg:"Köpek ayakkabıyı bırakmıyor, hırrr! 🐕"};
      return null;
    }
  },
  {
    il: "Ordu",
    title: "Fındık harmanı! 🌰",
    story: "Toplanan fındıklar güneşte kurumalı. Ama harman yeri kirli, üstelik gökyüzü kararıyor!",
    bg: "linear-gradient(180deg,#fff2c9 0%,#e9c27a 100%)",
    hint: "Sıra önemli: önce temizle, sonra ser, sonra tırmıkla yay. Yağmur gelirse koca harmanı ne örter?",
    win: "Harmanı temizledin, fındığı serdin, yaydın, yağmurda brandayı örttün. Ordu'nun en iyi fındığı seninki!",
    items: [
      {id:"harman", em:"cz-harman", lb:s=> s.yayildi ? "Harman (fındık yayıldı)" : s.serili ? "Harman (fındık yığın)" : s.temiz ? "Harman (temiz)" : "Harman (kirli)", x:50, y:34, target:true, look:s=> s.temiz ? "Beton harman yeri." : "Yaprak, toprak, çakıl dolu!"},
      {id:"bulut", em:"🌧️", lb:"Yağmur bulutu", x:82, y:12, target:true, show:s=>s.yayildi, look:"Damlalar düşmeye başladı!"},
      {id:"supurge", em:"🧹", lb:"Süpürge", x:16, y:62, drag:true, look:"Çalı süpürgesi."},
      {id:"cuval", em:"cz-cuval", lb:"Fındık çuvalı", x:40, y:66, drag:true, show:s=>!s.serili, look:"Ağzına kadar taze fındık."},
      {id:"tirmik", em:"cz-tirmik", lb:"Tırmık", x:64, y:66, drag:true, look:"Tahta tırmık."},
      {id:"branda", em:"⛺", lb:"Branda", x:86, y:44, drag:true, look:"Kocaman su geçirmez branda."},
      {id:"semsiye", em:"☂️", lb:"Şemsiye", x:24, y:86, drag:true, look:"Küçük bir şemsiye."},
      {id:"hortum", em:"cz-hortum", lb:"Hortum", x:66, y:86, drag:true, look:"Bahçe hortumu."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="supurge>harman"){ if(s.temiz) return {type:"info", msg:"Zaten tertemiz!"}; s.temiz=true; return {type:"progress", msg:"Harmanı süpürdün, tertemiz oldu ✨", flash:"harman"}; }
      if(k==="cuval>harman"){ if(!s.temiz) return {msg:"Kirli yere döktün, fındıklar toprakla karıştı! 😩 Önce temizle."}; s.serili=true; return {type:"progress", msg:"Çuvalı harmana boşalttın. Koca bir yığın oldu 🌰", flash:"harman"}; }
      if(k==="tirmik>harman"){ if(!s.serili) return {msg:"Tırmıklanacak fındık yok ki!"}; if(s.yayildi) return {type:"info", msg:"Zaten yayıldı."}; s.yayildi=true; return {type:"progress", msg:"İnce ince yaydın, güneş her yere vursun ☀️... Eyvah, bulutlar geldi! 🌧️", flash:"bulut"}; }
      if(k==="branda>harman" || k==="branda>bulut"){ if(!s.yayildi) return {msg:"Brandayı şimdi örtersen fındık kurumaz! Güneş görsün önce."}; return {type:"win", msg:"Brandayı tam zamanında örttün! Fındıklar kupkuru kaldı 🌰✨"}; }
      if(k==="semsiye>harman" || k==="semsiye>bulut") return {msg:"Bir şemsiye koca harmanı örtmez ki 😅"};
      if(k==="hortum>harman") return {msg:"Fındığa su mu sıkıyorsun?! Kuruması lazım 💦"};
      return null;
    }
  },
  {
    title: "Dede gözlüğünü arıyor! 👓",
    story: "Dede gazete okuyacak ama gözlüğünü bulamıyor. Bütün evi aradı, yok!",
    bg: "linear-gradient(180deg,#f3e6d6 0%,#dcc3a4 100%)",
    hint: "Gözlük hiç kaybolmamış olabilir... Dede kendini bir görebilse! Ama o şey yüksekte ve tozlu.",
    win: "Aynayı indirdin, sildin, dedeye tuttun. Gözlük başının üstündeymiş! Dede kahkahayı bastı 😂",
    items: [
      {id:"dede", em:"👴", lb:"Dede (gözlük başında 🤫)", x:28, y:30, target:true, look:"\"Gözlüğüm nerede, gözlüğüm?\" Kendi göremiyor ama gözlük alnında duruyor!"},
      {id:"raf", em:"🗄️", lb:s=> s.indi ? "Raf" : "Raf (üstünde ayna)", x:78, y:18, target:true, look:"En üst rafta eski bir el aynası var."},
      {id:"ayna", em:"🪞", lb:s=> s.temiz ? "Ayna (pırıl pırıl)" : "Ayna (tozlu)", x:78, y:46, drag:true, show:s=>s.indi, look:s=> s.temiz ? "Pırıl pırıl!" : "Tozdan hiçbir şey görünmüyor."},
      {id:"tabure", em:"🪑", lb:"Tabure", x:52, y:62, drag:true, show:s=>!s.indi, look:"Sağlam bir tabure."},
      {id:"bez", em:"cz-bez", lb:"Bez", x:18, y:66, drag:true, look:"Temiz, yumuşak bir bez."},
      {id:"buyutec", em:"🔍", lb:"Büyüteç", x:20, y:86, drag:true, look:"Kocaman büyüteç."},
      {id:"fener", em:"🔦", lb:"El feneri", x:52, y:86, drag:true, look:"Pilleri dolu."},
      {id:"gazete", em:"📰", lb:"Gazete", x:84, y:80, drag:true, look:"Bugünün gazetesi."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tabure>raf"){ s.indi=true; return {type:"progress", msg:"Tabureye çıkıp aynayı indirdin 🪞", flash:"ayna"}; }
      if(k==="bez>ayna"){ if(s.temiz) return {type:"info", msg:"Zaten pırıl pırıl."}; s.temiz=true; return {type:"progress", msg:"Tozları sildin, ayna parladı ✨", flash:"ayna"}; }
      if(k==="ayna>dede"){ if(s.temiz) return {type:"win", msg:"Dede aynaya baktı: \"Haydaa! Başımdaymış!\" 😂👓"}; return {msg:"Aynada sadece toz var, dede bir şey göremedi."}; }
      if(k==="buyutec>dede") return {msg:"Dede: \"Büyüteçle gazete okunmaz, başım döner! Gözlüğüm lazım!\""};
      if(k==="fener>dede") return {msg:"Dedenin gözüne ışık tuttun! 😵 \"Evladım ne yapıyorsun!\""};
      if(k==="gazete>dede") return {msg:"Dede: \"Gözlüksüz harfler karınca gibi!\""};
      if(t==="raf") return {msg:"Raf çok yüksek, yetişemiyorsun."};
      return null;
    }
  },
  {
    il: "Sivas",
    title: "Kapıyı kar kapattı! ❄️",
    story: "Gece Sivas'a lapa lapa kar yağmış. Kapının önü bel hizası kar, merdivenler de buz tutmuş!",
    bg: "linear-gradient(180deg,#eaf3ff 0%,#c3d9f2 100%)",
    hint: "Kürek sapsız, işe yaramaz; sapı nereden bulursun? Önce karı kür, sonra buzun üstüne bir şey serp.",
    win: "Küreği tamir ettin, karı küredin, buza tuz döktün. Mahallenin kahramanı sensin!",
    items: [
      {id:"kar", em:"🌨️", lb:s=> s.kurendi ? "Kapı önü (temiz)" : "Kapı önü (dolu kar)", x:50, y:24, target:true, look:s=> s.kurendi ? "Kar temizlendi ama basamaklar buz!" : "Bel hizası kar!"},
      {id:"merdiven", em:"cz-basamakK", lb:s=> s.tuz ? "Basamaklar (güvenli)" : "Buzlu basamaklar", x:50, y:50, target:true, show:s=>s.kurendi, look:"Pırıl pırıl buz! Basan kayar."},
      {id:"kurek", em:s=> s.tamir ? "cz-kurek" : "cz-kurekK", lb:s=> s.tamir ? "Kar küreği (sağlam)" : "Kar küreği (sapı kırık)", x:18, y:30, drag:true, target:true, look:s=> s.tamir ? "Sağlam bir kar küreği!" : "Küreğin sapı kırılmış, sadece ağzı var."},
      {id:"supurge", em:"🧹", lb:"Eski süpürge", x:82, y:30, drag:true, look:"Sapı uzun ve sağlam, fırçası dökülmüş."},
      {id:"tuz", em:"🧂", lb:"Tuz torbası", x:20, y:74, drag:true, look:"Kocaman bir tuz torbası."},
      {id:"cay", em:"🍵", lb:"Sıcak çay", x:46, y:84, drag:true, look:"Tavşan kanı, sıcacık."},
      {id:"fon", em:"cz-fon", lb:"Saç kurutma", x:80, y:76, drag:true, look:"Fön makinesi."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="supurge>kurek" || k==="kurek>supurge"){ if(s.tamir) return {type:"info", msg:"Kürek zaten tamir edildi."}; s.tamir=true; return {type:"progress", msg:"Süpürgenin sapını küreğe taktın. Kürek hazır! ⛏️", flash:"kurek"}; }
      if(k==="kurek>kar"){ if(!s.tamir) return {msg:"Sapsız kürekle eğilip eğilip... belin tutuldu! 😩"}; if(s.kurendi) return {type:"info", msg:"Kar zaten temiz."}; s.kurendi=true; return {type:"progress", msg:"Karı kenara küredin. Ama basamaklar buz! 🧊", flash:"merdiven"}; }
      if(k==="tuz>merdiven"){ return {type:"win", msg:"Tuzu serptin, buz eridi. Artık kimse kaymaz! ❄️✔"}; }
      if(k==="tuz>kar") return {msg:"Bel hizası kara tuz yetmez, önce karı kürümen lazım."};
      if(d==="cay") return {msg:"Bir bardak çay karı eritmez, en iyisi sen iç 😄"};
      if(d==="fon") return {msg:"Kablosu kapıya bile yetişmiyor! 🔌"};
      if(k==="supurge>kar") return {msg:"Fırçasız süpürgeyle kar süpürülmez!"};
      return null;
    }
  },
  {
    title: "Balon tavana kaçtı! 🎈",
    story: "Kardeşinin uçan balonu elinden kaçtı, tavana yapıştı. İpi çok yukarıda, kardeşin ağlıyor!",
    bg: "linear-gradient(180deg,#ffe0f0 0%,#ffb7d5 100%)",
    hint: "Çubuk ipe yetişiyor ama tutamıyor. Ucuna yapışkan bir şey lazım... Sakız yapışkan olur ama önce çiğnemek lazım 😉",
    win: "Sakızı çiğnedin, çubuğun ucuna yapıştırdın, ipi yakaladın. Kardeşin kahkahalarla gülüyor!",
    items: [
      {id:"balon", em:"🎈", lb:"Tavandaki balon", x:50, y:12, target:true, look:"İpi sarkıyor ama çok yüksekte."},
      {id:"kardes", em:"😭", lb:"Kardeşin", x:20, y:34, target:true, look:"Hüngür hüngür ağlıyor!"},
      {id:"sen", em:"😬", lb:"Sen", x:80, y:34, target:true, look:"Ne yapsam?"},
      {id:"cubuk", em:"cz-sopa", lb:s=> s.yapiskan ? "Çubuk (ucu yapışkan)" : "Uzun çubuk", x:50, y:56, drag:true, look:s=> s.yapiskan ? "Ucunda sakız var!" : "Perde çubuğu. İpe yetişir!"},
      {id:"sakiz", em:"🍬", lb:s=> s.cignendi ? "Çiğnenmiş sakız" : "Sakız", x:18, y:68, drag:true, show:s=>!s.yapiskan, look:s=> s.cignendi ? "Yapış yapış!" : "Paketinde, sert bir sakız."},
      {id:"makas", em:"✂️", lb:"Makas", x:82, y:68, drag:true, look:"Sivri uçlu makas."},
      {id:"igne", em:"📍", lb:"Raptiye", x:34, y:86, drag:true, look:"Sivri bir raptiye."},
      {id:"sise", em:"🧴", lb:"Yapıştırıcı (boş)", x:66, y:86, drag:true, look:"Tüpü sıktın... bomboş."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sakiz>sen"){ if(s.cignendi) return {type:"info", msg:"Zaten çiğnedin, yeter 😄"}; s.cignendi=true; return {type:"progress", msg:"Şap şap şap... Sakız yapış yapış oldu 🍬", flash:"sakiz"}; }
      if(k==="sakiz>cubuk"){ if(!s.cignendi) return {msg:"Sert sakız yapışmaz, önce çiğnemek lazım!"}; s.yapiskan=true; return {type:"progress", msg:"Sakızı çubuğun ucuna yapıştırdın 🥢", flash:"cubuk"}; }
      if(k==="cubuk>balon"){ if(s.yapiskan) return {type:"win", msg:"İpi sakıza yapıştırdın, çektin... Balon geldi! 🎈😄"}; return {msg:"Çubukla ipe dokundun ama kayıp gitti 😩"}; }
      if(k==="makas>balon" || k==="igne>balon") return {msg:"PATT! 💥 Balon patladı, kardeşin daha çok ağlıyor! (Neyse ki hayalinde 😅)"};
      if(k==="sise>cubuk") return {msg:"Tüp boş, yapıştırıcı yok!"};
      if(k==="sakiz>kardes") return {msg:"Kardeşin sakızı aldı... ama hâlâ balonu istiyor 😢"};
      if(t==="balon") return {msg:"Balon çok yüksekte, yetişmiyor."};
      return null;
    }
  },
  {
    il: "Isparta",
    title: "Gül suyu kazanı! 🌹",
    story: "Isparta'da gül hasadı! Güller güneş yükselmeden kazana girmeli, yoksa kokusu uçar.",
    bg: "linear-gradient(180deg,#ffe3ec 0%,#ffb3c8 100%)",
    hint: "Gül suyu için kazana üç şey lazım: gül, su ve altında ateş. Gülü sepetle toplarsın.",
    win: "Gülleri topladın, kazana su koydun, ateşi yaktın. Bütün köy mis gibi gül kokuyor!",
    items: [
      {id:"bahce", em:"🌹", lb:"Gül bahçesi", x:18, y:24, target:true, look:"Pembe güller, çiy damlalı!"},
      {id:"kazan", em:"⚗️", lb:s=> "Bakır kazan"+(s.gulK && s.suK ? " (gül + su)" : s.gulK ? " (gül)" : s.suK ? " (su)" : ""), x:56, y:30, target:true, look:"Gül suyu imbiği. İçine gül ve su girer."},
      {id:"ocak", em:"🪨", lb:s=> s.ates ? "Ocak (yanıyor 🔥)" : "Ocak (söndü)", x:86, y:30, target:true, look:"Kazanın altındaki taş ocak."},
      {id:"sepet", em:"🧺", lb:s=> s.gul ? "Gül dolu sepet" : "Boş sepet", x:18, y:60, drag:true, show:s=>!s.gulK, look:s=> s.gul ? "Mis gibi!" : "Hasır sepet."},
      {id:"bidon", em:"cz-bidon", lb:"Su bidonu", x:44, y:66, drag:true, show:s=>!s.suK, look:"Temiz kaynak suyu."},
      {id:"odun", em:"🪵", lb:"Odun", x:72, y:62, drag:true, show:s=>!s.ates, look:"Kuru odunlar."},
      {id:"parfum", em:"🧴", lb:"Hazır parfüm", x:22, y:86, drag:true, look:"Marketten alınmış parfüm."},
      {id:"seker", em:"🍬", lb:"Şeker", x:58, y:86, drag:true, look:"Bir torba şeker."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      const bitti=()=> s.gulK && s.suK && s.ates;
      const sonuc=(msg,fl)=> bitti() ? {type:"win", msg:"Kazan buharlaştı... ilk damla gül suyu aktı! 🌹💧"} : {type:"progress", msg, flash:fl};
      if(k==="sepet>bahce"){ if(s.gul) return {type:"info", msg:"Sepet zaten dolu."}; s.gul=true; return {type:"progress", msg:"Güneş yükselmeden gülleri topladın 🌹", flash:"sepet"}; }
      if(k==="sepet>kazan"){ if(!s.gul) return {msg:"Boş sepet! Önce gül topla."}; s.gulK=true; return sonuc("Gülleri kazana boşalttın 🌹","kazan"); }
      if(k==="bidon>kazan"){ s.suK=true; return sonuc("Kazana su koydun 💧","kazan"); }
      if(k==="odun>ocak"){ s.ates=true; return sonuc("Odunları yaktın, ocak harlandı 🔥","ocak"); }
      if(k==="odun>kazan") return {msg:"Odunlar kazanın içine değil, altına (ocağa)!"};
      if(d==="parfum") return {msg:"Hazır parfüm hile sayılır! Isparta'da gül suyu kazanda yapılır 😄"};
      if(k==="seker>kazan") return {msg:"Şekerli gül suyu mu? Bu reçel olur! 😅"};
      return null;
    }
  },
  {
    title: "Hangi yumurta haşlanmış? 🥚",
    story: "Kardeşin kahvaltı için haşlanmış yumurta istiyor. Ama yumurtalar karışmış: biri haşlanmış, ikisi çiğ!",
    bg: "linear-gradient(180deg,#fff7d6 0%,#ffe08a 100%)",
    hint: "Kırmadan anlamanın yolu var: tabakta topaç gibi çevir! Haşlanmış olan uzun uzun döner, çiğ olan sallanıp durur.",
    win: "Yumurtaları tabakta çevirdin, haşlanmışı buldun. Bilim insanı gibisin! 🧪",
    items: [
      {id:"kardes", em:"🧒", lb:"Kardeşin", x:20, y:24, target:true, look:"\"Haşlanmış yumurta istiyoruuum!\""},
      {id:"tabak", em:"🍽️", lb:"Düz tabak", x:58, y:28, target:true, look:"Pürüzsüz, düz bir tabak."},
      {id:"y1", em:"🥚", lb:s=> s.t1 ? "Yumurta 1 (çiğ!)" : "Yumurta 1", x:18, y:62, drag:true, look:"Beyaz bir yumurta."},
      {id:"y2", em:"🥚", lb:s=> s.t2 ? "Yumurta 2 (haşlanmış!)" : "Yumurta 2", x:42, y:66, drag:true, look:"Beyaz bir yumurta."},
      {id:"y3", em:"🥚", lb:s=> s.t3 ? "Yumurta 3 (çiğ!)" : "Yumurta 3", x:66, y:62, drag:true, look:"Beyaz bir yumurta."},
      {id:"fener", em:"🔦", lb:"El feneri", x:88, y:44, drag:true, look:"Pilleri dolu."},
      {id:"tuz", em:"🧂", lb:"Tuzluk", x:30, y:86, drag:true, look:"Yumurtaya tuz yakışır."},
      {id:"bardak", em:"🥛", lb:"Su bardağı", x:70, y:86, drag:true, look:"Bir bardak su."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="y1>tabak"){ s.t1=true; return {type:"progress", msg:"Çevirdin... yalpaladı, hemen durdu. İçi sıvı, bu ÇİĞ! 🥚", flash:"y1"}; }
      if(k==="y3>tabak"){ s.t3=true; return {type:"progress", msg:"Çevirdin... sallandı, durdu. Bu da ÇİĞ!", flash:"y3"}; }
      if(k==="y2>tabak"){ s.t2=true; return {type:"progress", msg:"Fırıl fırıl döndü, hiç durmuyor! Bu HAŞLANMIŞ ✔", flash:"y2"}; }
      if(k==="y2>kardes"){ if(s.t2) return {type:"win", msg:"Kardeşin yumurtayı soydu: \"Tam istediğim gibi!\" 😋"}; return {msg:"Emin misin? Önce bir test etsen? 🤔 (Kardeşin \"bilmeden verme!\" dedi)"}; }
      if(k==="y1>kardes" || k==="y3>kardes") return {msg:"Kardeşin vurdu... ÇİĞ! Masa yumurta oldu 🤢"};
      if(d==="fener") return {msg:"Fenerle bakmak fikir ama kabuk çok kalın, bir şey görünmedi."};
      if(d==="bardak") return {msg:"Suya koymak tazeliği gösterir, haşlanmışı değil!"};
      if(d==="tuz") return {msg:"Tuz sonra! Önce hangisi haşlanmış onu bul."};
      return null;
    }
  },
  {
    il: "Şanlıurfa",
    title: "Elektrik kesildi, hava 45 derece! 🥵",
    story: "Urfa'da yaz öğlesi. Elektrik gitti, klima durdu. Ev fırın gibi!",
    bg: "linear-gradient(180deg,#ffd27a 0%,#ff9a3c 100%)",
    hint: "Urfalı nineler elektriksiz serinlemeyi bilir: ıslak bir şeyi pencereye asarsın, rüzgâr serin estirir. Ama pencere sıkışmış!",
    win: "Pencereyi açtın, ıslak çarşafı astın. Esen rüzgâr serin serin geldi. Nine 'Aferin!' dedi.",
    items: [
      {id:"pencere", em:"🪟", lb:s=> s.acik ? "Pencere (açık)" : "Pencere (boyadan yapışmış)", x:50, y:20, target:true, look:s=> s.acik ? "Dışarıdan rüzgâr geliyor." : "Boya kurumuş, pencereyi yapıştırmış!"},
      {id:"legen", em:"cz-legen", lb:"Su dolu leğen", x:16, y:42, target:true, look:"Serin su."},
      {id:"carsaf", em:"cz-carsaf", lb:s=> s.islak ? "Islak çarşaf" : "Kuru çarşaf", x:84, y:42, drag:true, look:"Pamuklu, ince bir çarşaf."},
      {id:"spatula", em:"🔪", lb:"Spatula", x:30, y:66, drag:true, look:"İnce, düz bir spatula."},
      {id:"vantilator", em:"cz-vantilator", lb:"Vantilatör", x:62, y:64, drag:true, look:"Fişe takılı... ama elektrik yok."},
      {id:"buzdolabi", em:"cz-dolapB", lb:"Buzdolabı", x:16, y:86, target:true, look:"Elektrik yok, içi gittikçe ısınıyor."},
      {id:"yelpaze", em:"🪭", lb:"Yelpaze", x:50, y:86, drag:true, look:"Ninenin yelpazesi."},
      {id:"buz", em:"🧊", lb:"Bir küp buz", x:82, y:84, drag:true, look:"Minicik, eriyor."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="spatula>pencere"){ s.acik=true; return {type:"progress", msg:"Spatulayla kenardaki boyayı kazıdın... pencere açıldı! 🪟", flash:"pencere"}; }
      if(k==="carsaf>legen"){ s.islak=true; return {type:"progress", msg:"Çarşafı suya batırıp sıktın 💧", flash:"carsaf"}; }
      if(k==="carsaf>pencere"){ if(!s.islak) return {msg:"Kuru çarşaf sadece güneşi keser, serinletmez."}; if(!s.acik) return {msg:"Pencere kapalıyken rüzgâr gelmez ki!"}; return {type:"win", msg:"Rüzgâr ıslak çarşaftan geçti, oda buz gibi oldu 🌬️😌"}; }
      if(d==="vantilator") return {msg:"Elektrik yok! Vantilatör kıpırdamıyor 🔌"};
      if(d==="yelpaze") return {msg:"Bir dakika yelpazelendin, kolun yoruldu. Bütün ev için çözüm değil 😅"};
      if(d==="buz") return {msg:"Buz küpü 3 saniyede eridi 💧"};
      if(t==="buzdolabi") return {msg:"Buzdolabını açık bırakırsan içindekiler bozulur!"};
      if(k==="spatula>buzdolabi") return {msg:"Buzdolabının işi değil bu."};
      return null;
    }
  },
  {
    title: "Uzaktan kumandalı araba gitmiyor! 🏎️",
    story: "Doğum günü hediyesi araba yepyeni ama kumandaya basınca kıpırdamıyor. Yeni pil taktınız oysa!",
    bg: "linear-gradient(180deg,#dff3ff 0%,#a8d8ff 100%)",
    hint: "Yeni pil olması doğru takıldığı anlamına gelmez. Kumandanın kapağını aç ve içine bak!",
    win: "Kapağı açtın, ters takılan pilleri düzelttin. Araba vızır vızır gidiyor!",
    items: [
      {id:"araba", em:"🏎️", lb:"Oyuncak araba", x:50, y:26, target:true, look:"Pırıl pırıl kırmızı araba. Işıkları bile yanmıyor."},
      {id:"kumanda", em:"🎮", lb:s=> s.duz ? "Kumanda (hazır)" : s.acik ? "Kumanda (kapak açık)" : "Kumanda", x:24, y:54, drag:true, target:true, look:s=> s.acik ? (s.duz ? "Piller doğru takılı." : "Piller TERS takılmış! + ile - yer değiştirmiş.") : "Arkasında vidalı bir kapak var."},
      {id:"piller", em:"🔋", lb:"Ters takılı piller", x:24, y:78, drag:true, show:s=>s.acik && !s.duz, look:"+ ucu yanlış tarafta!"},
      {id:"tornavida", em:"🪛", lb:"Yıldız tornavida", x:70, y:56, drag:true, look:"Küçük yıldız tornavida."},
      {id:"paket", em:"📦", lb:"Pil paketi", x:84, y:80, drag:true, look:"Kutu boş! Hepsi kullanılmış."},
      {id:"cekic", em:"🔨", lb:"Çekiç", x:54, y:86, drag:true, look:"Ağır bir çekiç."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tornavida>kumanda"){ if(s.acik) return {type:"info", msg:"Kapak zaten açık."}; s.acik=true; return {type:"progress", msg:"Vidayı söktün, kapağı açtın... aaa, piller ters! 🔋", flash:"piller"}; }
      if(k==="piller>kumanda"){ s.duz=true; return {type:"progress", msg:"Pilleri çıkarıp doğru yönde taktın ✔", flash:"kumanda"}; }
      if(k==="kumanda>araba"){ if(s.duz) return {type:"win", msg:"Vıııın! Araba odada tur atıyor 🏎️💨"}; return {msg:"Bastın bastın... araba kıpırdamıyor 😩"}; }
      if(d==="cekic") return {msg:"Vurursan kırılır! Hediye daha bir günlük 😱"};
      if(d==="paket") return {msg:"Paket boş, yeni pil yok. Zaten pillerde sorun olmayabilir..."};
      if(k==="piller>araba") return {msg:"Piller arabanın değil, kumandanın!"};
      return null;
    }
  },
  {
    il: "Mardin",
    title: "Anahtar kuyuya düştü! 🗝️",
    story: "Mardin'de taş evin avlusundasın. Kapının anahtarı elinden kaydı, avludaki kuyuya düştü!",
    bg: "linear-gradient(180deg,#f5e2c0 0%,#d9b27a 100%)",
    hint: "Kova kuyuya inebilir ama bağlamazsan bir daha göremezsin! Kovayı bir şeye bağla.",
    win: "Kovayı ipe bağladın, kuyudan anahtarı çektin. Taş evin kapısı açıldı!",
    items: [
      {id:"kapi", em:"🚪", lb:"Taş evin kapısı", x:80, y:22, target:true, look:"Oyma desenli, kilitli kapı."},
      {id:"kuyu", em:"🕳️", lb:"Avludaki kuyu", x:36, y:30, target:true, look:"Dipte bir şey parlıyor! Su az."},
      {id:"kova", em:"🪣", lb:s=> s.bagli ? "Kova (ipe bağlı)" : "Kova", x:18, y:62, drag:true, look:"Sağlam bir bakır kova."},
      {id:"ip", em:"🪢", lb:"Uzun ip", x:48, y:66, drag:true, show:s=>!s.bagli, look:"Sağlam, uzun bir ip."},
      {id:"anahtar", em:"🗝️", lb:"Anahtar", x:58, y:42, drag:true, show:s=>s.cikti, look:"Islak ama sapasağlam!"},
      {id:"magnet", em:"🧲", lb:"Buzdolabı magneti", x:80, y:56, drag:true, look:"Üstünde 'Mardin' yazıyor. Çok zayıf, ataç bile tutmuyor."},
      {id:"sopa", em:"cz-sopa", lb:"Kısa sopa", x:30, y:86, drag:true, look:"Kısa bir sopa."},
      {id:"tas", em:"🪨", lb:"Taş", x:72, y:86, drag:true, look:"Mardin taşı, sarı ve yumuşak."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="ip>kova" || k==="kova>ip"){ s.bagli=true; return {type:"progress", msg:"İpi kovanın sapına sımsıkı bağladın 🪢", flash:"kova"}; }
      if(k==="kova>kuyu"){ if(!s.bagli) return {msg:"Kovayı ipsiz attın... şıp! O da gitti. Neyse ki yedek vardı 😅"}; if(s.cikti) return {type:"info", msg:"Anahtarı zaten çıkardın!"}; s.cikti=true; return {type:"progress", msg:"Kovayı indirdin, salladın... anahtar içine girdi! Çektin 🗝️", flash:"anahtar"}; }
      if(k==="anahtar>kapi") return {type:"win", msg:"Anahtarı çevirdin, gıcırdayarak açıldı. Hoş geldin! 🏠"};
      if(k==="magnet>kuyu") return {msg:"Magnet zayıf, anahtarı tutamadı. Bir de ip yok ki sarkıtasın!"};
      if(k==="sopa>kuyu") return {msg:"Sopa çok kısa, dibe yetişmiyor."};
      if(k==="tas>kuyu") return {msg:"Kuyuya taş atılmaz! Anahtar daha da dibe gitti 😩"};
      if(k==="ip>kuyu") return {msg:"Sadece ip sarkıttın... anahtar ipe tutunamaz ki 😄"};
      return null;
    }
  },
  {
    title: "Top komşunun bahçesinde! ⚽",
    story: "Topun duvarın üstünden komşunun bahçesine düştü. Bahçede kocaman bir köpek var!",
    bg: "linear-gradient(180deg,#d8f5c8 0%,#9fdb7e 100%)",
    hint: "Duvardan atlamak yok! Topu sana komşu teyze atabilir. Ama top düşünce köpek kapmasın; önce onu meşgul et.",
    win: "Köpeği kemikle oyaladın, teyzeye kurabiye götürdün, teyze topu attı. Hem top geldi hem teyze mutlu!",
    items: [
      {id:"teyze", em:"👵", lb:"Komşu teyze", x:80, y:20, target:true, look:"Pencerede örgü örüyor. Kurabiyeyi çok sever."},
      {id:"kopek", em:"🐕‍🦺", lb:s=> s.mesgul ? "Köpek (kemikle meşgul)" : "Köpek", x:46, y:30, target:true, look:s=> s.mesgul ? "Kemik kemiriyor, dünyadan habersiz." : "Topun yanında bekliyor. Hav!"},
      {id:"duvar", em:"🧱", lb:"Yüksek duvar", x:16, y:30, target:true, look:"Tırmanmak tehlikeli."},
      {id:"kemik", em:"🦴", lb:"Kemik", x:18, y:62, drag:true, show:s=>!s.mesgul, look:"Köpek kemiği."},
      {id:"kurabiye", em:"🍪", lb:"Kurabiye tabağı", x:46, y:64, drag:true, look:"Annenin taze kurabiyeleri."},
      {id:"sapan", em:"cz-sapan", lb:"Sapan", x:76, y:62, drag:true, look:"Lastik sapan."},
      {id:"olta", em:"🎣", lb:"Olta", x:28, y:86, drag:true, look:"Dedenin oltası."},
      {id:"merdiven", em:"🪜", lb:"Merdiven", x:68, y:86, drag:true, look:"Kısa merdiven."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kemik>kopek"){ s.mesgul=true; return {type:"progress", msg:"Kemiği duvardan attın, köpek kemiğe daldı 🦴", flash:"kopek"}; }
      if(k==="kurabiye>teyze"){ if(s.mesgul) return {type:"win", msg:"Teyze: \"Ay ne tatlı!\" Topu attı, köpek bakmadı bile ⚽🍪"}; return {msg:"Teyze topu attı... köpek havada kaptı, oynamaya başladı! 🐕 Önce onu meşgul et."}; }
      if(d==="sapan") return {msg:"Sapan mı? Cam kırılır! Asla 😱"};
      if(k==="merdiven>duvar") return {msg:"Başkasının bahçesine izinsiz girilmez! Hem köpek var 😬"};
      if(d==="olta") return {msg:"Olta topu tutamaz, kanca kaydı 😅"};
      if(k==="kurabiye>kopek") return {msg:"Köpek kurabiyeyi yuttu, ama top hâlâ onda!"};
      return null;
    }
  },
  {
    il: "Amasya",
    title: "Elma dilimleri karardı! 🍎",
    story: "Misafirlere meşhur Amasya elmasını dilimledin, ama dilimler hemen kararmaya başladı!",
    bg: "linear-gradient(180deg,#ffe0e0 0%,#ff9e9e 100%)",
    hint: "Limon suyu elmanın kararmasını durdurur. Ama bıçak kör, limon kesilmiyor; önce bıçağı bile.",
    win: "Bıçağı biledin, limonu kestin, dilimlere sıktın. Elmalar bembeyaz kaldı!",
    items: [
      {id:"tabak", em:"🍎", lb:"Elma dilimleri", x:50, y:24, target:true, look:"Kenarları kararmaya başladı!"},
      {id:"limon", em:"🍋", lb:s=> s.kesik ? "Yarım limon" : "Limon", x:20, y:48, drag:true, target:true, look:"Sulu bir limon."},
      {id:"bicak", em:"🔪", lb:s=> s.keskin ? "Bıçak (keskin)" : "Bıçak (kör)", x:80, y:48, drag:true, look:s=> s.keskin ? "Jilet gibi!" : "Ağzı körelmiş, domates bile kesmiyor."},
      {id:"bileyi", em:"🪨", lb:"Bileği taşı", x:80, y:78, target:true, look:"Bıçak bilemek için."},
      {id:"seker", em:"🍬", lb:"Şeker", x:20, y:80, drag:true, look:"Toz şeker."},
      {id:"su", em:"🥛", lb:"Su", x:50, y:84, drag:true, look:"Bir bardak su."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="bicak>bileyi"){ s.keskin=true; return {type:"progress", msg:"Şırrk şırrk... bıçak jilet gibi oldu 🔪", flash:"bicak"}; }
      if(k==="bicak>limon"){ if(!s.keskin) return {msg:"Kör bıçak limonu ezdi, kesemedi 😩"}; s.kesik=true; return {type:"progress", msg:"Limonu ikiye kestin 🍋", flash:"limon"}; }
      if(k==="limon>tabak"){ if(s.kesik) return {type:"win", msg:"Limonu dilimlere sıktın, kararma durdu! Elmalar bembeyaz 🍎✨"}; return {msg:"Bütün limonu elmaların üstüne koydun... bir şey olmadı 😅"}; }
      if(k==="seker>tabak") return {msg:"Şeker kararmayı durdurmaz, sadece tatlandırır."};
      if(k==="su>tabak") return {msg:"Bir an iyi göründü, sonra yine kararmaya devam etti."};
      if(k==="bicak>tabak") return {msg:"Kararan yerleri kesersen elma kalmaz! 😄"};
      return null;
    }
  },
  {
    title: "Para dolabın altına kaçtı! 💸",
    story: "Harçlığın elinden düştü, yuvarlandı ve dolabın altına girdi. Dolap çok ağır, kıpırdamıyor!",
    bg: "linear-gradient(180deg,#e9e3ff 0%,#c4b5ff 100%)",
    hint: "Önce nerede olduğunu görmelisin, altı karanlık. Sonra ince ve uzun bir şeyin ucunu yapışkan yap.",
    win: "Fenerle buldun, cetvele bant yapıştırdın, parayı çektin. Harçlık kurtuldu!",
    items: [
      {id:"dolap", em:"🗄️", lb:s=> s.gordun ? "Dolap (para görünüyor)" : "Dolabın altı (karanlık)", x:50, y:26, target:true, look:s=> s.gordun ? "Para tam ortada, duvara yakın." : "Kapkaranlık, hiçbir şey görünmüyor."},
      {id:"cetvel", em:"📏", lb:s=> s.bantli ? "Cetvel (ucu bantlı)" : "Uzun cetvel", x:20, y:56, drag:true, target:true, look:s=> s.bantli ? "Ucunda ters bant var, yapış yapış!" : "50 santimlik cetvel."},
      {id:"bant", em:"cz-bant", lb:"Koli bandı", x:50, y:60, drag:true, show:s=>!s.bantli, look:"Güçlü koli bandı."},
      {id:"fener", em:"🔦", lb:"El feneri", x:80, y:56, drag:true, look:"Pilleri dolu."},
      {id:"supurge", em:"cz-esupurge", lb:"Elektrik süpürgesi", x:24, y:86, drag:true, look:"Güçlü süpürge."},
      {id:"terlik", em:"🩴", lb:"Terlik", x:72, y:86, drag:true, look:"Annenin terliği."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="fener>dolap"){ s.gordun=true; return {type:"progress", msg:"Fenerle baktın... işte orada! 💸", flash:"dolap"}; }
      if(k==="bant>cetvel"){ s.bantli=true; return {type:"progress", msg:"Bandı ters çevirip cetvelin ucuna yapıştırdın 📏", flash:"cetvel"}; }
      if(k==="cetvel>dolap"){ if(!s.gordun) return {msg:"Karanlıkta rastgele salladın, toz topu çıktı 🤧"}; if(!s.bantli) return {msg:"Cetvel paraya değiyor ama itiyor, daha da içeri gitti!"}; return {type:"win", msg:"Para banta yapıştı, çektin! 💸😄"}; }
      if(d==="supurge") return {msg:"Süpürge parayı yuttu! 😱 Toz torbasını karıştırmak istemezsin."};
      if(k==="terlik>dolap") return {msg:"Terlik sığmıyor, kalın!"};
      return null;
    }
  },
  {
    il: "Denizli",
    title: "Pamukkale'ye girerken! 🏞️",
    story: "Pamukkale'nin bembeyaz travertenlerine geldin. Görevli seni kapıda durdurdu!",
    bg: "linear-gradient(180deg,#e6f7ff 0%,#ffffff 60%,#bfe9ff 100%)",
    hint: "Travertenlere ayakkabıyla girilmez, beyaz taşlar zarar görür. Çıkardığın ayakkabıyı nereye koyarsın? Güneş de çok yakıcı!",
    win: "Ayakkabını poşete koydun, şapkanı taktın, çıplak ayakla bembeyaz suya girdin. Muhteşem!",
    items: [
      {id:"traverten", em:"🏞️", lb:"Travertenler", x:76, y:24, target:true, look:"Bembeyaz kireç taraçalar, ılık su akıyor."},
      {id:"gorevli", em:"👮", lb:"Görevli", x:28, y:24, target:true, look:"\"Ayakkabıyla giriş yasak!\""},
      {id:"sen", em:s=> s.cikardi ? "🦶" : "👟", lb:s=> (s.cikardi ? "Sen (yalınayak)" : "Sen (ayakkabılı)") + (s.sapka ? " 🧢" : ""), x:50, y:52, drag:true, target:true, look:"Hazır mısın?"},
      {id:"poset", em:"cz-poset", lb:s=> s.cikardi ? "Poşet (ayakkabı içinde)" : "Boş poşet", x:16, y:70, drag:true, look:"Naylon poşet."},
      {id:"sapka", em:"🧢", lb:"Şapka", x:84, y:70, drag:true, show:s=>!s.sapka, look:"Güneşten korur."},
      {id:"terlik", em:"🩴", lb:"Terlik", x:36, y:86, drag:true, look:"Plaj terliği."},
      {id:"corap", em:"🧦", lb:"Çorap", x:64, y:86, drag:true, look:"Beyaz çorap."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="poset>sen"){ if(s.cikardi) return {type:"info", msg:"Ayakkabılar zaten poşette."}; s.cikardi=true; return {type:"progress", msg:"Ayakkabılarını çıkarıp poşete koydun 🛍️", flash:"sen"}; }
      if(k==="sapka>sen"){ s.sapka=true; return {type:"progress", msg:"Şapkanı taktın, güneş artık dert değil 🧢", flash:"sen"}; }
      if(k==="sen>traverten"){ if(!s.cikardi) return {msg:"Görevli: \"Ayakkabıyla olmaz! Taşlar zarar görür.\" 👮"}; if(!s.sapka) return {msg:"Güneş tepende, başın yandı! ☀️ Bir şey takmalısın."}; return {type:"win", msg:"Yalınayak, şapkayla ılık suya girdin. Harika! 🏞️"}; }
      if(k==="terlik>sen") return {msg:"Görevli: \"Terlik de yasak!\""};
      if(k==="corap>sen") return {msg:"Çorapla girersen kayarsın, hem çorap da yasak!"};
      if(k==="sen>gorevli") return {msg:"Görevli gülümsedi: \"Kuralları biliyorsun değil mi?\""};
      return null;
    }
  },
  {
    title: "Çiçek soldu! 🌱",
    story: "Annenin en sevdiği çiçek boynunu bükmüş. Akşam annen gelmeden kurtarmalısın!",
    bg: "linear-gradient(180deg,#e4f8e0 0%,#b5e3a8 100%)",
    hint: "Çiçeğin iki şeye ihtiyacı var: su ve güneş. Ama suyu neyle taşırsın? Ve her sıvı çiçeğe iyi gelmez!",
    win: "Bardakla su taşıdın, suladın, güneşe koydun. Çiçek dimdik oldu, annen çok sevindi!",
    items: [
      {id:"pencere", em:"🪟", lb:"Güneşli pencere", x:80, y:20, target:true, look:"Güneş pırıl pırıl vuruyor."},
      {id:"musluk", em:"🚰", lb:"Musluk", x:20, y:22, target:true, look:"Temiz su."},
      {id:"saksi", em:s=> s.done ? "🌷" : "🥀", lb:s=> s.sulandi ? "Çiçek (sulandı)" : "Solgun çiçek", x:50, y:48, drag:true, target:true, look:"Toprağı kupkuru, karanlık köşede."},
      {id:"bardak", em:"cz-bardak", lb:s=> s.su ? "Su dolu bardak" : "Boş bardak", x:18, y:72, drag:true, look:"Cam bardak."},
      {id:"kola", em:"🥤", lb:"Kola", x:44, y:84, drag:true, look:"Buz gibi kola."},
      {id:"cay", em:"🍵", lb:"Sıcak çay", x:68, y:84, drag:true, look:"Yeni demlenmiş."},
      {id:"gubre", em:"🧂", lb:"Tuz", x:86, y:66, drag:true, look:"Tuzluk."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="bardak>musluk"){ s.su=true; return {type:"progress", msg:"Bardağı doldurdun 💧", flash:"bardak"}; }
      if(k==="bardak>saksi"){ if(!s.su) return {msg:"Bardak boş!"}; s.sulandi=true; return {type:"progress", msg:"Toprağı suladın. Ama hâlâ karanlıkta... 🌑", flash:"saksi"}; }
      if(k==="saksi>pencere"){ if(!s.sulandi) return {msg:"Güneşe koydun ama toprağı kupkuru, daha çok soldu! ☀️🥀"}; s.done=true; return {type:"win", msg:"Su ve güneşi alınca çiçek dimdik oldu! 🌷"}; }
      if(k==="kola>saksi") return {msg:"Çiçeğe kola mı?! Şekerinden karıncalar geldi 🐜"};
      if(k==="cay>saksi") return {msg:"Sıcak çay köklerini haşlar! 😱"};
      if(k==="gubre>saksi") return {msg:"Toprağa tuz dökülmez, çiçek tamamen kurur!"};
      return null;
    }
  },
  {
    il: "Çanakkale",
    title: "Feribot kalkıyor! ⛴️",
    story: "Çanakkale'de feribota yetişmen lazım. Cüzdan arabada, torpido kilitli, gişede kuyruk var!",
    bg: "linear-gradient(180deg,#cfeeff 0%,#6cc0ef 100%)",
    hint: "Para cüzdanda, cüzdan kilitli torpidoda. Biletsiz görevli geçirmez. Martılara da dikkat!",
    win: "Torpidoyu açtın, bileti aldın, rampadan feribota geçtin. Boğaz'da çay keyfi seni bekliyor!",
    items: [
      {id:"feribot", em:"⛴️", lb:"Feribot", x:76, y:16, target:true, look:"Düüüt! Son anons."},
      {id:"gorevli", em:"🧑‍✈️", lb:"Rampa görevlisi", x:76, y:44, target:true, look:"\"Biletler lütfen!\""},
      {id:"gise", em:"🎫", lb:"Bilet gişesi", x:22, y:22, target:true, look:"Gişe memuru: \"Nakit ya da kart!\""},
      {id:"torpido", em:"🚗", lb:s=> s.acik ? "Torpido (açık)" : "Torpido (kilitli)", x:22, y:50, target:true, look:"Arabanın torpidosu."},
      {id:"anahtar", em:"🔑", lb:"Araba anahtarı", x:46, y:66, drag:true, look:"Anahtarlıkta küçük bir torpido anahtarı da var."},
      {id:"cuzdan", em:"👛", lb:"Cüzdan", x:22, y:74, drag:true, show:s=>s.acik && !s.bilet, look:"İçinde para var."},
      {id:"bilet", em:"🎟️", lb:"Feribot bileti", x:22, y:74, drag:true, show:s=>s.bilet, look:"Tek gidiş, araçlı."},
      {id:"simit", em:"🥯", lb:"Simit", x:70, y:76, drag:true, look:"Martılar buna bakıyor 👀"},
      {id:"kamera", em:"📷", lb:"Fotoğraf makinesi", x:46, y:86, drag:true, look:"Manzara için."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="anahtar>torpido"){ s.acik=true; return {type:"progress", msg:"Küçük anahtarla torpidoyu açtın, cüzdan orada! 👛", flash:"cuzdan"}; }
      if(k==="cuzdan>gise"){ s.bilet=true; return {type:"progress", msg:"Bileti aldın 🎟️", flash:"bilet"}; }
      if(k==="bilet>gorevli" || k==="bilet>feribot") return {type:"win", msg:"Görevli bileti okuttu: \"İyi yolculuklar!\" ⛴️"};
      if(k==="anahtar>gise") return {msg:"Gişe memuru: \"Anahtarla bilet satmıyoruz 😄\""};
      if(d==="simit") return {msg:"Simidi gösterdin, martı sürüsü üstüne çullandı! 🐦🐦🐦 Vakit kaybettin."};
      if(d==="kamera") return {msg:"Fotoğraf sonra! Feribot kaçıyor 📸"};
      if(t==="gorevli" || t==="feribot") return {msg:"\"Biletsiz geçiş yok!\""};
      if(t==="torpido") return {msg:"Torpido kilitli."};
      return null;
    }
  },
  {
    title: "Bayram sabahı telaşı! 🎉",
    story: "Bayram sabahı! Misafirler gelmek üzere: gömlek buruşuk, ayakkabılar tozlu, şeker tabağı boş!",
    bg: "linear-gradient(180deg,#fff0d4 0%,#ffc56b 55%,#ff8a5c 100%)",
    hint: "Üç iş var: ütü önce ısınmalı (fişe tak!), ayakkabıya boya, tabağa şeker. Hepsini bitirince misafirler gelir.",
    win: "Gömlek ütülü, ayakkabılar parlak, şeker tabağı dolu. Kapı çaldı: \"Bayramınız mübarek olsun!\" 🎉",
    items: [
      {id:"gomlek", em:"👔", lb:s=> s.utulu ? "Gömlek (ütülü ✔)" : "Gömlek (buruşuk)", x:18, y:20, target:true, look:"Kırış kırış!"},
      {id:"ayakkabi", em:"👞", lb:s=> s.boyali ? "Ayakkabı (parlak ✔)" : "Ayakkabı (tozlu)", x:50, y:20, target:true, look:"Toz içinde."},
      {id:"tabak", em:"🍽️", lb:s=> s.ikram ? "Şeker tabağı (dolu ✔)" : "Şeker tabağı (boş)", x:82, y:20, target:true, look:"Kristal tabak."},
      {id:"priz", em:"cz-priz", lb:"Priz", x:82, y:46, target:true, look:"Boş priz."},
      {id:"utu", em:"cz-utu", lb:s=> s.sicak ? "Ütü (sıcak)" : "Ütü (soğuk)", x:18, y:50, drag:true, look:s=> s.sicak ? "Buhar çıkıyor!" : "Fişi takılı değil, buz gibi."},
      {id:"boya", em:"🥫", lb:"Ayakkabı boyası", x:50, y:52, drag:true, look:"Fırçalı ayakkabı boyası."},
      {id:"seker", em:"🍬", lb:"Bayram şekeri", x:16, y:80, drag:true, look:"Akide ve lokum!"},
      {id:"fon", em:"cz-fon", lb:"Fön makinesi", x:62, y:80, drag:true, look:"Sıcak hava üfler."},
      {id:"tuz", em:"🧂", lb:"Tuz", x:40, y:86, drag:true, look:"Tuzluk."},
      {id:"top", em:"🏀", lb:"Top", x:86, y:86, drag:true, look:"Basket topu."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      const bitti=()=> s.utulu && s.boyali && s.ikram;
      const ok=(msg,fl)=> bitti() ? {type:"win", msg:"Ding dong! Misafirler geldi, her şey hazır! 🎉"} : {type:"progress", msg, flash:fl};
      if(k==="utu>priz"){ s.sicak=true; return {type:"progress", msg:"Ütünün fişini taktın, ısınıyor... fısss ♨️", flash:"utu"}; }
      if(k==="utu>gomlek"){ if(!s.sicak) return {msg:"Soğuk ütü kırışık açmaz! Önce fişe tak."}; s.utulu=true; return ok("Gömlek jilet gibi oldu 👔","gomlek"); }
      if(k==="boya>ayakkabi"){ s.boyali=true; return ok("Ayakkabılar ayna gibi parladı 👞✨","ayakkabi"); }
      if(k==="seker>tabak"){ s.ikram=true; return ok("Şeker tabağı doldu 🍬","tabak"); }
      if(k==="fon>gomlek") return {msg:"Fön kırışıklığı açmaz, gömlek dalgalandı sadece 😅"};
      if(k==="tuz>tabak") return {msg:"Misafire tuz mu ikram edeceksin?! 😂"};
      if(d==="top") return {msg:"Bayram sabahı top oynanmaz, önce hazırlık! 🏀"};
      if(k==="boya>gomlek") return {msg:"Gömleği boyadın!! 😱 Neyse ki yedeği varmış..."};
      return null;
    }
  }
];

// Yem eşyalar (yanıltıcı, işe yaramaz)
window.DECOYS = {
  0:[{em:"🧃",lb:"Meyve suyu",look:"Vişne suyu.",no:"Misafire çay yerine meyve suyu mu? Ayıp olur 😅"},{em:"🔦",lb:"El feneri",look:"Pilleri dolu.",no:"Ocak ışıkla yanmaz 🔦"}],
  1:[{em:"💳",lb:"Kredi kartı",look:"Babanın kartı.",no:"Şoför: \"Dolmuşta kart geçmez abi!\""},{em:"🍫",lb:"Çikolata",look:"Fındıklı çikolata.",no:"Çikolatayla bilet alınmaz 😄"}],
  2:[{em:"📺",lb:"Tablet",look:"Çizgi film açık.",no:"Ekran ışığı bebeği daha da uyandırdı!"},{em:"🧸",lb:"Ayıcık",look:"Pofuduk ayıcık.",no:"Ayıcığa sarıldı... ama gürültüden uyuyamıyor."}],
  3:[{em:"🪣",lb:"Kova",look:"Boş kova.",no:"Kova tepeye yetişmez, kayısılar yine uzakta."},{em:"🧤",lb:"Eldiven",look:"Bahçe eldiveni.",no:"Eldivenle ağaca tırmanılmaz 😅"}],
  4:[{em:"🗺️",lb:"Eski harita",look:"Başka bir şehrin haritası!",no:"Turist haritaya baktı: \"This is Ankara?!\" 😂"},{em:"🎒",lb:"Sırt çantası",look:"Senin çantan.",no:"Çanta yol tarif etmez."}],
  5:[{em:"🔨",lb:"Çekiç",look:"Ağır çekiç.",no:"Kavanoz kırılır, leblebiler cam olur! 😱"},{em:"🧊",lb:"Buz",look:"Buz küpleri.",no:"Soğuk kapağı daha da sıkıştırdı 🥶"}],
  6:[{em:"📱",lb:"Telefon",look:"Kumanda uygulaması yok.",no:"Telefonda kumanda uygulaması yüklü değil 📱"},{em:"🧲",lb:"Mıknatıs",look:"Buzdolabı magneti.",no:"Magnet kumanda bulmaz 😄"}],
  7:[{em:"📎",lb:"Ataç",look:"Küçük ataç.",no:"Ataç kurdeleyi tutmuyor, kaydı."},{em:"🩹",lb:"Yara bandı",look:"Çocuk yara bandı.",no:"Altını yara bandıyla mı takacaksın? 😂"}],
  8:[{em:"🍋",lb:"Limon kolonyası",look:"Bayram kolonyası!",no:"Kolonya güzel ama çocuklar şeker bekliyor 🍬"},{em:"🍞",lb:"Ekmek",look:"Taze ekmek.",no:"Bayramda çocuklara ekmek mi? 😄"}],
  9:[{em:"🖍️",lb:"Pastel boya",look:"Kırmızı pastel.",no:"Sınav pastel boyayla yazılmaz!"},{em:"🦷",lb:"Diş",look:"Eh... kendi dişin.",no:"Kalemi dişle yontmak mı?! 😬"}],
  10:[{em:"🧥",lb:"Mont",look:"Kalın mont.",no:"Mont seni korur, çamaşırları değil!"},{em:"🪭",lb:"Yelpaze",look:"Süslü yelpaze.",no:"Yelpazeyle bulut kovulmaz 😄"}],
  11:[{em:"💍",lb:"Yüzük",look:"Annenin yüzüğü!",no:"Annenin yüzüğünü pazarlıkta verme! 😱"},{em:"🎫",lb:"Piyango bileti",look:"Geçen haftanın bileti.",no:"Pazarcı: \"Bu bilet çıkmamış ki!\""}],
  12:[{em:"🎈",lb:"Balon",look:"Kırmızı balon.",no:"Kedi balonu görünce daha yukarı kaçtı 🙀"},{em:"📯",lb:"Düdük",look:"Hakem düdüğü.",no:"Düdükten korkan kedi daha da yukarı tırmandı!"}],
  13:[{em:"📻",lb:"Radyo",look:"Eski radyo.",no:"Radyo internet vermez 📻"},{em:"🔋",lb:"Powerbank",look:"Boş powerbank.",no:"Powerbank bomboş 🪫"}],
  14:[{em:"🧊",lb:"Buz kalıbı",look:"Buzlukta donmuş.",no:"Buz koyarsan şerbet donar, baklava hamurlaşır!"},{em:"🍴",lb:"Çatal",look:"Metal çatal.",no:"Çatal da ısındı, elin yandı! 🔥"}],
  15:[{em:"💧",lb:"Sıcak su",look:"Kaynar su.",no:"Kaynar su cama dökülmez, çatlar! 💥"},{em:"🔨",lb:"Çekiç",look:"Ağır çekiç.",no:"Camı kıracaksın! 😱"}],
  16:[{em:"🧹",lb:"Süpürge",look:"Süpürge.",no:"Halının altına süpürmek çözüm değil 😄"},{em:"🛋️",lb:"Minder",look:"Kabarık minder.",no:"Minderle kirli tabak saklanmaz!"}],
  17:[{em:"🎧",lb:"Kulaklık",look:"Kablosuz kulaklık.",no:"Kulaklık şarj etmez 🎧"},{em:"🗞️",lb:"Gazete",look:"Dünkü gazete.",no:"Gazetede yol tarifi yok ki!"}],
  18:[{em:"🪁",lb:"Uçurtma",look:"Rengarenk uçurtma.",no:"Uçurtma da rüzgârla uçtu gitti! 🪁"},{em:"🍦",lb:"Dondurma",look:"Erimek üzere.",no:"Dondurma şapkaya yetişmez 😅"}],
  19:[{em:"cz-fon",lb:"Fön",look:"Saç kurutma makinesi.",no:"Fön ateşi daha da harladı! 🔥"},{em:"🥤",lb:"Kola",look:"Buz gibi kola.",no:"Etli ekmeğe kola dökülmez! 😱"}],
  20:[{em:"🧗",lb:"Tırmanma ipi",look:"Kısa bir ip.",no:"8 kata tırmanmak?! Asla! 😱"},{em:"📞",lb:"Ev telefonu",look:"Hat kesik.",no:"Ev telefonu çalışmıyor."}],
  21:[{em:"⏰",lb:"Çalar saat",look:"Pili bitmiş.",no:"Saatin pili bitmiş, çalmıyor!"},{em:"🔔",lb:"Zil",look:"Bisiklet zili.",no:"Zil sesi çok cılız, kimse uyanmadı."}],
  22:[{em:"🧴",lb:"Böcek spreyi",look:"Kimyasal sprey.",no:"Piknikte yemeğe sprey sıkılmaz! 🤢"},{em:"🔥",lb:"Mangal maşası",look:"Maşa.",no:"Karıncaları tek tek toplamak? Bin tane var! 🐜"}],
  23:[{em:"🫒",lb:"Zeytinyağı",look:"Sızma zeytinyağı.",no:"İskender'e zeytinyağı?! Bursalılar küser 😱"},{em:"🥛",lb:"Ayran",look:"Köpüklü ayran.",no:"Ayran yanına içilir, üstüne dökülmez 😄"}],
  24:[{em:"📰",lb:"Gazete",look:"Kalın gazete.",no:"Gazete hemen ıslandı, dağıldı."},{em:"👢",lb:"Çizme",look:"Kısa yağmur çizmesi.",no:"Çizme ayağını korur ama yandan gelen su takımını ıslattı!"}],
  25:[{em:"🐟",lb:"Balık",look:"Taze balık.",no:"Kedi balığı kaptı... ve peyniri de! 😱"},{em:"🥛",lb:"Süt",look:"Bir kase süt.",no:"Kedi sütü içti, sonra yine peynire döndü 🧀"}]
};
