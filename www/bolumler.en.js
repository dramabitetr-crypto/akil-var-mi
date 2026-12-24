/* Akıl Var Mı? – İngilizce bölümler. ELLE DÜZENLEME: araclar/cevir.js üretir. */
window.LEVELS = [
  {
    title: "No tea, guest at the door! ☕",
    story: "A guest is at the door and there is no tea! The stove just won't light...",
    bg: "linear-gradient(180deg,#ffe7b8 0%,#ffd08a 100%)",
    hint: "Forget the stove. Something in this kitchen runs on electricity...",
    win: "You thought of the kettle, and your guest got a hot cup of tea!",
    items: [
      {id:"ocak", em:"cz-ocak", lb:"Stove", x:28, y:30, target:true, look:"You turn the knob... click click... no flame."},
      {id:"tup", em:"cz-tup", lb:"Gas bottle", x:12, y:66, target:true, look:"You lift the gas bottle. Light as a feather!"},
      {id:"priz", em:"cz-priz", lb:"Wall socket", x:86, y:22, target:true, look:"A socket on the wall. Nothing is plugged in."},
      {id:"demlik", em:"🫖", lb:"Teapot", x:58, y:34, drag:true, target:true, look:"The tea leaves are in the pot. All it needs is boiling water."},
      {id:"kibrit", em:"cz-kibrit", lb:"Matches", x:40, y:72, drag:true, look:"A box of matches with a few sticks left."},
      {id:"kettle", em:s=> s.hot ? "cz-isiticiS" : "cz-isitici", lb:s=> s.hot ? "Kettle ♨️ (boiled)" : "Kettle (unplugged)", x:76, y:70, drag:true, look:s=> s.hot ? "The water is bubbling hot!" : "There is water inside, but it isn't plugged in."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kettle>priz"){ if(s.hot) return {type:"info", msg:"It has already boiled. Pour it into the teapot!"}; s.hot=true; return {type:"progress", msg:"You plug it in... Bubble bubble! The water is boiling ♨️", flash:"kettle"}; }
      if(k==="kettle>demlik") return s.hot ? {type:"win", msg:"Boiling water into the pot! The tea is ready ☕"} : {msg:"The water is ice cold! You need to boil it first."};
      if(k==="demlik>ocak") return {msg:"You put the teapot on the stove... but the stove won't light! 🤔"};
      if(k==="kibrit>ocak") return {msg:"You strike a match... no gas is coming. Maybe check the gas bottle?"};
      if(k==="kibrit>tup") return {msg:"A match near the gas bottle?! 😱 Never! Besides, it's empty."};
      if(k==="demlik>priz") return {msg:"Are you going to plug in a teapot? 😂"};
      if(k==="kettle>ocak") return {msg:"An electric kettle doesn't heat up on a stove 😅"};
      if(t==="tup") return {msg:"You shake the bottle... totally empty. You are out of gas!"};
      return null;
    }
  },
  {
    title: "No small change! 🚐",
    story: "You are late for school. All you have is one big 200 bill, and the driver wants coins!",
    bg: "linear-gradient(180deg,#bfe6ff 0%,#8fd0ff 100%)",
    hint: "The driver can't break it... So who at the stop would gladly give you change? You are hungry anyway 😉",
    win: "You bought a simit, got change and caught the minibus. Full belly, right on time!",
    items: [
      {id:"sofor", em:"🧔", lb:"Driver", x:22, y:28, target:true, look:"\"Coins please! I can't break a 200!\""},
      {id:"teyze", em:"👵", lb:"Old lady", x:74, y:26, target:true, look:"She is digging through her bag, looking for her glasses."},
      {id:"simitci", em:"🧑‍🍳", lb:"Simit seller", x:78, y:66, target:true, look:"\"Fresh simit! Nice and warm!\""},
      {id:"para", em:"💵", lb:"200 bill", x:30, y:72, drag:true, show:s=>!s.bozuk, look:"One big 200 bill. Nobody can break it."},
      {id:"bozuk", em:"🪙", lb:"Coins", x:30, y:72, drag:true, show:s=>s.bozuk, look:"Jingling coins!"},
      {id:"simit", em:"🥯", lb:"Simit", x:52, y:80, drag:true, show:s=>s.bozuk, look:"A lovely sesame bread ring."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="para>sofor") return {msg:"Driver: \"I told you, I can't break it! Coins please!\""};
      if(k==="para>teyze") return {msg:"Old lady: \"Sorry dear, I'm waiting for my pension too\" 😄"};
      if(k==="para>simitci"){ s.bozuk=true; return {type:"progress", msg:"You bought a simit and the seller gave you change! 🥯🪙", flash:"bozuk"}; }
      if(k==="bozuk>sofor") return {type:"win", msg:"Driver: \"Thanks! Hop on!\" 🚐"};
      if(k==="simit>sofor") return {msg:"The driver took the simit and said thanks... but he still wants the fare 😂"};
      if(k==="simit>teyze") return {msg:"The old lady was so happy, she blessed you 🤲 But you still need the fare."};
      if(k==="bozuk>teyze") return {msg:"Giving money to the old lady? Even she is surprised 😅"};
      if(k==="bozuk>simitci") return {msg:"Seller: \"Another simit? I think you're full!\""};
      return null;
    }
  },
  {
    title: "The baby won't sleep! 👶",
    story: "The baby just won't fall asleep and mom is exhausted. Help her!",
    bg: "linear-gradient(180deg,#e2d6ff 0%,#c8b5ff 100%)",
    hint: "Before you give the baby anything, listen: this room is very noisy...",
    win: "You found the source of the noise, and the lullaby did the rest. Mom is so grateful!",
    items: [
      {id:"bebek", em:s=> s.done ? "😴" : "👶", lb:"Baby", x:30, y:32, target:true, look:"Eyes wide open, listening to everything."},
      {id:"amca", em:"👴", lb:s=> s.quiet ? "Uncle (with earphones)" : "Uncle (watching a match on his phone)", x:76, y:30, target:true, look:s=> s.quiet ? "Uncle is happily watching with his earphones in." : "He is watching match highlights at full volume! 📢 GOOOAL!"},
      {id:"biberon", em:"🍼", lb:"Baby bottle", x:14, y:72, drag:true, look:"A bottle of warm milk."},
      {id:"oyuncak", em:"🪇", lb:"Rattle", x:36, y:78, drag:true, look:"A jingly rattle."},
      {id:"ninni", em:"🎵", lb:"Lullaby", x:60, y:76, drag:true, look:"\"Hush little baby...\""},
      {id:"kulak", em:"🎧", lb:"Earphones", x:86, y:72, drag:true, show:s=>!s.quiet, look:"Wireless earphones. Whose are they?"}
    ],
    waves:s=> s.quiet ? null : {x:88, y:14},
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="biberon>bebek") return {msg:"The tummy is full. The baby pushes the bottle away 🙅"};
      if(k==="oyuncak>bebek") return {msg:"The rattle made the baby even more awake! 😆"};
      if(k==="ninni>bebek"){ if(s.quiet){ s.done=true; return {type:"win", msg:"Hush little baby... and the baby is fast asleep 😴"}; } return {msg:"You sing, but all anyone can hear is \"GOOOAL!\" from uncle's phone!"}; }
      if(k==="kulak>amca"){ s.quiet=true; return {type:"progress", msg:"Uncle put on the earphones. Ahh, silence! 🤫", flash:"amca"}; }
      if(k==="kulak>bebek") return {msg:"Earphones for a baby? 😂 No way!"};
      if(k==="biberon>amca") return {msg:"Uncle gives the baby bottle a strange look 🤨"};
      if(k==="oyuncak>amca") return {msg:"Uncle shakes the rattle. Now it's even louder! 🙉"};
      if(k==="ninni>amca") return {msg:"Uncle didn't even hear the lullaby. He's watching the match."};
      return null;
    }
  },
  {
    il: "Malatya",
    title: "Apricot harvest! 🍑",
    story: "The apricots in grandpa's garden are ripe, but they are all at the top of the tree. Pick them without squashing any!",
    bg: "linear-gradient(180deg,#ffe9c7 0%,#ffc879 55%,#9fd67a 100%)",
    hint: "Here nobody picks apricots one by one. First they spread something under the tree...",
    win: "You did it like a real farmer: sheet first, then a good shake. Not a single apricot got squashed!",
    items: [
      {id:"agac", em:"🌳", lb:s=> s.done ? "Apricot tree 🍑🍑🍑" : "Apricot tree", x:50, y:30, target:true, look:"The branches are heavy with apricots, but they are all at the top."},
      {id:"serili", em:"cz-carsaf", lb:"Sheet on the ground", x:50, y:58, target:true, show:s=>s.serili, look:"A huge sheet is spread under the tree."},
      {id:"merdiven", em:"🪜", lb:"Ladder", x:13, y:40, drag:true, look:"An old ladder. One step is broken!"},
      {id:"sopa", em:"cz-sopa", lb:"Long stick", x:85, y:42, drag:true, look:"A long stick. It can reach the branches."},
      {id:"carsaf", em:"cz-carsaf", lb:"Bed sheet", x:20, y:78, drag:true, show:s=>!s.serili, look:"Mom's old bed sheet. It's huge!"},
      {id:"sepet", em:"🧺", lb:"Basket", x:78, y:78, drag:true, look:"A straw basket for the apricots."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="merdiven>agac") return {msg:"You lean the ladder on the tree... but the step is broken, you can't climb! 😬"};
      if(k==="sepet>agac") return {msg:"You hold up the basket, but it doesn't reach the top 😅"};
      if(k==="carsaf>agac"){ s.serili=true; return {type:"progress", msg:"You spread the sheet under the tree. Now what? 🤔", flash:"serili"}; }
      if(k==="sopa>agac" || k==="sopa>serili"){
        if(s.serili){ s.done=true; return {type:"win", msg:"You tap the branches... and apricots rain down onto the soft sheet! 🍑🍑🍑"}; }
        return {msg:"The apricots hit the ground and got squashed! 😱 Spread something first."};
      }
      if(k==="sepet>serili") return {msg:"The basket is ready, but the apricots have to come down first."};
      return null;
    }
  },
  {
    il: "Antalya",
    title: "A lost tourist! 🏖️",
    story: "A tourist asks you for the way to the beach, but you don't speak each other's language!",
    bg: "linear-gradient(180deg,#9ee3ff 0%,#5cc8f2 50%,#ffe3a1 100%)",
    hint: "The answer is right in front of you. And sometimes you can drag a person too 😉",
    win: "You solved it without a single word: you took the tourist to the sign!",
    items: [
      {id:"turist", em:"👱‍♀️", lb:"Tourist", x:30, y:32, drag:true, target:true, look:"\"Excuse me! Where is the beach?\" No map either."},
      {id:"tabela", em:"🪧", lb:"Sign", x:84, y:26, target:true, look:"The sign has an arrow and says \"BEACH 200 m\"."},
      {id:"sozluk", em:"📕", lb:"Dictionary", x:14, y:74, drag:true, look:"A pocket dictionary... a bit wet."},
      {id:"telefon", em:"📱", lb:"Phone", x:40, y:78, drag:true, look:"The screen is black. Battery 0% 🪫"},
      {id:"krem", em:"🧴", lb:"Sunscreen", x:66, y:76, drag:true, look:"High protection sunscreen."},
      {id:"dondurma", em:"🍦", lb:"Ice cream", x:88, y:66, drag:true, look:"An ice cream that is about to melt."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="turist>tabela") return {type:"win", msg:"The tourist saw the sign: \"Ooh, the beach! Thank you!\" 🏖️"};
      if(k==="sozluk>turist") return {msg:"You open the dictionary... the wet pages are stuck together! 📕💦"};
      if(k==="telefon>turist") return {msg:"You wanted to translate with your phone, but the battery is dead 🪫"};
      if(k==="krem>turist") return {msg:"The tourist thanked you and put on the sunscreen... but is still asking for the beach 😄"};
      if(k==="dondurma>turist") return {msg:"The tourist loves the ice cream! \"Thank you!\" But then again: \"Beach?\""};
      if(t==="tabela") return {msg:"No point in showing things to a sign. It needs a reader 😉"};
      return null;
    }
  },
  {
    il: "Çorum",
    title: "The jar won't open! 🫙",
    story: "You want to offer your guest the famous roasted chickpeas of Çorum, but the lid just won't budge!",
    bg: "linear-gradient(180deg,#fff1c9 0%,#f6d58a 100%)",
    hint: "Brains, not muscles! The lid needs a little air, or it needs to expand a bit...",
    win: "Brains, not muscles! You opened the lid and your guest got a taste of Çorum's finest.",
    items: [
      {id:"misafir", em:"🧓", lb:"Guest", x:76, y:28, target:true, look:"\"Oh, don't bother, dear,\" says the guest, eyes fixed on the chickpeas 😄"},
      {id:"musluk", em:"🚰", lb:"Hot water", x:18, y:26, target:true, look:"Hot water is running from the tap."},
      {id:"kavanoz", em:"🫙", lb:"Chickpea jar", x:46, y:44, drag:true, target:true, show:s=>!s.acik, look:"The lid is super tight. You tried to turn it, but it won't move!"},
      {id:"leblebi", em:"🥜", lb:"Roasted chickpeas", x:46, y:44, drag:true, show:s=>s.acik, look:"Crunchy, tasty roasted chickpeas!"},
      {id:"bicak", em:"🔪", lb:"Knife", x:14, y:76, drag:true, look:"A sharp kitchen knife."},
      {id:"eldiven", em:"🧤", lb:"Glove", x:40, y:80, drag:true, look:"A thick work glove."},
      {id:"kasik", em:"🥄", lb:"Spoon", x:68, y:76, drag:true, look:"A metal dessert spoon."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kasik>kavanoz"){ s.acik=true; return {type:"progress", msg:"You pry the edge of the lid with the spoon... \"Pop!\" Air gets in and it opens! 🎉", flash:"leblebi"}; }
      if(k==="kavanoz>musluk"){ s.acik=true; return {type:"progress", msg:"You hold the lid under hot water, the metal expands... It opens! 🎉", flash:"leblebi"}; }
      if(k==="bicak>kavanoz") return {msg:"With a knife? You'll cut your hand! 😱 Find something safer."};
      if(k==="eldiven>kavanoz") return {msg:"You grip it with the glove and twist... but the lid still won't turn 😤"};
      if(k==="kavanoz>misafir") return {msg:"The guest gives it a try too: \"No dear, this one won't open!\" 😅"};
      if(k==="leblebi>misafir") return {type:"win", msg:"Guest: \"Now that's what I call roasted chickpeas!\" 😋"};
      return null;
    }
  },
  {
    title: "The remote is gone! 📺",
    story: "The match starts in one minute, the TV is on another channel and the remote is nowhere to be seen!",
    bg: "linear-gradient(180deg,#ffd9d0 0%,#ffb6a3 100%)",
    hint: "Remotes always hide in the warmest, softest spot... But someone there has to get up first 🐾",
    win: "You got the cat up with some food and found the remote underneath. You didn't miss a minute of the match!",
    items: [
      {id:"tv", em:"📺", lb:s=> s.done ? "TV ⚽" : "TV (soap opera on)", x:50, y:20, target:true, look:"A cooking show is on. You need the sports channel!"},
      {id:"koltuk", em:"🛋️", lb:"Couch", x:22, y:48, target:true, look:"You check between the cushions: two coins and some chip crumbs."},
      {id:"kedi", em:"🐈", lb:s=> s.kalkti ? "Cat (eating)" : "Cat (won't get up)", x:76, y:48, target:true, look:s=> s.kalkti ? "Happily eating." : "Fast asleep. There seems to be something underneath... but the cat won't move!"},
      {id:"kumanda", em:"🎮", lb:"Remote", x:68, y:70, drag:true, show:s=>s.kalkti, look:"There's the remote! Nice and warm from the cat."},
      {id:"mama", em:"🥫", lb:"Cat food", x:16, y:80, drag:true, show:s=>!s.kalkti, look:"Tuna cat food. You can smell it everywhere."},
      {id:"yastik", em:"🧸", lb:"Toy", x:42, y:84, drag:true, look:"The cat's plush toy."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="mama>kedi"){ s.kalkti=true; return {type:"progress", msg:"You open the cat food... The cat is up in one jump! What's underneath? 👀", flash:"kumanda"}; }
      if(k==="kumanda>tv"){ s.done=true; return {type:"win", msg:"Channel changed: GOOOAL! Just in time ⚽"}; }
      if(k==="yastik>kedi") return {msg:"The cat gave the toy one tap and went back to sleep 😴"};
      if(k==="mama>tv") return {msg:"TVs don't eat cat food 😂"};
      if(k==="yastik>koltuk") return {msg:"You put the toy on the couch. Still no remote."};
      if(k==="mama>koltuk") return {msg:"You spilled cat food on the couch. Better not let mom see 😬"};
      if(t==="tv") return {msg:"The buttons on the TV are broken, you need the remote!"};
      return null;
    }
  },
  {
    title: "No pin at the wedding! 💍",
    story: "It's your turn to pin a gold coin on the bride's sash, but you have no pin.",
    bg: "linear-gradient(180deg,#ffe0ef 0%,#ffc2dd 100%)",
    hint: "Who always carries safety pins at a wedding? Make her happy first, then ask 😉",
    win: "You got a pin, attached the gold coin and pinned it on the sash. The whole hall applauded!",
    items: [
      {id:"gelin", em:"👰", lb:"Bride", x:34, y:28, target:true, look:"A row of gold coins is hanging from her sash."},
      {id:"damat", em:"🤵", lb:"Groom", x:58, y:28, target:true, look:"The groom is sweating with excitement."},
      {id:"teyze", em:"👵", lb:s=> s.igne ? "Auntie (happy)" : "Auntie (covered in pins)", x:84, y:34, target:true, look:"She has five safety pins on her collar! But she's a little upset: nobody has offered her any sweets."},
      {id:"altin", em:"🪙", lb:s=> s.igneli ? "Gold coin with pin" : "Gold coin", x:22, y:74, drag:true, target:true, look:"A shiny little gold coin."},
      {id:"lokum", em:"🍬", lb:"Turkish delight", x:50, y:80, drag:true, show:s=>!s.igne, look:"A plate of rose Turkish delight."},
      {id:"igne", em:"🧷", lb:"Safety pin", x:50, y:80, drag:true, show:s=>s.igne && !s.igneli, look:"A strong safety pin."},
      {id:"zarf", em:"✉️", lb:"Envelope", x:80, y:76, drag:true, look:"An envelope with money inside."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="lokum>teyze"){ s.igne=true; return {type:"progress", msg:"Auntie ate the sweets and smiled: \"Here dear, I have plenty of pins!\" 🧷", flash:"igne"}; }
      if(k==="igne>altin"){ s.igneli=true; return {type:"progress", msg:"You attached the pin to the gold coin. Now you can hang it! ✨", flash:"altin"}; }
      if(k==="altin>gelin"){ if(s.igneli) return {type:"win", msg:"You pinned the gold coin on the sash. \"How beautiful!\" everyone cheers 💍👏"}; return {msg:"You put the coin on the sash... clink! It fell to the floor 😱 You need a pin."}; }
      if(k==="altin>teyze") return {msg:"Auntie: \"Not me, dear, pin it on the bride!\" 😄"};
      if(k==="zarf>gelin") return {msg:"The bride took the envelope, but everyone is waiting for the gold and the line is getting impatient 😅"};
      if(k==="altin>damat") return {msg:"The groom's sash is full, the bride's is empty! 😄"};
      if(k==="lokum>gelin") return {msg:"The bride can't eat sweets now, it would ruin her makeup 💄"};
      if(k==="igne>gelin") return {msg:"Pinning an empty pin? 😂 Attach the gold coin first!"};
      return null;
    }
  },
  {
    title: "We ran out of candy! 🍬",
    story: "The doorbell rang: the kids of the street want their holiday candy. But the candy box is empty!",
    bg: "linear-gradient(180deg,#d6f5d6 0%,#a7e3a7 100%)",
    hint: "Grandma always hides the sweets where kids can't reach. If you can't reach either... step on something.",
    win: "You climbed the chair and found the hidden sweets. \"Happy holidays!\" shouted the happy kids.",
    items: [
      {id:"cocuk", em:"🧒", lb:"Kids", x:82, y:30, target:true, look:"\"Any caaandy?\" Their eyes are shining."},
      {id:"dolap", em:"🗄️", lb:s=> s.cikti ? "Cupboard (sweets on top!)" : "Tall cupboard", x:24, y:26, target:true, look:"The top shelf. You can't see what's up there and you can't reach it."},
      {id:"kutu", em:"📦", lb:"Candy box", x:52, y:46, drag:true, look:"Empty! Only candy wrappers left."},
      {id:"sandalye", em:"🪑", lb:"Chair", x:16, y:76, drag:true, show:s=>!s.cikti, look:"A sturdy kitchen chair."},
      {id:"lokum", em:"🍬", lb:"Box of sweets", x:24, y:52, drag:true, show:s=>s.cikti, look:"Grandma's hidden pistachio sweets!"},
      {id:"kolonya", em:"🧴", lb:"Cologne", x:48, y:80, drag:true, look:"Lemon cologne."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sandalye>dolap"){ s.cikti=true; return {type:"progress", msg:"You climb the chair... a hidden box of sweets on the top shelf! 🍬", flash:"lokum"}; }
      if(k==="lokum>cocuk") return {type:"win", msg:"The kids grabbed the sweets: \"Happy holidays!\" 🎉"};
      if(k==="kutu>cocuk") return {msg:"They opened the empty box... and their faces fell 😢"};
      if(k==="kolonya>cocuk") return {msg:"You poured cologne on their hands. They smell great... but \"Candy?\" they ask 😄"};
      if(k==="kutu>dolap") return {msg:"You put the box in the cupboard. It's still empty 😅"};
      if(t==="dolap") return {msg:"You can't reach the top shelf. You need to stand on something!"};
      return null;
    }
  },
  {
    title: "My pencil broke in the exam! ✏️",
    story: "The exam has started, your pencil tip broke and you have no sharpener. Talking is not allowed!",
    bg: "linear-gradient(180deg,#e0ecff 0%,#b9d3ff 100%)",
    hint: "Your friend next to you has a sharpener but is asleep. How do you wake someone up without talking?",
    win: "You quietly woke your friend up and borrowed the sharpener. You finished the exam in time!",
    items: [
      {id:"ogretmen", em:"👩‍🏫", lb:"Teacher", x:50, y:18, target:true, look:"\"NO talking during the exam!\" Eyes like a hawk."},
      {id:"arkadas", em:s=> s.uyandi ? "🙂" : "😪", lb:s=> s.uyandi ? "Friend (awake)" : "Friend (dozing off)", x:80, y:48, target:true, look:s=> s.uyandi ? "Your friend hands you the sharpener." : "Dozing at the desk. There is a sharpener in that pencil case!"},
      {id:"kalem", em:"✏️", lb:s=> s.done ? "Pencil (sharp)" : "Pencil (broken tip)", x:24, y:50, target:true, look:"The tip is broken. It doesn't write."},
      {id:"cetvel", em:"📏", lb:"Ruler", x:16, y:80, drag:true, look:"A 30 cm plastic ruler."},
      {id:"silgi", em:"🧽", lb:"Eraser", x:42, y:82, drag:true, look:"A soft eraser."},
      {id:"tiras", em:"🔺", lb:"Sharpener", x:66, y:76, drag:true, show:s=>s.uyandi, look:"Your friend's sharpener."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="cetvel>arkadas"){ s.uyandi=true; return {type:"progress", msg:"You gently poke with the ruler. Your friend wakes up and quietly hands you the sharpener 🤫", flash:"tiras"}; }
      if(k==="tiras>kalem"){ s.done=true; return {type:"win", msg:"The pencil is nice and sharp! Back to the exam ✏️"}; }
      if(k==="silgi>arkadas") return {msg:"You throw the eraser, it bounces softly off your friend's head... still asleep 😴"};
      if(t==="ogretmen") return {msg:"Teacher: \"Sit down! No standing up during the exam!\" 😠"};
      if(k==="silgi>kalem") return {msg:"An eraser won't fix a pencil tip 😅"};
      if(k==="cetvel>kalem") return {msg:"Sharpening a pencil with a ruler? 😂"};
      return null;
    }
  },
  {
    il: "Trabzon",
    title: "Black Sea rain is coming! ☔",
    story: "The laundry is on the line and thunder is rolling. By the Black Sea, rain starts within a minute!",
    bg: "linear-gradient(180deg,#c9d6df 0%,#9fb4c4 60%,#7fbf7f 100%)",
    hint: "Look at the basket: is it full? Find a place to empty it first.",
    win: "You emptied the basket and gathered the laundry. When the rain started, everything was inside!",
    items: [
      {id:"ip", em:"👕", lb:"Clothesline", x:50, y:24, target:true, look:"Shirts, towels and socks on the line..."},
      {id:"masa", em:"cz-masa", lb:s=> s.bos ? "Table (hazelnuts on it 🌰)" : "Garden table", x:20, y:52, target:true, look:s=> s.bos ? "The hazelnuts are on the table, dry and safe." : "An empty wooden table."},
      {id:"bulut", em:"⛈️", lb:"Dark cloud", x:84, y:14, target:true, look:"Rumble rumble! It's about to pour."},
      {id:"sepet", em:"🧺", lb:s=> s.bos ? "Basket (empty)" : "Basket (full of hazelnuts)", x:74, y:60, drag:true, look:s=> s.bos ? "An empty basket, ready to go." : "Full of hazelnuts to the brim!"},
      {id:"semsiye", em:"🌂", lb:"Umbrella", x:20, y:82, drag:true, look:"An umbrella with broken ribs."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sepet>masa"){ if(s.bos) return {type:"info", msg:"The basket is already empty. Now the laundry!"}; s.bos=true; return {type:"progress", msg:"You emptied the hazelnuts onto the table. The basket is ready! 🧺", flash:"sepet"}; }
      if(k==="sepet>ip"){ if(s.bos) return {type:"win", msg:"You filled the basket with the laundry and ran inside. That very second, it poured! ☔"}; return {msg:"The basket is full of hazelnuts! Where will the laundry go? 🌰"}; }
      if(k==="semsiye>ip") return {msg:"You open the umbrella... the wind turns it inside out! 🌂💨"};
      if(k==="semsiye>bulut") return {msg:"Opening an umbrella at a cloud? 😂"};
      if(k==="sepet>bulut") return {msg:"You can't put a cloud in a basket 😄"};
      return null;
    }
  },
  {
    il: "Kayseri",
    title: "100 short at the market! 🧺",
    story: "You are buying ingredients for dumplings. The seller wants 600, but you only have 500.",
    bg: "linear-gradient(180deg,#fff0d6 0%,#ffd9a0 100%)",
    hint: "If you can't bargain, find someone who can. In Kayseri that's easy 😉 Some people can be dragged too.",
    win: "The local uncle did the bargaining and you agreed on 500. Dumplings tonight!",
    items: [
      {id:"satici", em:"🧑‍🌾", lb:s=> s.indirim ? "Seller (said 500)" : "Seller (600)", x:30, y:30, target:true, look:s=> s.indirim ? "\"Alright, 500 it is. Enjoy!\"" : "\"600, final price! Not a penny less!\""},
      {id:"dayi", em:"👴", lb:"Local uncle", x:80, y:30, drag:true, target:true, look:"Everybody at the market knows him. \"I know how this works, kid,\" he says."},
      {id:"para", em:"💵", lb:"500 in cash", x:22, y:78, drag:true, look:"Five 100 bills. You are 100 short!"},
      {id:"kumbara", em:"🐷", lb:"Piggy bank", x:50, y:80, drag:true, look:"Your little sibling's piggy bank... you can't take that!"},
      {id:"telefon", em:"📱", lb:"Phone", x:80, y:76, drag:true, look:"There's no money in the bank, and you left your card at home."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="dayi>satici"){ s.indirim=true; return {type:"progress", msg:"Uncle bargained with the seller for three minutes: \"Come on, 500, and we both smile!\" 🤝", flash:"satici"}; }
      if(k==="para>satici"){ if(s.indirim) return {type:"win", msg:"You paid 500 and got the ingredients. Dumplings for dinner! 🥟"}; return {msg:"Seller: \"You're 100 short! I said 600!\" 😤"}; }
      if(k==="kumbara>satici") return {msg:"Paying with your sibling's piggy bank?! Shame! 😱"};
      if(k==="telefon>satici") return {msg:"Seller: \"No cards, my friend. Cash only!\""};
      if(k==="para>dayi") return {msg:"Uncle: \"Keep your money, kid. You need brains, not cash!\" 😄"};
      return null;
    }
  },
  {
    title: "Cat stuck in a tree! 🐱",
    story: "A street cat climbed a tree and can't get down. It's meowing, but nobody can reach it!",
    bg: "linear-gradient(180deg,#d8f3ff 0%,#a9e2ff 55%,#9bd68a 100%)",
    hint: "Don't go to the cat, let the cat come to you. It has a very good nose...",
    win: "The cat smelled the food and came down by itself. And nobody fell off a ladder!",
    items: [
      {id:"agac", em:"🌳", lb:s=> s.done ? "Tree (empty)" : "Tree (cat on top)", x:50, y:28, target:true, look:"A tiny cat at the top: \"Meoooow!\""},
      {id:"merdiven", em:"🪜", lb:"Short ladder", x:14, y:50, drag:true, look:"A short ladder. It doesn't even reach halfway."},
      {id:"sandalye", em:"🪑", lb:"Chair", x:86, y:52, drag:true, look:"A plastic chair."},
      {id:"mama", em:"🐟", lb:"Fish cat food", x:22, y:82, drag:true, look:"Tuna cat food. It smells very strong."},
      {id:"top", em:"🧶", lb:"Ball of yarn", x:56, y:82, drag:true, look:"A red ball of yarn."},
      {id:"kopek", em:"🐕", lb:"Street dog", x:84, y:80, drag:true, look:"Wagging its tail and staring at the cat."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="mama>agac"){ s.done=true; return {type:"win", msg:"You put the food under the tree. The cat smelled it and tiptoed down! 🐟🐱"}; }
      if(k==="merdiven>agac") return {msg:"You lean the ladder on the tree. It doesn't even reach halfway 😅"};
      if(k==="sandalye>agac") return {msg:"You climb the chair... now it looks even farther away 😂"};
      if(k==="top>agac") return {msg:"You threw the yarn up and it got stuck on a branch. The cat is watching but won't come down 🧶"};
      if(k==="kopek>agac") return {msg:"The dog barked and the cat climbed even higher! 🙀"};
      return null;
    }
  },
  {
    title: "No internet, homework due tomorrow! 📶",
    story: "You must send your homework before midnight, but the lights on the router are off!",
    bg: "linear-gradient(180deg,#e9e4ff 0%,#cfc4ff 100%)",
    hint: "If the router is off, is it plugged in? If it isn't... why is the socket taken?",
    win: "You put the vacuum cleaner away and plugged in the router. Lights on, homework sent!",
    items: [
      {id:"modem", em:"cz-modem", lb:s=> s.done ? "Router (lights on)" : "Router (lights off)", x:24, y:28, target:true, look:"Not a single light is on. The plug is dangling."},
      {id:"priz", em:"cz-priz", lb:s=> s.bosPriz ? "Socket (free)" : "Socket (vacuum plugged in)", x:76, y:24, target:true, look:s=> s.bosPriz ? "The socket is free." : "There is only one socket and the vacuum cleaner is plugged into it!"},
      {id:"supurge", em:"cz-esupurge", lb:"Vacuum cleaner", x:76, y:58, drag:true, show:s=>!s.bosPriz, look:"Mom was cleaning and left it plugged in."},
      {id:"dolap", em:"🚪", lb:"Closet", x:46, y:58, target:true, look:"The cleaning closet. This is where the vacuum belongs."},
      {id:"fis", em:"🔌", lb:"Router plug", x:20, y:78, drag:true, look:"The router's power adapter."},
      {id:"telefon", em:"📱", lb:"Phone", x:52, y:84, drag:true, look:"Your mobile data ran out: \"Your plan has expired\" 😩"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="supurge>dolap"){ s.bosPriz=true; return {type:"progress", msg:"You unplugged the vacuum and put it in the closet. The socket is free! 🔌", flash:"priz"}; }
      if(k==="fis>priz"){ if(s.bosPriz){ s.done=true; return {type:"win", msg:"The router is on, the lights are green! Homework sent ✅"}; } return {msg:"The socket is taken! The vacuum is plugged in 🧹"}; }
      if(k==="telefon>modem") return {msg:"You hold the phone close to the router... nothing changes 😅"};
      if(k==="fis>modem") return {msg:"This end is already in the router. The other end goes into the socket!"};
      if(k==="supurge>priz") return {msg:"The vacuum is already plugged in. You need to put it away."};
      if(k==="supurge>modem") return {msg:"You can't run a router with a vacuum cleaner 😂"};
      return null;
    }
  },
  {
    il: "Gaziantep",
    title: "The baklava tray is hot! 🥮",
    story: "The guests are at the table and the baklava is fresh out of the oven. You need to carry the tray to them!",
    bg: "linear-gradient(180deg,#fff3d1 0%,#ffd98a 100%)",
    hint: "You don't touch a hot tray with bare hands. Something in the kitchen protects your hands.",
    win: "You carried the tray with oven gloves. The guests: \"Nothing beats baklava from Antep!\"",
    items: [
      {id:"tepsi", em:"🥮", lb:s=> s.tutuldu ? "Baklava tray (in your hands)" : "Baklava tray (very hot!)", x:26, y:34, drag:true, target:true, look:"Fresh out of the oven and sizzling! Touch it and you'll get burned."},
      {id:"masa", em:"cz-masaY", lb:"Dinner table", x:76, y:34, target:true, look:"The guests are waiting, forks in hand."},
      {id:"eldiven", em:"🧤", lb:"Oven gloves", x:18, y:80, drag:true, show:s=>!s.tutuldu, look:"Thick oven gloves."},
      {id:"pecete", em:"🧻", lb:"Napkin", x:46, y:82, drag:true, look:"A thin paper napkin."},
      {id:"buz", em:"🧊", lb:"Ice", x:74, y:80, drag:true, look:"Ice from the freezer."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="eldiven>tepsi"){ s.tutuldu=true; return {type:"progress", msg:"You put on the gloves and hold the tray safely 🧤", flash:"tepsi"}; }
      if(k==="tepsi>masa"){ if(s.tutuldu) return {type:"win", msg:"The tray is on the table! The syrup is shining and the guests love it 😋"}; return {msg:"Ouch! You burned your hand 🔥 Not with bare hands!"}; }
      if(k==="pecete>tepsi") return {msg:"The napkin is too thin, the heat gets through! Ouch 🔥"};
      if(k==="buz>tepsi") return {msg:"You put ice on the baklava... the syrup turned into water! 😱"};
      return null;
    }
  },
  {
    il: "Erzurum",
    title: "The windshield is frozen! ❄️",
    story: "It's -20 °C in the morning. You have to go to work, but the windshield is covered in ice and you can't see a thing!",
    bg: "linear-gradient(180deg,#eaf6ff 0%,#c4e4ff 100%)",
    hint: "Hot water could crack the glass! There's something hard and flat in your wallet, just like a scraper...",
    win: "You scraped off the ice with an old card. The glass is clean, nothing broke, and you got to work on time!",
    items: [
      {id:"cam", em:"🚗", lb:s=> s.done ? "Windshield (clean)" : "Windshield (icy)", x:50, y:30, target:true, look:"A thick layer of ice. You can't see anything."},
      {id:"su", em:"cz-kaynar", lb:"Boiling water", x:16, y:62, drag:true, look:"Boiling water in the kettle."},
      {id:"cekic", em:"🔨", lb:"Hammer", x:84, y:62, drag:true, look:"A heavy hammer."},
      {id:"kart", em:"💳", lb:"Old card", x:30, y:84, drag:true, look:"An old, expired card. Hard, with a straight edge."},
      {id:"fon", em:"cz-fon", lb:"Hair dryer", x:70, y:84, drag:true, look:"The cord is one meter long. The socket is inside the house."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kart>cam"){ s.done=true; return {type:"win", msg:"You scrape the ice off with the edge of the card... crystal clear! ❄️➡️✨"}; }
      if(k==="su>cam") return {msg:"Stop! Boiling water on icy glass can crack it! 😱"};
      if(k==="cekic>cam") return {msg:"With a hammer?! You'll break the glass! 😱"};
      if(k==="fon>cam") return {msg:"The cord is too short, the socket is inside the house 🔌"};
      return null;
    }
  },
  {
    title: "Mother-in-law is coming! 🍽️",
    story: "Your mother-in-law will be here in 5 minutes. The sink is full of dirty dishes and the kitchen is a mess!",
    bg: "linear-gradient(180deg,#e6f7ff 0%,#bfe6f5 100%)",
    hint: "You want to put the dirty plates in the dishwasher, but it's already full... Are those clean?",
    win: "Clean ones in the cupboard, dirty ones in the dishwasher. Mother-in-law: \"What a tidy home!\"",
    items: [
      {id:"makine", em:"cz-bulasik", lb:s=> s.bos ? "Dishwasher (empty)" : "Dishwasher (full)", x:24, y:28, target:true, look:s=> s.bos ? "Empty and ready." : "You open it: full of shiny CLEAN plates! Nobody has emptied it."},
      {id:"dolap", em:"🗄️", lb:"Plate cupboard", x:76, y:26, target:true, look:"The plate shelves are empty."},
      {id:"temiz", em:"🍽️", lb:"Clean plates", x:24, y:56, drag:true, show:s=>!s.bos, look:"Dry plates, fresh from the dishwasher."},
      {id:"kirli", em:"🥘", lb:"Dirty dishes", x:70, y:72, drag:true, look:"The sink is overflowing. Greasy pots and plates..."},
      {id:"sunger", em:"🧽", lb:"Sponge", x:30, y:84, drag:true, look:"A sponge. Washing by hand would take an hour!"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="temiz>dolap"){ s.bos=true; return {type:"progress", msg:"You put the clean plates in the cupboard. The dishwasher is empty! 👌", flash:"makine"}; }
      if(k==="kirli>makine"){ if(s.bos) return {type:"win", msg:"You loaded the dirty dishes and pressed the button. Ding dong: she's here! 🔔"}; return {msg:"The dishwasher is full! Take a look at what's inside 👀"}; }
      if(k==="kirli>dolap") return {msg:"Dirty plates in the cupboard?! If she sees that... 😱"};
      if(k==="sunger>kirli") return {msg:"You start washing by hand... you'll never finish in 5 minutes! ⏰"};
      if(k==="temiz>makine") return {msg:"The clean ones are already in the dishwasher 😅"};
      return null;
    }
  },
  {
    title: "1% battery and no idea where to go! 🔋",
    story: "You are on a bus to a place you've never been. Your phone is about to die and you don't know where to get off!",
    bg: "linear-gradient(180deg,#fff3c4 0%,#ffe08a 100%)",
    hint: "Look at the back of the seats on the bus. Cable goes there, then phone goes on the cable...",
    win: "You found the USB port behind the seat, charged your phone and didn't miss your stop!",
    items: [
      {id:"telefon", em:"📱", lb:"Phone (1%)", x:24, y:30, drag:true, look:"The screen is red: 1% battery! 🪫"},
      {id:"usb", em:"cz-priz", lb:s=> s.takili ? "Seat USB (cable in)" : "Back of the seat", x:72, y:30, target:true, look:s=> s.takili ? "The cable is in and the light is on." : "There is a small USB port on the back of the front seat!"},
      {id:"powerbank", em:"🔋", lb:"Power bank", x:18, y:74, drag:true, look:"The indicator shows no lights. You forgot to charge it yesterday."},
      {id:"kablo", em:"cz-kabloB", lb:"Charging cable", x:48, y:80, drag:true, show:s=>!s.takili, look:"A cable from your bag. But no adapter."},
      {id:"sofor", em:"🧔", lb:"Driver", x:82, y:72, target:true, look:"\"My friend, I drive the bus, I don't charge phones!\""}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kablo>usb"){ s.takili=true; return {type:"progress", msg:"You plug the cable into the seat's USB port. The light is on! ⚡", flash:"usb"}; }
      if(k==="telefon>usb"){ if(s.takili) return {type:"win", msg:"You connect the phone: it's charging! You found your stop on the map too 🗺️"}; return {msg:"Are you going to push the phone in there? 😂 You need a cable!"}; }
      if(k==="powerbank>telefon") return {msg:"The power bank is empty too 😩"};
      if(k==="kablo>telefon") return {msg:"You plug the cable into the phone. The other end is just dangling 😅"};
      if(k==="telefon>sofor"||k==="kablo>sofor") return {msg:"Driver: \"No socket up here, look in the back!\""};
      return null;
    }
  },
  {
    il: "İzmir",
    title: "The hat flew away! 🎩",
    story: "A sea breeze blew grandpa's hat to the end of the pier. It's about to fall into the sea!",
    bg: "linear-gradient(180deg,#bfe9ff 0%,#7fd0f5 55%,#4aa8d8 100%)",
    hint: "You can't reach the hat, but the thing in the fisherman's hand can...",
    win: "You hooked the hat with the fisherman's rod. Grandpa: \"Well done! I've had that hat for 40 years!\"",
    items: [
      {id:"sapka", em:"🎩", lb:"Hat (at the end of the pier)", x:80, y:46, target:true, look:"Swaying in the wind, it could fall into the sea any second!"},
      {id:"dede", em:"👴", lb:"Grandpa", x:20, y:28, target:true, look:"\"My hat! Your late grandma bought it for me!\""},
      {id:"olta", em:"🎣", lb:"Fisherman's rod", x:50, y:24, drag:true, look:"The fisherman: \"Here kid, use mine!\" A long fishing rod."},
      {id:"kopek", em:"🐕", lb:"Dog", x:22, y:76, drag:true, look:"A street dog wagging its tail."},
      {id:"simit", em:"🥯", lb:"Gevrek", x:50, y:82, drag:true, look:"In İzmir, this is what they call a simit!"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="olta>sapka") return {type:"win", msg:"You stretch out the rod and the hook catches the hat. Saved! 🎣🎩"};
      if(k==="kopek>sapka") return {msg:"The dog barked and the hat slid even closer to the edge! 😱"};
      if(k==="simit>sapka") return {msg:"You threw the gevrek, the seagulls came and the hat wobbled! 🕊️"};
      if(k==="simit>dede") return {msg:"Grandpa ate the gevrek, but his eyes are still on the hat 😄"};
      if(k==="olta>dede") return {msg:"Grandpa: \"Is this really the time to go fishing, kid?\""};
      return null;
    }
  },
  {
    il: "Konya",
    title: "The meat bread is burning! 🔥",
    story: "The meat bread is done in the stone oven and the edges are turning black. But the handle of the oven shovel is broken!",
    bg: "linear-gradient(180deg,#ffe2c4 0%,#ffbf87 100%)",
    hint: "You can't reach with a broken shovel. There's something long in the garden. Join the two!",
    win: "You tied a long pole to the shovel and got the bread out just in time. One meter of Konya meat bread on the table!",
    items: [
      {id:"firin", em:"🔥", lb:"Stone oven (very deep)", x:30, y:30, target:true, look:"The bread is at the very back! The edges are turning black."},
      {id:"kurek", em:s=> s.sapli ? "cz-firinK" : "cz-firinKK", lb:s=> s.sapli ? "Oven shovel (long handle)" : "Oven shovel (broken handle)", x:22, y:72, drag:true, target:true, look:s=> s.sapli ? "Now it reaches the back of the oven!" : "The handle snapped in half. It doesn't reach the back."},
      {id:"sopa", em:"cz-sopa", lb:"Long pole", x:76, y:30, drag:true, show:s=>!s.sopaK, look:"A long pole standing in the garden."},
      {id:"eldiven", em:"🧤", lb:"Oven gloves", x:52, y:80, drag:true, look:"A thick glove. But the oven is very deep!"},
      {id:"ip", em:"🪢", lb:"Strong rope", x:80, y:76, drag:true, show:s=>!s.ipK, look:"A thick piece of rope."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sopa>kurek"||k==="ip>kurek"){ s[d+"K"]=true; if(s.sopaK && s.ipK){ s.sapli=true; return {type:"progress", msg:"You tie the pole tightly to the shovel with the rope. One shovel with a long handle, ready! 💪", flash:"kurek"}; } return {type:"progress", msg: d==="sopa" ? "You hold the pole next to the shovel... but something has to keep them together!" : "You wrap the rope around the shovel. Now you need something long to tie to it."}; }
      if(k==="kurek>firin"){ if(s.sapli) return {type:"win", msg:"You reach all the way in with the long shovel, and the bread is out! 😋"}; return {msg:"The broken shovel doesn't reach the back, you'll burn your hand! 🔥"}; }
      if(k==="eldiven>firin") return {msg:"You reach in with the glove... your arm is too short, the oven is too deep! 😬"};
      if(k==="sopa>firin") return {msg:"You poke it with the pole and the bread slides even deeper! 😱"};
      return null;
    }
  },
  {
    title: "Elevator broken, 8th floor! 🏢",
    story: "You have huge shopping bags, you live on the 8th floor, and the elevator says \"OUT OF ORDER\"!",
    bg: "linear-gradient(180deg,#e8e8f0 0%,#c9c9da 100%)",
    hint: "In old apartment buildings, moms lower something from the balcony... Call your mom first!",
    win: "Mom lowered the basket from the balcony, you put the bags in and she pulled them up. No stairs with heavy bags!",
    items: [
      {id:"anne", em:"👩", lb:s=> s.sepet ? "Mom (lowered the basket)" : "Mom (8th floor balcony)", x:74, y:14, target:true, look:"She is watering the flowers. Next to her: a straw basket with a rope!"},
      {id:"asansor", em:"🛗", lb:"Elevator (OUT OF ORDER)", x:22, y:32, target:true, look:"A note on the door: \"OUT OF ORDER. Repairs tomorrow.\""},
      {id:"merdiven", em:"🪜", lb:"Ladder", x:22, y:58, target:true, look:"8 floors... 160 steps!"},
      {id:"sepet", em:"🧺", lb:"Basket on a rope", x:74, y:58, target:true, show:s=>s.sepet, look:"The basket your mom lowered is waiting down here."},
      {id:"poset", em:"🛍️", lb:"Shopping bags", x:46, y:80, drag:true, look:"Potatoes, onions, watermelon... Heavy as rocks!"},
      {id:"islik", em:"📣", lb:"Call out", x:80, y:84, drag:true, show:s=>!s.sepet, look:"You can shout \"Mooooom!\""}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="islik>anne"){ s.sepet=true; return {type:"progress", msg:"\"Mooom!\" Mom got it and lowered the basket on a rope 🧺", flash:"sepet"}; }
      if(k==="poset>sepet") return {type:"win", msg:"You put the bags in the basket and mom pulled them up. You walked up with empty hands 😎"};
      if(k==="poset>asansor") return {msg:"You press the button... nothing happens. OUT OF ORDER 😩"};
      if(k==="poset>merdiven") return {msg:"You start climbing... by the 3rd floor you're out of breath 😮‍💨"};
      if(k==="poset>anne") return {msg:"Throwing bags up to the 8th floor?! 😂"};
      if(k==="islik>asansor") return {msg:"Shouting at the elevator won't help 😅"};
      return null;
    }
  },
  {
    title: "10 minutes to the early meal! 🥁",
    story: "It's Ramadan and everyone overslept! 10 minutes left to eat before dawn, and nobody can wake dad up.",
    bg: "linear-gradient(180deg,#1f2a5a 0%,#3b4a8a 100%)",
    hint: "In Ramadan, someone walks the streets at night to wake everybody up. Take him to the right place!",
    win: "The drummer played right under the window: BOOM BOOM! The whole house woke up in time for the meal.",
    items: [
      {id:"baba", em:"😴", lb:"Dad (sound asleep)", x:24, y:30, target:true, look:"Snoring... He can't hear a thing."},
      {id:"pencere", em:"🪟", lb:"Bedroom window", x:74, y:26, target:true, look:"The window faces the street."},
      {id:"davulcu", em:"🥁", lb:"Drummer", x:76, y:66, drag:true, look:"He walks the streets, singing \"Wake up, it's time to eat!\""},
      {id:"telefon", em:"📱", lb:"Dad's phone", x:18, y:66, drag:true, look:"The alarm is set, but the phone is on SILENT 🔕"},
      {id:"tencere", em:"🍲", lb:"Pot and spoon", x:50, y:86, drag:true, look:"Makes a clanging noise."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="davulcu>pencere") return {type:"win", msg:"BOOM BOOM BOOM! \"Wake up, it's time to eat!\" Dad jumped out of bed 😄"};
      if(k==="davulcu>baba") return {msg:"Bringing the drummer into the bedroom?! 😂 Let him play outside."};
      if(k==="telefon>baba") return {msg:"The alarm went off... but the phone is on silent 🔕"};
      if(k==="tencere>baba") return {msg:"Clang clang! Dad turned over and went back to sleep 😴"};
      if(k==="tencere>pencere") return {msg:"You banged the pot at the window and the neighbor got angry 😅"};
      return null;
    }
  },
  {
    title: "Ants at the picnic! 🐜",
    story: "The blanket is down and the food is ready... but a line of ants is marching towards it!",
    bg: "linear-gradient(180deg,#d9f5c6 0%,#a6dd85 100%)",
    hint: "Don't fight the ants! Show them a better place, farther away...",
    win: "You put sugar under the tree far away and the ants went there. Picnic saved, and nobody got squashed!",
    items: [
      {id:"ortu", em:"🧺", lb:"Picnic blanket", x:30, y:32, target:true, look:"Meatballs, bread, salad... Everything is ready."},
      {id:"karinca", em:"🐜", lb:"Line of ants", x:62, y:46, target:true, look:"Hundreds of ants are marching towards the blanket!"},
      {id:"agac", em:"🌳", lb:"Tree far away", x:84, y:20, target:true, look:"A shady tree, a bit farther away."},
      {id:"seker", em:"🍬", lb:"Sugar", x:20, y:78, drag:true, look:"Sugar cubes you brought for the tea."},
      {id:"terlik", em:"🩴", lb:"Slipper", x:50, y:82, drag:true, look:"A single slipper."},
      {id:"su", em:"💧", lb:"Water bottle", x:80, y:78, drag:true, look:"Ice cold water."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="seker>agac") return {type:"win", msg:"You put the sugar under the tree. The ants changed direction! 🐜➡️🌳"};
      if(k==="seker>ortu") return {msg:"Sugar on the blanket?! Now the ants are even faster 😱"};
      if(k==="seker>karinca") return {msg:"You put the sugar next to the ants and they all rushed there... but it's too close to the blanket!"};
      if(k==="terlik>karinca") return {msg:"A slipper?! There are too many of them, and it's not nice either 🙅"};
      if(k==="su>karinca") return {msg:"You poured the water. The blanket is wet and the ants keep coming 😩"};
      return null;
    }
  },
  {
    il: "Bursa",
    title: "Butter for the kebab! 🧈",
    story: "The customer is waiting for an İskender kebab and the chef says \"Pour the butter!\" But the butter is rock hard!",
    bg: "linear-gradient(180deg,#ffe9d6 0%,#ffc9a0 100%)",
    hint: "In Bursa, the butter is poured on sizzling hot. Heat it up first!",
    win: "You melted the butter on the stove and poured it on the kebab, sizzling. Customer: \"This is how you eat it in Bursa!\"",
    items: [
      {id:"iskender", em:"🍖", lb:"Kebab plate", x:70, y:30, target:true, look:"Meat, bread and tomato sauce are ready. What's missing: butter!"},
      {id:"ocak", em:"cz-ocakY", lb:"Stove", x:22, y:30, target:true, look:"The stove is on."},
      {id:"tereyag", em:"🧈", lb:s=> s.eridi ? "Melted butter (sizzling)" : "Butter (ice cold)", x:24, y:74, drag:true, look:s=> s.eridi ? "Bubbling and sizzling!" : "Fresh from the fridge, hard as a rock."},
      {id:"yogurt", em:"🥛", lb:"Yogurt", x:52, y:82, drag:true, look:"Creamy yogurt."},
      {id:"kasik", em:"🥄", lb:"Spoon", x:80, y:76, drag:true, look:"A big serving spoon."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tereyag>ocak"){ if(s.eridi) return {type:"info", msg:"It has already melted. Pour it now!"}; s.eridi=true; return {type:"progress", msg:"The butter melted on the stove, bubbling and sizzling! 🔥🧈", flash:"tereyag"}; }
      if(k==="tereyag>iskender"){ if(s.eridi) return {type:"win", msg:"TSSSS! Butter on the kebab. The customer loves it 😋"}; return {msg:"Cold butter just sits there in lumps 😅 Melt it first!"}; }
      if(k==="yogurt>iskender") return {msg:"There is already yogurt on the side. What's missing is butter!"};
      if(k==="kasik>tereyag") return {msg:"You scrape it with the spoon... rock hard, the spoon bent 😬"};
      if(k==="yogurt>ocak") return {msg:"Yogurt on the stove?! It curdled 😱"};
      return null;
    }
  },
  {
    title: "Puddle danger! 🌧️",
    story: "You are on your way to a job interview in your best suit. There's a huge puddle by the road and a car is coming fast!",
    bg: "linear-gradient(180deg,#cfd8e3 0%,#9fb1c6 100%)",
    hint: "The thing you use against rain also works against water from the side...",
    win: "You held the umbrella sideways like a shield and it took the whole splash. Spotless suit, great interview!",
    items: [
      {id:"araba", em:"🚙", lb:"Speeding car", x:20, y:30, target:true, look:"It's not slowing down! 3 seconds to the puddle!"},
      {id:"birikinti", em:"💦", lb:"Puddle", x:56, y:46, target:true, look:"A huge, muddy puddle."},
      {id:"semsiye", em:"☂️", lb:"Umbrella", x:20, y:78, drag:true, look:"A big, sturdy umbrella."},
      {id:"gazete", em:"📰", lb:"Newspaper", x:50, y:82, drag:true, look:"Today's newspaper."},
      {id:"canta", em:"💼", lb:"Briefcase", x:80, y:78, drag:true, look:"Your CV is inside. Don't let it get wet!"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="semsiye>birikinti") return {type:"win", msg:"You open the umbrella to the side: SPLASH! All the water hits the umbrella ☂️💦"};
      if(k==="semsiye>araba") return {msg:"Waving an umbrella at the car? The driver didn't even see you 😅"};
      if(k==="gazete>birikinti") return {msg:"The newspaper fell into the water and fell apart 📰💦"};
      if(k==="canta>birikinti") return {msg:"You used the briefcase as a shield... your CV is soaked! 😱"};
      if(t==="araba") return {msg:"You can't stop the car, protect yourself!"};
      return null;
    }
  },
  {
    il: "Van",
    title: "The cat wants breakfast! 🐈",
    story: "The famous Van breakfast is ready, but the Van cat is staring at the herb cheese, about to jump!",
    bg: "linear-gradient(180deg,#e9f4ff 0%,#bcdcff 100%)",
    hint: "Van cats are not like other cats: they love water! Something to keep it busy...",
    win: "You filled the tub with water and the Van cat got lost in play. Breakfast saved, cat happy!",
    items: [
      {id:"kahvalti", em:"🧀", lb:"Herb cheese", x:28, y:30, target:true, look:"Famous herb cheese from Van and other breakfast treats..."},
      {id:"kedi", em:"🐈", lb:"Van cat", x:74, y:30, target:true, look:"One blue eye, one green eye. Locked on the cheese!"},
      {id:"legen", em:s=> s.dolu ? "cz-legen" : "cz-legenB", lb:s=> s.dolu ? "Tub full of water" : "Empty tub", x:20, y:76, drag:true, look:s=> s.dolu ? "The tub is full of water!" : "A plastic tub."},
      {id:"musluk", em:"🚰", lb:"Tap", x:52, y:62, target:true, look:"Water is running from the tap."},
      {id:"yumak", em:"🧶", lb:"Ball of yarn", x:50, y:86, drag:true, look:"A red ball of yarn."},
      {id:"supurge", em:"🧹", lb:"Broom", x:84, y:78, drag:true, look:"A broom with a long handle."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="legen>musluk"){ if(s.dolu) return {type:"info", msg:"The tub is already full!"}; s.dolu=true; return {type:"progress", msg:"You filled the tub with water 💧 Now who could use this?", flash:"legen"}; }
      if(k==="legen>kedi"){ if(s.dolu) return {type:"win", msg:"The Van cat saw the water, forgot the cheese and is splashing around in the tub! 💦🐈"}; return {msg:"You showed the cat the empty tub... it curled up inside, but its eyes are still on the cheese 😄"}; }
      if(k==="yumak>kedi") return {msg:"It played with the yarn for 2 seconds. Eyes back on the cheese 🧀"};
      if(k==="supurge>kedi") return {msg:"Don't wave a broom at the cat! 🙀"};
      if(k==="legen>kahvalti") return {msg:"Covering breakfast with a tub? 😂"};
      return null;
    }
  },
  {
    title: "The light bulb burned out! 💡",
    story: "It's evening and the living room light went \"pop\". Grandma can't knit in the dark!",
    bg: "linear-gradient(180deg,#3d3566 0%,#6b5fa3 100%)",
    hint: "The spare bulb is locked up somewhere. To reach the lamp, stand on something sturdy. Not everything is sturdy!",
    win: "You opened the drawer, stepped on the stool and changed the bulb. Bright light, and grandma is knitting again!",
    items: [
      {id:"lamba", em:s=> s.done ? "cz-avize1" : "cz-avize0", lb:s=> s.done ? "Lamp (on!)" : "Ceiling lamp", x:50, y:14, target:true, look:"The bulb is black and burned out. And the ceiling is very high!"},
      {id:"cekmece", em:"🗄️", lb:s=> s.acik ? "Drawer (open)" : "Locked drawer", x:16, y:42, target:true, look:s=> s.acik ? "The spare bulb was in here!" : "Locked. It says 'Spare bulbs'."},
      {id:"kurulu", em:"🪑", lb:"Stool in place", x:50, y:44, target:true, show:s=>s.tabure, look:"The stool is right under the lamp, rock solid."},
      {id:"anahtar", em:"🔑", lb:"Small key", x:84, y:42, drag:true, look:"A tiny key. Looks like it fits a drawer."},
      {id:"ampul", em:"💡", lb:"Spare bulb", x:16, y:66, drag:true, show:s=>s.acik && !s.done, look:"A brand new light bulb."},
      {id:"tabure", em:"🪑", lb:"Stool", x:40, y:84, drag:true, show:s=>!s.tabure, look:"A low but sturdy stool."},
      {id:"sandalye", em:"💺", lb:"Old chair", x:64, y:68, drag:true, look:"One leg is wobbly... squeak squeak."},
      {id:"mum", em:"🕯️", lb:"Candle", x:86, y:84, drag:true, look:"A scented candle."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="anahtar>cekmece"){ if(s.acik) return {type:"info", msg:"The drawer is already open!"}; s.acik=true; return {type:"progress", msg:"Click! The drawer is open, and there's a spare bulb inside 💡", flash:"ampul"}; }
      if(k==="tabure>lamba"){ s.tabure=true; return {type:"progress", msg:"You put the stool right under the lamp. Rock solid! 🪑", flash:"kurulu"}; }
      if(k==="sandalye>lamba") return {msg:"The chair leg is wobbly! You'd fall 😬"};
      if(k==="ampul>lamba" || k==="ampul>kurulu"){ if(s.tabure){ s.done=true; return {type:"win", msg:"You step on the stool, turn the bulb... Let there be light! 💡"}; } return {msg:"The lamp is on the ceiling, you can't reach it! Stand on something."}; }
      if(k==="mum>lamba") return {msg:"Candlelight is romantic, but grandma can't see her knitting 🕯️"};
      if(t==="cekmece") return {msg:"The drawer is locked, this won't open it 🔒"};
      return null;
    }
  },
  {
    il: "Rize",
    title: "The tea truck is leaving! 🍃",
    story: "Fresh tea leaves have to go to the factory. The truck leaves in 5 minutes and you haven't even picked any!",
    bg: "linear-gradient(180deg,#c7f0c2 0%,#5fbf6a 100%)",
    hint: "In Rize, tea is picked with tea shears, not by hand. Put something down first so the leaves don't fall on the ground. And the driver takes nothing that hasn't been weighed!",
    win: "Basket down, leaves cut, weighed and on the truck in time. A true tea farmer!",
    items: [
      {id:"bahce", em:"🌿", lb:s=> s.sepet ? "Tea garden (basket ready)" : "Tea garden", x:28, y:24, target:true, look:"Bright green shoots, waiting to be picked!"},
      {id:"kamyon", em:"🚚", lb:"Factory truck", x:78, y:22, target:true, look:"The driver looks at his watch: \"Hurry up!\""},
      {id:"tarti", em:"⚖️", lb:"Scale", x:78, y:50, target:true, look:"A leaf scale. It shows how many kilos you picked."},
      {id:"sepet", em:"🧺", lb:"Empty basket", x:20, y:58, drag:true, show:s=>!s.sepet, look:"A tea basket you carry on your back."},
      {id:"dolu", em:"🧺", lb:s=> s.tartildi ? "Full basket (weighed ✔)" : "Full basket", x:20, y:58, drag:true, show:s=>s.dolu, look:"Full of fresh tea leaves to the brim!"},
      {id:"makas", em:"✂️", lb:"Tea shears", x:46, y:80, drag:true, look:"Big tea shears with a bag on top."},
      {id:"orak", em:"cz-orak", lb:"Sickle", x:16, y:84, drag:true, look:"A sharp, curved sickle."},
      {id:"semsiye", em:"☂️", lb:"Umbrella", x:76, y:80, drag:true, look:"Nobody goes out without an umbrella in Rize ☔"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sepet>bahce"){ s.sepet=true; return {type:"progress", msg:"You put the basket in the garden. Picking time! 🧺", flash:"bahce"}; }
      if(k==="makas>bahce"){ if(!s.sepet) return {msg:"You cut the leaves but they fell all over the ground! Put a basket down first 😩"}; if(s.dolu) return {type:"info", msg:"The basket is already full!"}; s.dolu=true; return {type:"progress", msg:"Snip snip! The basket is full of fresh leaves 🍃", flash:"dolu"}; }
      if(k==="orak>bahce") return {msg:"You don't cut tea with a sickle! You broke the branches 😱"};
      if(k==="dolu>tarti"){ s.tartildi=true; return {type:"progress", msg:"Scale: 18 kilos! You got your receipt ✔", flash:"dolu"}; }
      if(k==="dolu>kamyon"){ if(s.tartildi) return {type:"win", msg:"Driver: \"Well done, right on time!\" 🚚🍃"}; return {msg:"Driver: \"I don't take leaves that haven't been weighed! Scale first.\""}; }
      if(k==="semsiye>bahce") return {msg:"An umbrella to keep the tea dry? It loves the rain 😄"};
      return null;
    }
  },
  {
    title: "Writing on the cake! 🎂",
    story: "Mom's birthday cake is ready. You want to write \"Happy birthday\" with cream, but there's no piping bag!",
    bg: "linear-gradient(180deg,#ffe6f2 0%,#ffc2dc 100%)",
    hint: "No piping bag? Make one! Fill a plastic bag with cream and cut a tiny corner. Careful: the cream in the fridge hasn't been whipped yet.",
    win: "You whipped the cream, filled the bag, cut the corner and wrote the words. Mom couldn't hold back her tears! 🥹",
    items: [
      {id:"pasta", em:"🎂", lb:s=> s.done ? "Cake (with writing!)" : "Cake (no writing)", x:50, y:22, target:true, look:"Snow white, with room for writing."},
      {id:"mikser", em:"cz-mikser", lb:"Mixer", x:84, y:26, target:true, look:"Plugged in and working."},
      {id:"krema", em:"🥛", lb:s=> s.cirpildi ? "Whipped cream" : "Liquid cream", x:16, y:30, drag:true, show:s=>!s.dolu, look:s=> s.cirpildi ? "Stiff and just right!" : "Way too runny... you can't write with this."},
      {id:"poset", em:"cz-poset", lb:s=> (s.dolu ? "Bag of cream" : "Empty plastic bag") + (s.kesik ? " (corner cut)" : ""), x:30, y:62, drag:true, target:true, look:"A zip bag from the kitchen."},
      {id:"makas", em:"✂️", lb:"Scissors", x:62, y:60, drag:true, look:"Kitchen scissors."},
      {id:"ketcap", em:"cz-ketcap", lb:"Ketchup bottle", x:86, y:62, drag:true, look:"A squeezy ketchup bottle."},
      {id:"kalem", em:"🖊️", lb:"Pen", x:22, y:86, drag:true, look:"A blue pen."},
      {id:"macun", em:"🪥", lb:"Toothpaste", x:56, y:86, drag:true, look:"Mint toothpaste."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="krema>mikser"){ if(s.cirpildi) return {type:"info", msg:"Whip it any more and it turns into butter! That's enough 😄"}; s.cirpildi=true; return {type:"progress", msg:"Whirrrr! The cream is nice and stiff 🥛", flash:"krema"}; }
      if(k==="krema>poset"){ if(!s.cirpildi) return {msg:"You poured liquid cream into the bag. Cream everywhere! 😩 Whip it first."}; s.dolu=true; return {type:"progress", msg:"You filled the bag with cream 🛍️", flash:"poset"}; }
      if(k==="makas>poset"){ if(!s.dolu) return {msg:"No point in cutting an empty bag... fill it first, or the cream will run out of the hole!"}; s.kesik=true; return {type:"progress", msg:"You cut off a tiny corner ✂️", flash:"poset"}; }
      if(k==="poset>pasta"){ if(!s.dolu) return {msg:"The bag is empty!"}; if(!s.kesik) return {msg:"You squeeze and squeeze... no cream, the bag is closed!"}; s.done=true; return {type:"win", msg:"You squeezed out: \"Happy birthday, Mom ❤️\" 🎂"}; }
      if(k==="krema>pasta") return {msg:"You poured the cream... that's not writing, that's a lake! 😅"};
      if(k==="ketcap>pasta") return {msg:"Writing with ketchup?! Bright red and sour 🤢"};
      if(k==="kalem>pasta") return {msg:"You can't write on a cake with a pen! 😱"};
      if(k==="macun>pasta") return {msg:"Toothpaste?! Nobody wants a mint cake 🤢"};
      return null;
    }
  },
  {
    il: "Eskişehir",
    title: "The tram card is empty! 🚋",
    story: "You want to take the tram, but there's 0 on your card. And the top-up machine doesn't take coins!",
    bg: "linear-gradient(180deg,#d6ecff 0%,#9ccaf5 100%)",
    hint: "There are only coins in the piggy bank. The machine wants bills, so you need someone to change them...",
    win: "You opened the piggy bank, changed the coins at the kiosk and topped up the card. The tram waited for you!",
    items: [
      {id:"turnike", em:"🚋", lb:"Tram gate", x:80, y:20, target:true, look:"Tap your card and go."},
      {id:"makine", em:"🏧", lb:"Top-up machine", x:50, y:22, target:true, look:"It says \"Bills only\"."},
      {id:"bufe", em:"🏪", lb:"Kiosk", x:18, y:24, target:true, look:"Kiosk owner: \"I can always use some coins!\""},
      {id:"kumbara", em:"🐷", lb:"Piggy bank", x:22, y:58, drag:true, target:true, show:s=>!s.bozuk, look:"Very heavy! There's a lid with screws at the bottom."},
      {id:"bozuk", em:"🪙", lb:"Coins", x:22, y:58, drag:true, show:s=>s.bozuk && !s.kagit, look:"A handful of jingling coins."},
      {id:"kagit", em:"💵", lb:"Bill", x:22, y:58, drag:true, show:s=>s.kagit && !s.yuklu, look:"A nice crisp bill."},
      {id:"tornavida", em:"🪛", lb:"Screwdriver", x:50, y:66, drag:true, look:"A small screwdriver."},
      {id:"kart", em:"💳", lb:s=> s.yuklu ? "Card (topped up ✔)" : "Card (0 balance)", x:78, y:58, drag:true, look:s=> s.yuklu ? "Balance loaded!" : "Balance: 0.00"},
      {id:"kimlik", em:"🪪", lb:"Student ID", x:36, y:86, drag:true, look:"You look so funny in that photo 😅"},
      {id:"cekic", em:"🔨", lb:"Hammer", x:70, y:86, drag:true, look:"A heavy hammer."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tornavida>kumbara"){ s.bozuk=true; return {type:"progress", msg:"You undid the screws and the lid came off. Jingle jingle! 🪙", flash:"bozuk"}; }
      if(k==="cekic>kumbara") return {msg:"Break the piggy bank?! That's your little pig! 🐷 There's another way."};
      if(k==="kumbara>makine") return {msg:"Will you push the piggy bank into the machine? 😂"};
      if(k==="bozuk>makine") return {msg:"The machine spat the coins back out: \"BILLS ONLY\" 🙄"};
      if(k==="bozuk>bufe"){ s.kagit=true; return {type:"progress", msg:"The kiosk owner was happy: \"Just what I needed!\" You got a bill 💵", flash:"kagit"}; }
      if(k==="kagit>makine"){ s.yuklu=true; return {type:"progress", msg:"Topped up! There's money on your card now ✔", flash:"kart"}; }
      if(k==="kart>turnike"){ if(s.yuklu) return {type:"win", msg:"Beep! The gate opens and you catch the tram 🚋"}; return {msg:"Beeeep! \"Insufficient balance\" 😩"}; }
      if(k==="kimlik>turnike") return {msg:"The gate doesn't read IDs, it wants a card!"};
      if(k==="kart>makine") return {msg:"The card is here, but you need to put money in the machine."};
      return null;
    }
  },
  {
    il: "Hatay",
    title: "No syrup for the künefe! 🍯",
    story: "The künefe is out of the oven, full of stretchy cheese... but there's no syrup! Two jars, no labels.",
    bg: "linear-gradient(180deg,#ffe2b0 0%,#ffb86b 100%)",
    hint: "Syrup = water + sugar, then boil it. The jars look the same; tap to take a closer look, one of them is salt!",
    win: "You found the right jar, boiled the syrup and poured it on. Sweet perfection, Hatay style!",
    items: [
      {id:"kunefe", em:"🥮", lb:"Künefe", x:50, y:22, target:true, look:"Crispy, with stretchy cheese. But bone dry!"},
      {id:"cesme", em:"🚰", lb:"Tap", x:16, y:26, target:true, look:"Clean water."},
      {id:"ocak", em:"cz-ocakY", lb:"Stove", x:84, y:26, target:true, look:"The stove is on."},
      {id:"tencere", em:"🍲", lb:s=> s.serbet ? "Hot syrup" : s.seker ? "Sugar water" : s.su ? "Pot with water" : "Empty pot", x:50, y:56, drag:true, target:true, look:s=> s.serbet ? "Thick, delicious syrup!" : "A small pot."},
      {id:"seker", em:"🫙", lb:"Jar A", x:16, y:80, drag:true, look:"White grains inside... you taste a little: SWEET! 🍬"},
      {id:"tuz", em:"🫙", lb:"Jar B", x:40, y:84, drag:true, look:"White grains inside... you taste a little: SALTY! 🧂"},
      {id:"bal", em:"🍯", lb:"Honey", x:64, y:84, drag:true, look:"Only a few drops left at the bottom of the jar."},
      {id:"ketcap", em:"cz-ketcap", lb:"Ketchup", x:86, y:64, drag:true, look:"Why is this in the kitchen? 🤔"}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tencere>cesme"){ if(s.su) return {type:"info", msg:"The pot is already full!"}; s.su=true; return {type:"progress", msg:"You filled the pot with water 💧", flash:"tencere"}; }
      if(k==="seker>tencere"){ if(!s.su) return {msg:"Sugar in a dry pot? Water first."}; s.seker=true; return {type:"progress", msg:"You added the sugar and stirred 🥄", flash:"tencere"}; }
      if(k==="tuz>tencere"){ return {msg:"You taste it... SALTY! 🤢 You poured it out. Start again and mind the jars!"}; }
      if(k==="tencere>ocak"){ if(!s.seker) return {msg:"What are you boiling? You need water and sugar for syrup."}; s.serbet=true; return {type:"progress", msg:"It bubbled away and got nice and thick! 🍯", flash:"tencere"}; }
      if(k==="tencere>kunefe"){ if(s.serbet) return {type:"win", msg:"Tssss! The künefe soaked up the syrup. Enjoy! 🥮"}; return {msg:"That's not syrup yet!"}; }
      if(k==="bal>kunefe") return {msg:"A few drops of honey... the künefe is still bone dry 😕"};
      if(k==="ketcap>kunefe") return {msg:"KETCHUP on künefe?! Don't let anyone in Hatay hear that 😱"};
      if(k==="tuz>kunefe") return {msg:"Salt on künefe! Whoever tasted it made a face 🤢"};
      if(k==="seker>kunefe") return {msg:"You sprinkled dry sugar... just dust. Syrup is liquid!"};
      return null;
    }
  },
  {
    title: "Flat bike tire! 🚲",
    story: "You're going for a ride with your friends, but the front tire is flat. The more you pump, the more air escapes!",
    bg: "linear-gradient(180deg,#d2f5ff 0%,#9ee0f5 100%)",
    hint: "Find the hole first. What comes out of it when you dip the tire in water? Then patch it, and pump last.",
    win: "You found the hole with water, patched it and pumped it up. You're leading the ride!",
    items: [
      {id:"bisiklet", em:"🚲", lb:s=> s.yamali ? "Bike (patched)" : s.delik ? "Bike (hole found)" : "Bike (flat tire)", x:50, y:26, target:true, look:s=> s.delik ? "The hole is right here!" : "The tire is completely flat. But where's the hole?"},
      {id:"legen", em:"cz-legen", lb:"Tub full of water", x:18, y:56, drag:true, look:"Full of water to the brim."},
      {id:"pompa", em:"cz-pompa", lb:"Pump", x:82, y:52, drag:true, look:"A hand pump. Works fine."},
      {id:"yama", em:"🩹", lb:"Tire patch", x:50, y:62, drag:true, show:s=>!s.yamali, look:"A bike shop patch. It covers holes."},
      {id:"bant", em:"cz-bant", lb:"Sticky tape", x:16, y:84, drag:true, look:"Clear sticky tape."},
      {id:"sakiz", em:"🍬", lb:"Chewing gum", x:42, y:86, drag:true, look:"Mint chewing gum."},
      {id:"tebesir", em:"🖍️", lb:"Chalk", x:72, y:84, drag:true, look:"Colorful chalk."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="legen>bisiklet"){ if(s.delik) return {type:"info", msg:"You've already found the hole!"}; s.delik=true; return {type:"progress", msg:"You dip the tire in the water... bubbles! Here's the hole 🫧", flash:"bisiklet"}; }
      if(k==="yama>bisiklet"){ if(!s.delik) return {msg:"Where will you stick it if you don't know where the hole is? 🤔"}; s.yamali=true; return {type:"progress", msg:"You press the patch on the hole. Sealed tight! 🩹", flash:"bisiklet"}; }
      if(k==="pompa>bisiklet"){ if(s.yamali) return {type:"win", msg:"Puff puff puff... The tire is rock hard! No air escaping 🚲💨"}; return {msg:"You pump... psssst! Air is escaping somewhere 😩"}; }
      if(k==="bant>bisiklet") return {msg:"The tape couldn't hold the pressure and popped right off!"};
      if(k==="sakiz>bisiklet") return {msg:"Gross... and it didn't even stick 🤢"};
      if(k==="tebesir>bisiklet") return {msg:"Marking the hole with chalk is a nice idea... but you need to find it first!"};
      return null;
    }
  },
  {
    il: "Kars",
    title: "Geese blocked the road! 🪿",
    story: "You're on a village road in Kars. A huge flock of geese is in the middle of the road and won't let anyone pass. They're hissing!",
    bg: "linear-gradient(180deg,#eaf6ff 0%,#cde9c4 100%)",
    hint: "You can't chase the geese away. But they love grain! To lure them into the meadow, open its gate first.",
    win: "You got grain from the barn, opened the meadow gate and the geese followed the food. The road is clear!",
    items: [
      {id:"kazlar", em:"🪿", lb:"Flock of geese", x:50, y:30, target:true, look:"Hisssss! They spread their wings. Scary!"},
      {id:"cayir", em:"🌾", lb:s=> s.acik ? "Meadow (gate open)" : "Meadow (gate closed)", x:84, y:22, target:true, look:s=> s.acik ? "The gate is wide open." : "The latch of the wooden gate is very high up."},
      {id:"ambar", em:"🏚️", lb:"Barn", x:16, y:22, target:true, look:"There are sacks of grain inside."},
      {id:"kova", em:"🪣", lb:s=> s.yem ? "Bucket of grain" : "Empty bucket", x:20, y:60, drag:true, look:s=> s.yem ? "Barley, the geese's favorite!" : "An empty bucket."},
      {id:"sopa", em:"cz-sopa", lb:"Long stick", x:82, y:58, drag:true, look:"The shepherd's long staff."},
      {id:"ekmek", em:"🍞", lb:"Bread", x:24, y:86, drag:true, look:"Stale bread."},
      {id:"duduk", em:"📯", lb:"Whistle", x:52, y:62, drag:true, look:"A very big whistle."},
      {id:"semsiye", em:"🌂", lb:"Umbrella", x:66, y:86, drag:true, look:"A closed umbrella."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kova>ambar"){ if(s.yem) return {type:"info", msg:"The bucket is already full."}; s.yem=true; return {type:"progress", msg:"You filled the bucket with barley 🌾", flash:"kova"}; }
      if(k==="sopa>cayir"){ s.acik=true; return {type:"progress", msg:"You lifted the latch with the stick and the gate opened! 🚪", flash:"cayir"}; }
      if(k==="kova>cayir"){ if(!s.yem) return {msg:"You took the empty bucket to the meadow... the geese didn't even look."}; if(!s.acik) return {msg:"The meadow gate is closed! There's nowhere to put the grain."}; return {type:"win", msg:"You poured the grain in the meadow and the geese waddled right after it! 🪿🪿🪿"}; }
      if(k==="kova>kazlar") return s.yem ? {msg:"The geese ate the grain in the middle of the road... and they're still there! 😅"} : {msg:"An empty bucket! The geese got angry 😠"};
      if(k==="sopa>kazlar") return {msg:"Don't wave a stick at the geese! They attacked and you ran 🏃"};
      if(k==="duduk>kazlar") return {msg:"You blew the whistle... the geese hissed even louder! 🪿📢"};
      if(k==="ekmek>kazlar") return {msg:"Bread isn't good for geese, and they're still on the road!"};
      if(k==="semsiye>kazlar") return {msg:"You opened the umbrella and the geese got even angrier 🌂😠"};
      return null;
    }
  },
  {
    title: "The school bus is here! 🎒",
    story: "The school bus is honking! One of your shoes is missing and the zipper of your bag is stuck.",
    bg: "linear-gradient(180deg,#fff0c4 0%,#ffd77a 100%)",
    hint: "Who could have taken your shoe? Trick them with something. And a stuck zipper slides if you rub it with a pencil.",
    win: "You tricked the dog, fixed the zipper and put on the shoe. You caught the bus at the last second!",
    items: [
      {id:"servis", em:"🚌", lb:"School bus", x:82, y:20, target:true, look:"Hoooonk! The driver is losing his patience."},
      {id:"kopek", em:"🐕", lb:s=> s.kemik ? "Dog (happy with the bone)" : "Dog", x:20, y:24, target:true, look:s=> s.kemik ? "Chewing on the bone." : "There's something in its mouth... your shoe!"},
      {id:"sen", em:s=> s.giydi ? "🧒" : "🦶", lb:s=> s.giydi ? "You (ready!)" : "You (one shoe missing)", x:50, y:40, target:true, look:"One foot is only wearing a sock!"},
      {id:"ayakkabi", em:"👟", lb:"Your shoe", x:22, y:52, drag:true, show:s=>s.kemik && !s.giydi, look:"A bit slobbery, but fine 😄"},
      {id:"kemik", em:"🦴", lb:"Bone", x:80, y:52, drag:true, show:s=>!s.kemik, look:"The dog's favorite chew bone."},
      {id:"canta", em:"🎒", lb:s=> s.fermuar ? "Bag (closed)" : "Bag (stuck zipper)", x:50, y:64, drag:true, target:true, look:s=> s.fermuar ? "The zipper is closed!" : "The zipper is stuck halfway and won't budge!"},
      {id:"kalem", em:"✏️", lb:"Pencil", x:18, y:86, drag:true, look:"A soft pencil."},
      {id:"yag", em:"🫒", lb:"Olive oil", x:82, y:84, drag:true, look:"A bottle of olive oil from the kitchen."},
      {id:"terlik", em:"🩴", lb:"Slipper", x:50, y:86, drag:true, look:"The slipper you wear at home."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kemik>kopek"){ s.kemik=true; return {type:"progress", msg:"The dog saw the bone and dropped the shoe! 🦴", flash:"ayakkabi"}; }
      if(k==="ayakkabi>sen"){ s.giydi=true; return {type:"progress", msg:"You put your shoe on 👟", flash:"sen"}; }
      if(k==="kalem>canta"){ if(s.fermuar) return {type:"info", msg:"The zipper is already closed."}; s.fermuar=true; return {type:"progress", msg:"You rubbed the pencil on the zipper... zzzip, it slides! ✏️", flash:"canta"}; }
      if(k==="yag>canta") return {msg:"The zipper moved, but now your notebooks have oil stains! 😱 There's a cleaner way."};
      if(k==="terlik>sen") return {msg:"School in slippers? What will the teacher say! 😂"};
      if(k==="canta>servis"){ if(!s.giydi) return {msg:"Getting on the bus with one bare foot? 😄"}; if(!s.fermuar) return {msg:"Your bag is open! Your books will fall out on the street."}; return {type:"win", msg:"Driver: \"There you go, just in time!\" 🚌"}; }
      if(t==="kopek") return {msg:"The dog won't let go of the shoe, grrr! 🐕"};
      return null;
    }
  },
  {
    il: "Ordu",
    title: "Hazelnut harvest! 🌰",
    story: "The hazelnuts have to dry in the sun. But the drying yard is dirty, and the sky is getting dark!",
    bg: "linear-gradient(180deg,#fff2c9 0%,#e9c27a 100%)",
    hint: "The order matters: clean first, then pour, then spread with the rake. If it rains, what can cover the whole yard?",
    win: "You cleaned the yard, poured and spread the hazelnuts and covered them in the rain. The best hazelnuts in Ordu are yours!",
    items: [
      {id:"harman", em:"cz-harman", lb:s=> s.yayildi ? "Yard (hazelnuts spread)" : s.serili ? "Yard (hazelnut pile)" : s.temiz ? "Yard (clean)" : "Yard (dirty)", x:50, y:34, target:true, look:s=> s.temiz ? "A concrete drying yard." : "Covered in leaves, soil and gravel!"},
      {id:"bulut", em:"🌧️", lb:"Rain cloud", x:82, y:12, target:true, show:s=>s.yayildi, look:"Drops are starting to fall!"},
      {id:"supurge", em:"🧹", lb:"Broom", x:16, y:62, drag:true, look:"A twig broom."},
      {id:"cuval", em:"cz-cuval", lb:"Sack of hazelnuts", x:40, y:66, drag:true, show:s=>!s.serili, look:"Full of fresh hazelnuts."},
      {id:"tirmik", em:"cz-tirmik", lb:"Rake", x:64, y:66, drag:true, look:"A wooden rake."},
      {id:"branda", em:"⛺", lb:"Tarp", x:86, y:44, drag:true, look:"A huge waterproof tarp."},
      {id:"semsiye", em:"☂️", lb:"Umbrella", x:24, y:86, drag:true, look:"A small umbrella."},
      {id:"hortum", em:"cz-hortum", lb:"Hose", x:66, y:86, drag:true, look:"A garden hose."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="supurge>harman"){ if(s.temiz) return {type:"info", msg:"It's already spotless!"}; s.temiz=true; return {type:"progress", msg:"You swept the yard. Spotless ✨", flash:"harman"}; }
      if(k==="cuval>harman"){ if(!s.temiz) return {msg:"You poured them on the dirty ground and they mixed with soil! 😩 Clean first."}; s.serili=true; return {type:"progress", msg:"You emptied the sack onto the yard. What a big pile 🌰", flash:"harman"}; }
      if(k==="tirmik>harman"){ if(!s.serili) return {msg:"There are no hazelnuts to rake!"}; if(s.yayildi) return {type:"info", msg:"They're already spread out."}; s.yayildi=true; return {type:"progress", msg:"You spread them thin so the sun gets everywhere ☀️... Uh-oh, clouds! 🌧️", flash:"bulut"}; }
      if(k==="branda>harman" || k==="branda>bulut"){ if(!s.yayildi) return {msg:"If you cover them now, they won't dry! Let them see the sun first."}; return {type:"win", msg:"You covered them just in time! The hazelnuts stayed bone dry 🌰✨"}; }
      if(k==="semsiye>harman" || k==="semsiye>bulut") return {msg:"One umbrella can't cover the whole yard 😅"};
      if(k==="hortum>harman") return {msg:"Spraying water on the hazelnuts?! They need to dry 💦"};
      return null;
    }
  },
  {
    title: "Grandpa lost his glasses! 👓",
    story: "Grandpa wants to read the newspaper but can't find his glasses. He searched the whole house!",
    bg: "linear-gradient(180deg,#f3e6d6 0%,#dcc3a4 100%)",
    hint: "Maybe the glasses were never lost... If only grandpa could see himself! But that thing is high up and dusty.",
    win: "You got the mirror down, wiped it and held it up to grandpa. The glasses were on his head! He burst out laughing 😂",
    items: [
      {id:"dede", em:"👴", lb:"Grandpa (glasses on his head 🤫)", x:28, y:30, target:true, look:"\"Where are my glasses?\" He can't see it himself, but they're right on his forehead!"},
      {id:"raf", em:"🗄️", lb:s=> s.indi ? "Shelf" : "Shelf (mirror on top)", x:78, y:18, target:true, look:"There's an old hand mirror on the top shelf."},
      {id:"ayna", em:"🪞", lb:s=> s.temiz ? "Mirror (sparkling)" : "Mirror (dusty)", x:78, y:46, drag:true, show:s=>s.indi, look:s=> s.temiz ? "Sparkling clean!" : "So dusty you can't see a thing."},
      {id:"tabure", em:"🪑", lb:"Stool", x:52, y:62, drag:true, show:s=>!s.indi, look:"A sturdy stool."},
      {id:"bez", em:"cz-bez", lb:"Cloth", x:18, y:66, drag:true, look:"A clean, soft cloth."},
      {id:"buyutec", em:"🔍", lb:"Magnifying glass", x:20, y:86, drag:true, look:"A huge magnifying glass."},
      {id:"fener", em:"🔦", lb:"Flashlight", x:52, y:86, drag:true, look:"The batteries are full."},
      {id:"gazete", em:"📰", lb:"Newspaper", x:84, y:80, drag:true, look:"Today's newspaper."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tabure>raf"){ s.indi=true; return {type:"progress", msg:"You stepped on the stool and got the mirror down 🪞", flash:"ayna"}; }
      if(k==="bez>ayna"){ if(s.temiz) return {type:"info", msg:"It's already sparkling."}; s.temiz=true; return {type:"progress", msg:"You wiped off the dust and the mirror shines ✨", flash:"ayna"}; }
      if(k==="ayna>dede"){ if(s.temiz) return {type:"win", msg:"Grandpa looked in the mirror: \"Well, well! They're on my head!\" 😂👓"}; return {msg:"There's only dust in the mirror. Grandpa couldn't see a thing."}; }
      if(k==="buyutec>dede") return {msg:"Grandpa: \"I can't read a newspaper with a magnifying glass, I get dizzy! I need my glasses!\""};
      if(k==="fener>dede") return {msg:"You shined the light in grandpa's eyes! 😵 \"What are you doing, child!\""};
      if(k==="gazete>dede") return {msg:"Grandpa: \"Without my glasses, the letters look like ants!\""};
      if(t==="raf") return {msg:"The shelf is too high, you can't reach it."};
      return null;
    }
  },
  {
    il: "Sivas",
    title: "Snowed in! ❄️",
    story: "It snowed all night in Sivas. The snow at the door is waist-high, and the steps are frozen!",
    bg: "linear-gradient(180deg,#eaf3ff 0%,#c3d9f2 100%)",
    hint: "The shovel is useless without a handle. Where could you find one? Shovel the snow first, then sprinkle something on the ice.",
    win: "You fixed the shovel, cleared the snow and put salt on the ice. You're the hero of the street!",
    items: [
      {id:"kar", em:"🌨️", lb:s=> s.kurendi ? "Doorway (clear)" : "Doorway (full of snow)", x:50, y:24, target:true, look:s=> s.kurendi ? "The snow is gone, but the steps are icy!" : "Waist-high snow!"},
      {id:"merdiven", em:"cz-basamakK", lb:s=> s.tuz ? "Steps (safe)" : "Icy steps", x:50, y:50, target:true, show:s=>s.kurendi, look:"Shiny ice! Anyone who steps here will slip."},
      {id:"kurek", em:s=> s.tamir ? "cz-kurek" : "cz-kurekK", lb:s=> s.tamir ? "Snow shovel (repaired)" : "Snow shovel (broken handle)", x:18, y:30, drag:true, target:true, look:s=> s.tamir ? "A sturdy snow shovel!" : "The handle broke off, only the blade is left."},
      {id:"supurge", em:"🧹", lb:"Old broom", x:82, y:30, drag:true, look:"The handle is long and strong, but the brush has fallen apart."},
      {id:"tuz", em:"🧂", lb:"Bag of salt", x:20, y:74, drag:true, look:"A huge bag of salt."},
      {id:"cay", em:"🍵", lb:"Hot tea", x:46, y:84, drag:true, look:"Dark red and nice and hot."},
      {id:"fon", em:"cz-fon", lb:"Hair dryer", x:80, y:76, drag:true, look:"A hair dryer."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="supurge>kurek" || k==="kurek>supurge"){ if(s.tamir) return {type:"info", msg:"The shovel is already fixed."}; s.tamir=true; return {type:"progress", msg:"You put the broom handle on the shovel. The shovel is ready! ⛏️", flash:"kurek"}; }
      if(k==="kurek>kar"){ if(!s.tamir) return {msg:"Bending down again and again with no handle... your back hurts! 😩"}; if(s.kurendi) return {type:"info", msg:"The snow is already gone."}; s.kurendi=true; return {type:"progress", msg:"You shoveled the snow aside. But the steps are icy! 🧊", flash:"merdiven"}; }
      if(k==="tuz>merdiven"){ return {type:"win", msg:"You sprinkled the salt and the ice melted. Nobody will slip now! ❄️✔"}; }
      if(k==="tuz>kar") return {msg:"Salt won't do for waist-high snow, shovel it first."};
      if(d==="cay") return {msg:"A glass of tea won't melt the snow. Better drink it yourself 😄"};
      if(d==="fon") return {msg:"The cord doesn't even reach the door! 🔌"};
      if(k==="supurge>kar") return {msg:"You can't sweep snow with a broom that has no brush!"};
      return null;
    }
  },
  {
    title: "The balloon flew up! 🎈",
    story: "Your little sister let go of her balloon and it's stuck to the ceiling. The string is too high, and she's crying!",
    bg: "linear-gradient(180deg,#ffe0f0 0%,#ffb7d5 100%)",
    hint: "The rod reaches the string but can't hold it. It needs something sticky at the tip... Gum is sticky, but you have to chew it first 😉",
    win: "You chewed the gum, stuck it to the rod and caught the string. Your sister is laughing out loud!",
    items: [
      {id:"balon", em:"🎈", lb:"Balloon on the ceiling", x:50, y:12, target:true, look:"The string is hanging down, but it's way too high."},
      {id:"kardes", em:"😭", lb:"Your sister", x:20, y:34, target:true, look:"Crying her eyes out!"},
      {id:"sen", em:"😬", lb:"You", x:80, y:34, target:true, look:"What should I do?"},
      {id:"cubuk", em:"cz-sopa", lb:s=> s.yapiskan ? "Rod (sticky tip)" : "Long rod", x:50, y:56, drag:true, look:s=> s.yapiskan ? "There's gum on the tip!" : "A curtain rod. It reaches the string!"},
      {id:"sakiz", em:"🍬", lb:s=> s.cignendi ? "Chewed gum" : "Chewing gum", x:18, y:68, drag:true, show:s=>!s.yapiskan, look:s=> s.cignendi ? "Super sticky!" : "Hard gum, still in the wrapper."},
      {id:"makas", em:"✂️", lb:"Scissors", x:82, y:68, drag:true, look:"Sharp, pointed scissors."},
      {id:"igne", em:"📍", lb:"Thumbtack", x:34, y:86, drag:true, look:"A sharp thumbtack."},
      {id:"sise", em:"🧴", lb:"Glue (empty)", x:66, y:86, drag:true, look:"You squeeze the tube... empty."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="sakiz>sen"){ if(s.cignendi) return {type:"info", msg:"You've already chewed it, that's enough 😄"}; s.cignendi=true; return {type:"progress", msg:"Chew chew chew... The gum is super sticky now 🍬", flash:"sakiz"}; }
      if(k==="sakiz>cubuk"){ if(!s.cignendi) return {msg:"Hard gum doesn't stick, you have to chew it first!"}; s.yapiskan=true; return {type:"progress", msg:"You stuck the gum to the tip of the rod 🥢", flash:"cubuk"}; }
      if(k==="cubuk>balon"){ if(s.yapiskan) return {type:"win", msg:"The string stuck to the gum, you pulled... and here comes the balloon! 🎈😄"}; return {msg:"The rod touched the string, but it slipped away 😩"}; }
      if(k==="makas>balon" || k==="igne>balon") return {msg:"BANG! 💥 The balloon popped and your sister is crying even more! (Luckily only in your imagination 😅)"};
      if(k==="sise>cubuk") return {msg:"The tube is empty, there's no glue!"};
      if(k==="sakiz>kardes") return {msg:"Your sister took the gum... but she still wants the balloon 😢"};
      if(t==="balon") return {msg:"The balloon is too high, you can't reach it."};
      return null;
    }
  },
  {
    il: "Isparta",
    title: "Making rose water! 🌹",
    story: "Rose harvest in Isparta! The roses must go into the pot before the sun is high, or the scent will be gone.",
    bg: "linear-gradient(180deg,#ffe3ec 0%,#ffb3c8 100%)",
    hint: "Rose water needs three things: roses, water and a fire under the pot. Pick the roses with a basket.",
    win: "You picked the roses, added water and lit the fire. The whole village smells of roses!",
    items: [
      {id:"bahce", em:"🌹", lb:"Rose garden", x:18, y:24, target:true, look:"Pink roses with drops of dew!"},
      {id:"kazan", em:"⚗️", lb:s=> "Copper pot"+(s.gulK && s.suK ? " (roses + water)" : s.gulK ? " (roses)" : s.suK ? " (water)" : ""), x:56, y:30, target:true, look:"A pot for making rose water. Roses and water go inside."},
      {id:"ocak", em:"🪨", lb:s=> s.ates ? "Fire pit (burning 🔥)" : "Fire pit (out)", x:86, y:30, target:true, look:"The stone fire pit under the pot."},
      {id:"sepet", em:"🧺", lb:s=> s.gul ? "Basket full of roses" : "Empty basket", x:18, y:60, drag:true, show:s=>!s.gulK, look:s=> s.gul ? "Smells wonderful!" : "A straw basket."},
      {id:"bidon", em:"cz-bidon", lb:"Water can", x:44, y:66, drag:true, show:s=>!s.suK, look:"Clean spring water."},
      {id:"odun", em:"🪵", lb:"Firewood", x:72, y:62, drag:true, show:s=>!s.ates, look:"Dry firewood."},
      {id:"parfum", em:"🧴", lb:"Store perfume", x:22, y:86, drag:true, look:"Perfume from the supermarket."},
      {id:"seker", em:"🍬", lb:"Sugar", x:58, y:86, drag:true, look:"A bag of sugar."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      const bitti=()=> s.gulK && s.suK && s.ates;
      const sonuc=(msg,fl)=> bitti() ? {type:"win", msg:"The pot is steaming... here comes the first drop of rose water! 🌹💧"} : {type:"progress", msg, flash:fl};
      if(k==="sepet>bahce"){ if(s.gul) return {type:"info", msg:"The basket is already full."}; s.gul=true; return {type:"progress", msg:"You picked the roses before the sun got high 🌹", flash:"sepet"}; }
      if(k==="sepet>kazan"){ if(!s.gul) return {msg:"The basket is empty! Pick some roses first."}; s.gulK=true; return sonuc("You put the roses in the pot 🌹","kazan"); }
      if(k==="bidon>kazan"){ s.suK=true; return sonuc("You added water to the pot 💧","kazan"); }
      if(k==="odun>ocak"){ s.ates=true; return sonuc("You lit the wood and the fire is roaring 🔥","ocak"); }
      if(k==="odun>kazan") return {msg:"The wood doesn't go in the pot, it goes under it (into the fire pit)!"};
      if(d==="parfum") return {msg:"Store perfume is cheating! In Isparta, rose water is made in a pot 😄"};
      if(k==="seker>kazan") return {msg:"Rose water with sugar? That would be jam! 😅"};
      return null;
    }
  },
  {
    title: "Which egg is boiled? 🥚",
    story: "Your little brother wants a boiled egg for breakfast. But the eggs got mixed up: one is boiled, two are raw!",
    bg: "linear-gradient(180deg,#fff7d6 0%,#ffe08a 100%)",
    hint: "You can tell without breaking them: spin them on the plate like a top! A boiled egg spins and spins, a raw one wobbles and stops.",
    win: "You spun the eggs on the plate and found the boiled one. You're a real scientist! 🧪",
    items: [
      {id:"kardes", em:"🧒", lb:"Your sister", x:20, y:24, target:true, look:"\"I want a boiled eeegg!\""},
      {id:"tabak", em:"🍽️", lb:"Flat plate", x:58, y:28, target:true, look:"A smooth, flat plate."},
      {id:"y1", em:"🥚", lb:s=> s.t1 ? "Egg 1 (raw!)" : "Egg 1", x:18, y:62, drag:true, look:"A white egg."},
      {id:"y2", em:"🥚", lb:s=> s.t2 ? "Egg 2 (boiled!)" : "Egg 2", x:42, y:66, drag:true, look:"A white egg."},
      {id:"y3", em:"🥚", lb:s=> s.t3 ? "Egg 3 (raw!)" : "Egg 3", x:66, y:62, drag:true, look:"A white egg."},
      {id:"fener", em:"🔦", lb:"Flashlight", x:88, y:44, drag:true, look:"The batteries are full."},
      {id:"tuz", em:"🧂", lb:"Salt shaker", x:30, y:86, drag:true, look:"Salt goes well with eggs."},
      {id:"bardak", em:"🥛", lb:"Glass of water", x:70, y:86, drag:true, look:"A glass of water."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="y1>tabak"){ s.t1=true; return {type:"progress", msg:"You spin it... it wobbles and stops right away. Liquid inside, this one is RAW! 🥚", flash:"y1"}; }
      if(k==="y3>tabak"){ s.t3=true; return {type:"progress", msg:"You spin it... it wobbles and stops. RAW too!", flash:"y3"}; }
      if(k==="y2>tabak"){ s.t2=true; return {type:"progress", msg:"It spins and spins and won't stop! This one is BOILED ✔", flash:"y2"}; }
      if(k==="y2>kardes"){ if(s.t2) return {type:"win", msg:"Your brother peeled the egg: \"Just how I like it!\" 😋"}; return {msg:"Are you sure? How about a test first? 🤔 (Your brother said \"Don't guess!\")"}; }
      if(k==="y1>kardes" || k==="y3>kardes") return {msg:"Your brother cracked it... RAW! Egg all over the table 🤢"};
      if(d==="fener") return {msg:"A flashlight is an idea, but the shell is too thick. You can't see anything."};
      if(d==="bardak") return {msg:"Water shows if an egg is fresh, not if it's boiled!"};
      if(d==="tuz") return {msg:"Salt comes later! First find out which one is boiled."};
      return null;
    }
  },
  {
    il: "Şanlıurfa",
    title: "Power cut at 45 °C! 🥵",
    story: "A summer noon in Urfa. The power is out and the AC has stopped. The house is like an oven!",
    bg: "linear-gradient(180deg,#ffd27a 0%,#ff9a3c 100%)",
    hint: "Grandmas here know how to cool down without electricity: hang something wet in the window and the wind turns cool. But the window is stuck!",
    win: "You opened the window and hung up the wet sheet. The breeze came in nice and cool. \"Well done!\" said grandma.",
    items: [
      {id:"pencere", em:"🪟", lb:s=> s.acik ? "Window (open)" : "Window (stuck with paint)", x:50, y:20, target:true, look:s=> s.acik ? "There's a breeze from outside." : "The paint has dried and glued the window shut!"},
      {id:"legen", em:"cz-legen", lb:"Tub full of water", x:16, y:42, target:true, look:"Cool water."},
      {id:"carsaf", em:"cz-carsaf", lb:s=> s.islak ? "Wet sheet" : "Dry sheet", x:84, y:42, drag:true, look:"A thin cotton sheet."},
      {id:"spatula", em:"🔪", lb:"Spatula", x:30, y:66, drag:true, look:"A thin, flat spatula."},
      {id:"vantilator", em:"cz-vantilator", lb:"Fan", x:62, y:64, drag:true, look:"Plugged in... but there's no power."},
      {id:"buzdolabi", em:"cz-dolapB", lb:"Fridge", x:16, y:86, target:true, look:"No power, so it's slowly getting warm inside."},
      {id:"yelpaze", em:"🪭", lb:"Hand fan", x:50, y:86, drag:true, look:"Grandma's hand fan."},
      {id:"buz", em:"🧊", lb:"An ice cube", x:82, y:84, drag:true, look:"Tiny, and melting."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="spatula>pencere"){ s.acik=true; return {type:"progress", msg:"You scraped the paint off the edges with the spatula... the window is open! 🪟", flash:"pencere"}; }
      if(k==="carsaf>legen"){ s.islak=true; return {type:"progress", msg:"You dipped the sheet in water and wrung it out 💧", flash:"carsaf"}; }
      if(k==="carsaf>pencere"){ if(!s.islak) return {msg:"A dry sheet only blocks the sun, it doesn't cool."}; if(!s.acik) return {msg:"No breeze can come in while the window is closed!"}; return {type:"win", msg:"The wind blows through the wet sheet and the room is lovely and cool 🌬️😌"}; }
      if(d==="vantilator") return {msg:"No power! The fan won't move 🔌"};
      if(d==="yelpaze") return {msg:"You fanned for a minute and your arm got tired. That won't cool the whole house 😅"};
      if(d==="buz") return {msg:"The ice cube melted in 3 seconds 💧"};
      if(t==="buzdolabi") return {msg:"If you leave the fridge open, the food will go bad!"};
      if(k==="spatula>buzdolabi") return {msg:"This is not a job for the fridge."};
      return null;
    }
  },
  {
    title: "The RC car won't go! 🏎️",
    story: "The birthday present is brand new, but the car won't move when you press the remote. And you just put in new batteries!",
    bg: "linear-gradient(180deg,#dff3ff 0%,#a8d8ff 100%)",
    hint: "New batteries can still be put in the wrong way. Open the cover of the remote and look inside!",
    win: "You opened the cover and turned the batteries the right way. The car is zooming around!",
    items: [
      {id:"araba", em:"🏎️", lb:"Toy car", x:50, y:26, target:true, look:"A shiny red car. Not even its lights are on."},
      {id:"kumanda", em:"🎮", lb:s=> s.duz ? "Remote (ready)" : s.acik ? "Remote (cover open)" : "Remote", x:24, y:54, drag:true, target:true, look:s=> s.acik ? (s.duz ? "The batteries are in correctly." : "The batteries are in BACKWARDS! + and - are swapped.") : "There's a cover with a screw on the back."},
      {id:"piller", em:"🔋", lb:"Batteries in backwards", x:24, y:78, drag:true, show:s=>s.acik && !s.duz, look:"The + end is on the wrong side!"},
      {id:"tornavida", em:"🪛", lb:"Star screwdriver", x:70, y:56, drag:true, look:"A small star screwdriver."},
      {id:"paket", em:"📦", lb:"Battery pack", x:84, y:80, drag:true, look:"The pack is empty! All used up."},
      {id:"cekic", em:"🔨", lb:"Hammer", x:54, y:86, drag:true, look:"A heavy hammer."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tornavida>kumanda"){ if(s.acik) return {type:"info", msg:"The cover is already open."}; s.acik=true; return {type:"progress", msg:"You undid the screw and opened the cover... oh, the batteries are backwards! 🔋", flash:"piller"}; }
      if(k==="piller>kumanda"){ s.duz=true; return {type:"progress", msg:"You took the batteries out and put them in the right way ✔", flash:"kumanda"}; }
      if(k==="kumanda>araba"){ if(s.duz) return {type:"win", msg:"Vrooom! The car is racing around the room 🏎️💨"}; return {msg:"You press and press... the car won't move 😩"}; }
      if(d==="cekic") return {msg:"If you hit it, it will break! The present is only one day old 😱"};
      if(d==="paket") return {msg:"The pack is empty, no new batteries. Then again, the batteries may be just fine..."};
      if(k==="piller>araba") return {msg:"The batteries belong in the remote, not in the car!"};
      return null;
    }
  },
  {
    il: "Mardin",
    title: "The key fell into the well! 🗝️",
    story: "You're in the courtyard of an old stone house in Mardin. The door key slipped out of your hand and fell into the well!",
    bg: "linear-gradient(180deg,#f5e2c0 0%,#d9b27a 100%)",
    hint: "The bucket can go down the well, but if you don't tie it to something, you'll never see it again!",
    win: "You tied the bucket to the rope and pulled the key out of the well. The stone house is open!",
    items: [
      {id:"kapi", em:"🚪", lb:"Door of the stone house", x:80, y:22, target:true, look:"A locked door with beautiful carvings."},
      {id:"kuyu", em:"🕳️", lb:"Well in the courtyard", x:36, y:30, target:true, look:"Something is shining at the bottom! There's not much water."},
      {id:"kova", em:"🪣", lb:s=> s.bagli ? "Bucket (tied to the rope)" : "Bucket", x:18, y:62, drag:true, look:"A sturdy copper bucket."},
      {id:"ip", em:"🪢", lb:"Long rope", x:48, y:66, drag:true, show:s=>!s.bagli, look:"A strong, long rope."},
      {id:"anahtar", em:"🗝️", lb:"Key", x:58, y:42, drag:true, show:s=>s.cikti, look:"Wet, but in perfect shape!"},
      {id:"magnet", em:"🧲", lb:"Fridge magnet", x:80, y:56, drag:true, look:"It says 'Mardin'. Very weak, it can't even hold a paper clip."},
      {id:"sopa", em:"cz-sopa", lb:"Short stick", x:30, y:86, drag:true, look:"A short stick."},
      {id:"tas", em:"🪨", lb:"Stone", x:72, y:86, drag:true, look:"Mardin stone, yellow and soft."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="ip>kova" || k==="kova>ip"){ s.bagli=true; return {type:"progress", msg:"You tied the rope tightly to the bucket's handle 🪢", flash:"kova"}; }
      if(k==="kova>kuyu"){ if(!s.bagli) return {msg:"You threw the bucket in without a rope... splash! Gone. Luckily there was a spare one 😅"}; if(s.cikti) return {type:"info", msg:"You already got the key out!"}; s.cikti=true; return {type:"progress", msg:"You lowered the bucket, gave it a swing... and the key went in! You pulled it up 🗝️", flash:"anahtar"}; }
      if(k==="anahtar>kapi") return {type:"win", msg:"You turned the key and the door creaked open. Welcome! 🏠"};
      if(k==="magnet>kuyu") return {msg:"The magnet is too weak to hold the key. And there's no rope to lower it with!"};
      if(k==="sopa>kuyu") return {msg:"The stick is too short, it doesn't reach the bottom."};
      if(k==="tas>kuyu") return {msg:"Don't throw stones in a well! The key sank even deeper 😩"};
      if(k==="ip>kuyu") return {msg:"You only lowered the rope... a key can't hold on to a rope 😄"};
      return null;
    }
  },
  {
    title: "The ball is in the neighbor's yard! ⚽",
    story: "Your ball flew over the wall into the neighbor's yard. And there's a huge dog in there!",
    bg: "linear-gradient(180deg,#d8f5c8 0%,#9fdb7e 100%)",
    hint: "No jumping over the wall! The neighbor can throw the ball back. But the dog mustn't catch it, so keep it busy first.",
    win: "You kept the dog busy with a bone, brought cookies to the neighbor and she threw the ball back. Ball back, neighbor happy!",
    items: [
      {id:"teyze", em:"👵", lb:"The neighbor", x:80, y:20, target:true, look:"Knitting at the window. She loves cookies."},
      {id:"kopek", em:"🐕‍🦺", lb:s=> s.mesgul ? "Dog (busy with a bone)" : "Dog", x:46, y:30, target:true, look:s=> s.mesgul ? "Chewing on a bone, in its own little world." : "Waiting next to the ball. Woof!"},
      {id:"duvar", em:"🧱", lb:"High wall", x:16, y:30, target:true, look:"Climbing it is dangerous."},
      {id:"kemik", em:"🦴", lb:"Bone", x:18, y:62, drag:true, show:s=>!s.mesgul, look:"A dog bone."},
      {id:"kurabiye", em:"🍪", lb:"Plate of cookies", x:46, y:64, drag:true, look:"Mom's freshly baked cookies."},
      {id:"sapan", em:"cz-sapan", lb:"Slingshot", x:76, y:62, drag:true, look:"A rubber slingshot."},
      {id:"olta", em:"🎣", lb:"Fishing rod", x:28, y:86, drag:true, look:"Grandpa's fishing rod."},
      {id:"merdiven", em:"🪜", lb:"Ladder", x:68, y:86, drag:true, look:"A short ladder."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kemik>kopek"){ s.mesgul=true; return {type:"progress", msg:"You threw the bone over the wall and the dog went for it 🦴", flash:"kopek"}; }
      if(k==="kurabiye>teyze"){ if(s.mesgul) return {type:"win", msg:"Neighbor: \"Oh, how sweet!\" She threw the ball back and the dog didn't even look ⚽🍪"}; return {msg:"The neighbor threw the ball... the dog caught it in the air and started playing! 🐕 Keep it busy first."}; }
      if(d==="sapan") return {msg:"A slingshot? You'll break a window! Never 😱"};
      if(k==="merdiven>duvar") return {msg:"You don't enter someone's yard without asking! And there's a dog 😬"};
      if(d==="olta") return {msg:"A fishing rod can't grab a ball, the hook slipped off 😅"};
      if(k==="kurabiye>kopek") return {msg:"The dog swallowed the cookies, but it still has the ball!"};
      return null;
    }
  },
  {
    il: "Amasya",
    title: "The apple slices turned brown! 🍎",
    story: "You sliced the famous Amasya apples for your guests, but the slices are already turning brown!",
    bg: "linear-gradient(180deg,#ffe0e0 0%,#ff9e9e 100%)",
    hint: "Lemon juice keeps apples from turning brown. But the knife is too dull to cut the lemon; sharpen it first.",
    win: "You sharpened the knife, cut the lemon and squeezed it on the slices. The apples stayed white!",
    items: [
      {id:"tabak", em:"🍎", lb:"Apple slices", x:50, y:24, target:true, look:"The edges are turning brown!"},
      {id:"limon", em:"🍋", lb:s=> s.kesik ? "Half a lemon" : "Lemon", x:20, y:48, drag:true, target:true, look:"A juicy lemon."},
      {id:"bicak", em:"🔪", lb:s=> s.keskin ? "Knife (sharp)" : "Knife (dull)", x:80, y:48, drag:true, look:s=> s.keskin ? "Razor sharp!" : "So dull it can't even cut a tomato."},
      {id:"bileyi", em:"🪨", lb:"Whetstone", x:80, y:78, target:true, look:"For sharpening knives."},
      {id:"seker", em:"🍬", lb:"Sugar", x:20, y:80, drag:true, look:"Granulated sugar."},
      {id:"su", em:"🥛", lb:"Water", x:50, y:84, drag:true, look:"A glass of water."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="bicak>bileyi"){ s.keskin=true; return {type:"progress", msg:"Swish swish... the knife is razor sharp 🔪", flash:"bicak"}; }
      if(k==="bicak>limon"){ if(!s.keskin) return {msg:"The dull knife squashed the lemon but didn't cut it 😩"}; s.kesik=true; return {type:"progress", msg:"You cut the lemon in half 🍋", flash:"limon"}; }
      if(k==="limon>tabak"){ if(s.kesik) return {type:"win", msg:"You squeezed the lemon on the slices and they stopped turning brown! White as snow 🍎✨"}; return {msg:"You put the whole lemon on the apples... nothing happened 😅"}; }
      if(k==="seker>tabak") return {msg:"Sugar doesn't stop the browning, it only makes them sweeter."};
      if(k==="su>tabak") return {msg:"It looked fine for a moment, then they went on turning brown."};
      if(k==="bicak>tabak") return {msg:"If you cut off all the brown bits, there will be no apple left! 😄"};
      return null;
    }
  },
  {
    title: "Money under the wardrobe! 💸",
    story: "Your pocket money slipped from your hand and rolled under the wardrobe. It's far too heavy to move!",
    bg: "linear-gradient(180deg,#e9e3ff 0%,#c4b5ff 100%)",
    hint: "First you need to see where it is, it's dark down there. Then make the tip of something long and thin sticky.",
    win: "You found it with the flashlight, stuck tape to the ruler and pulled the money out. Pocket money saved!",
    items: [
      {id:"dolap", em:"🗄️", lb:s=> s.gordun ? "Wardrobe (money in sight)" : "Under the wardrobe (dark)", x:50, y:26, target:true, look:s=> s.gordun ? "The money is right in the middle, close to the wall." : "Pitch black, you can't see a thing."},
      {id:"cetvel", em:"📏", lb:s=> s.bantli ? "Ruler (tape on the tip)" : "Long ruler", x:20, y:56, drag:true, target:true, look:s=> s.bantli ? "Tape on the tip, sticky side out!" : "A 50 cm ruler."},
      {id:"bant", em:"cz-bant", lb:"Packing tape", x:50, y:60, drag:true, show:s=>!s.bantli, look:"Strong packing tape."},
      {id:"fener", em:"🔦", lb:"Flashlight", x:80, y:56, drag:true, look:"The batteries are full."},
      {id:"supurge", em:"cz-esupurge", lb:"Vacuum cleaner", x:24, y:86, drag:true, look:"A powerful vacuum cleaner."},
      {id:"terlik", em:"🩴", lb:"Slipper", x:72, y:86, drag:true, look:"Mom's slipper."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="fener>dolap"){ s.gordun=true; return {type:"progress", msg:"You shine the light... there it is! 💸", flash:"dolap"}; }
      if(k==="bant>cetvel"){ s.bantli=true; return {type:"progress", msg:"You turned the tape inside out and stuck it to the tip of the ruler 📏", flash:"cetvel"}; }
      if(k==="cetvel>dolap"){ if(!s.gordun) return {msg:"You poked around in the dark and pulled out a dust bunny 🤧"}; if(!s.bantli) return {msg:"The ruler touches the money but pushes it even farther in!"}; return {type:"win", msg:"The money stuck to the tape and you pulled it out! 💸😄"}; }
      if(d==="supurge") return {msg:"The vacuum swallowed the money! 😱 You don't want to dig through the dust bag."};
      if(k==="terlik>dolap") return {msg:"The slipper is too thick, it doesn't fit!"};
      return null;
    }
  },
  {
    il: "Denizli",
    title: "Entering Pamukkale! 🏞️",
    story: "You've arrived at the snow-white terraces of Pamukkale. The guard stopped you at the gate!",
    bg: "linear-gradient(180deg,#e6f7ff 0%,#ffffff 60%,#bfe9ff 100%)",
    hint: "Shoes are not allowed, they damage the white stone. Where do you put the shoes you took off? And the sun is very strong!",
    win: "You put your shoes in the bag, your hat on your head and walked barefoot into the white water. Magnificent!",
    items: [
      {id:"traverten", em:"🏞️", lb:"White terraces", x:76, y:24, target:true, look:"Snow-white limestone terraces with warm water flowing down."},
      {id:"gorevli", em:"👮", lb:"Guard", x:28, y:24, target:true, look:"\"No shoes beyond this point!\""},
      {id:"sen", em:s=> s.cikardi ? "🦶" : "👟", lb:s=> (s.cikardi ? "You (barefoot)" : "You (with shoes)") + (s.sapka ? " 🧢" : ""), x:50, y:52, drag:true, target:true, look:"Are you ready?"},
      {id:"poset", em:"cz-poset", lb:s=> s.cikardi ? "Bag (shoes inside)" : "Empty bag", x:16, y:70, drag:true, look:"A plastic bag."},
      {id:"sapka", em:"🧢", lb:"Hat", x:84, y:70, drag:true, show:s=>!s.sapka, look:"Protects you from the sun."},
      {id:"terlik", em:"🩴", lb:"Slipper", x:36, y:86, drag:true, look:"A beach slipper."},
      {id:"corap", em:"🧦", lb:"Socks", x:64, y:86, drag:true, look:"White socks."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="poset>sen"){ if(s.cikardi) return {type:"info", msg:"Your shoes are already in the bag."}; s.cikardi=true; return {type:"progress", msg:"You took off your shoes and put them in the bag 🛍️", flash:"sen"}; }
      if(k==="sapka>sen"){ s.sapka=true; return {type:"progress", msg:"You put on your hat. No more trouble with the sun 🧢", flash:"sen"}; }
      if(k==="sen>traverten"){ if(!s.cikardi) return {msg:"Guard: \"Not with shoes! They damage the stone.\" 👮"}; if(!s.sapka) return {msg:"The sun is right above you, your head is burning! ☀️ Put something on."}; return {type:"win", msg:"Barefoot, hat on, into the warm water. Wonderful! 🏞️"}; }
      if(k==="terlik>sen") return {msg:"Guard: \"No slippers either!\""};
      if(k==="corap>sen") return {msg:"You'd slip in socks, and socks aren't allowed either!"};
      if(k==="sen>gorevli") return {msg:"The guard smiled: \"You know the rules, don't you?\""};
      return null;
    }
  },
  {
    title: "The flower is wilting! 🌱",
    story: "Mom's favorite flower is hanging its head. Save it before she comes home tonight!",
    bg: "linear-gradient(180deg,#e4f8e0 0%,#b5e3a8 100%)",
    hint: "A flower needs two things: water and sun. But what will you carry the water in? And not every drink is good for flowers!",
    win: "You carried water in a glass, watered the flower and put it in the sun. It's standing tall again, and mom is delighted!",
    items: [
      {id:"pencere", em:"🪟", lb:"Sunny window", x:80, y:20, target:true, look:"The sun is shining brightly."},
      {id:"musluk", em:"🚰", lb:"Tap", x:20, y:22, target:true, look:"Clean water."},
      {id:"saksi", em:s=> s.done ? "🌷" : "🥀", lb:s=> s.sulandi ? "Flower (watered)" : "Wilted flower", x:50, y:48, drag:true, target:true, look:"The soil is bone dry and it's in a dark corner."},
      {id:"bardak", em:"cz-bardak", lb:s=> s.su ? "Glass of water" : "Empty glass", x:18, y:72, drag:true, look:"A drinking glass."},
      {id:"kola", em:"🥤", lb:"Cola", x:44, y:84, drag:true, look:"Ice cold cola."},
      {id:"cay", em:"🍵", lb:"Hot tea", x:68, y:84, drag:true, look:"Freshly brewed."},
      {id:"gubre", em:"🧂", lb:"Salt", x:86, y:66, drag:true, look:"A salt shaker."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="bardak>musluk"){ s.su=true; return {type:"progress", msg:"You filled the glass 💧", flash:"bardak"}; }
      if(k==="bardak>saksi"){ if(!s.su) return {msg:"The glass is empty!"}; s.sulandi=true; return {type:"progress", msg:"You watered the soil. But it's still in the dark... 🌑", flash:"saksi"}; }
      if(k==="saksi>pencere"){ if(!s.sulandi) return {msg:"You put it in the sun, but the soil is bone dry. It wilted even more! ☀️🥀"}; s.done=true; return {type:"win", msg:"With water and sun, the flower is standing tall again! 🌷"}; }
      if(k==="kola>saksi") return {msg:"Cola for a flower?! The sugar attracted ants 🐜"};
      if(k==="cay>saksi") return {msg:"Hot tea would burn the roots! 😱"};
      if(k==="gubre>saksi") return {msg:"Don't put salt in the soil, the flower will dry out completely!"};
      return null;
    }
  },
  {
    il: "Çanakkale",
    title: "The ferry is leaving! ⛴️",
    story: "You have to catch the ferry in Çanakkale. Your wallet is in the car, the glove box is locked and there's a line at the ticket office!",
    bg: "linear-gradient(180deg,#cfeeff 0%,#6cc0ef 100%)",
    hint: "The money is in the wallet, and the wallet is in the locked glove box. No ticket, no boarding. And watch out for the seagulls!",
    win: "You opened the glove box, bought the ticket and drove up the ramp. Time for tea with a sea view!",
    items: [
      {id:"feribot", em:"⛴️", lb:"Ferry", x:76, y:16, target:true, look:"Toooot! Last call."},
      {id:"gorevli", em:"🧑‍✈️", lb:"Ramp attendant", x:76, y:44, target:true, look:"\"Tickets, please!\""},
      {id:"gise", em:"🎫", lb:"Ticket office", x:22, y:22, target:true, look:"Clerk: \"Cash or card!\""},
      {id:"torpido", em:"🚗", lb:s=> s.acik ? "Glove box (open)" : "Glove box (locked)", x:22, y:50, target:true, look:"The glove box of your car."},
      {id:"anahtar", em:"🔑", lb:"Car keys", x:46, y:66, drag:true, look:"There's also a small glove box key on the ring."},
      {id:"cuzdan", em:"👛", lb:"Wallet", x:22, y:74, drag:true, show:s=>s.acik && !s.bilet, look:"There's money inside."},
      {id:"bilet", em:"🎟️", lb:"Ferry ticket", x:22, y:74, drag:true, show:s=>s.bilet, look:"One way, with a car."},
      {id:"simit", em:"🥯", lb:"Simit", x:70, y:76, drag:true, look:"The seagulls are watching this 👀"},
      {id:"kamera", em:"📷", lb:"Camera", x:46, y:86, drag:true, look:"For the view."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="anahtar>torpido"){ s.acik=true; return {type:"progress", msg:"You opened the glove box with the small key, and there's your wallet! 👛", flash:"cuzdan"}; }
      if(k==="cuzdan>gise"){ s.bilet=true; return {type:"progress", msg:"You bought the ticket 🎟️", flash:"bilet"}; }
      if(k==="bilet>gorevli" || k==="bilet>feribot") return {type:"win", msg:"The attendant scanned the ticket: \"Have a nice trip!\" ⛴️"};
      if(k==="anahtar>gise") return {msg:"Clerk: \"We don't sell tickets for keys 😄\""};
      if(d==="simit") return {msg:"You held up the simit and a flock of seagulls dived on it! 🐦🐦🐦 You lost time."};
      if(d==="kamera") return {msg:"Photos later! You're missing the ferry 📸"};
      if(t==="gorevli" || t==="feribot") return {msg:"\"No ticket, no boarding!\""};
      if(t==="torpido") return {msg:"The glove box is locked."};
      return null;
    }
  },
  {
    title: "Holiday morning rush! 🎉",
    story: "It's the morning of the holiday! The guests are about to arrive: the shirt is wrinkled, the shoes are dusty and the candy dish is empty!",
    bg: "linear-gradient(180deg,#fff0d4 0%,#ffc56b 55%,#ff8a5c 100%)",
    hint: "Three jobs: the iron has to heat up first (plug it in!), polish for the shoes, candy for the dish. When it's all done, the guests arrive.",
    win: "Shirt ironed, shoes shining, candy dish full. Ding dong: \"Happy holidays!\" 🎉",
    items: [
      {id:"gomlek", em:"👔", lb:s=> s.utulu ? "Shirt (ironed ✔)" : "Shirt (wrinkled)", x:18, y:20, target:true, look:"Wrinkles everywhere!"},
      {id:"ayakkabi", em:"👞", lb:s=> s.boyali ? "Shoes (shiny ✔)" : "Shoes (dusty)", x:50, y:20, target:true, look:"Covered in dust."},
      {id:"tabak", em:"🍽️", lb:s=> s.ikram ? "Candy dish (full ✔)" : "Candy dish (empty)", x:82, y:20, target:true, look:"A crystal dish."},
      {id:"priz", em:"cz-priz", lb:"Wall socket", x:82, y:46, target:true, look:"A free socket."},
      {id:"utu", em:"cz-utu", lb:s=> s.sicak ? "Iron (hot)" : "Iron (cold)", x:18, y:50, drag:true, look:s=> s.sicak ? "Steam is coming out!" : "It's not plugged in, ice cold."},
      {id:"boya", em:"🥫", lb:"Shoe polish", x:50, y:52, drag:true, look:"Shoe polish with a brush."},
      {id:"seker", em:"🍬", lb:"Holiday candy", x:16, y:80, drag:true, look:"Hard candy and Turkish delight!"},
      {id:"fon", em:"cz-fon", lb:"Hair dryer", x:62, y:80, drag:true, look:"Blows hot air."},
      {id:"tuz", em:"🧂", lb:"Salt", x:40, y:86, drag:true, look:"A salt shaker."},
      {id:"top", em:"🏀", lb:"Ball", x:86, y:86, drag:true, look:"A basketball."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      const bitti=()=> s.utulu && s.boyali && s.ikram;
      const ok=(msg,fl)=> bitti() ? {type:"win", msg:"Ding dong! The guests are here and everything is ready! 🎉"} : {type:"progress", msg, flash:fl};
      if(k==="utu>priz"){ s.sicak=true; return {type:"progress", msg:"You plugged in the iron and it's heating up... pssst ♨️", flash:"utu"}; }
      if(k==="utu>gomlek"){ if(!s.sicak) return {msg:"A cold iron doesn't remove wrinkles! Plug it in first."}; s.utulu=true; return ok("The shirt looks perfect 👔","gomlek"); }
      if(k==="boya>ayakkabi"){ s.boyali=true; return ok("The shoes shine like a mirror 👞✨","ayakkabi"); }
      if(k==="seker>tabak"){ s.ikram=true; return ok("The candy dish is full 🍬","tabak"); }
      if(k==="fon>gomlek") return {msg:"A hair dryer doesn't remove wrinkles, the shirt just flutters 😅"};
      if(k==="tuz>tabak") return {msg:"Offering salt to your guests?! 😂"};
      if(d==="top") return {msg:"No ball games on holiday morning, get ready first! 🏀"};
      if(k==="boya>gomlek") return {msg:"You put shoe polish on the shirt!! 😱 Luckily there was a spare one..."};
      return null;
    }
  }
];
window.DECOYS = {
  0:[{em:"🧃",lb:"Fruit juice",look:"Sour cherry juice.",no:"Juice instead of tea for the guest? How rude 😅"},{em:"🔦",lb:"Flashlight",look:"The batteries are full.",no:"You can't light a stove with a flashlight 🔦"}],
  1:[{em:"💳",lb:"Credit card",look:"Dad's card.",no:"Driver: \"No cards on the minibus!\""},{em:"🍫",lb:"Chocolate",look:"Hazelnut chocolate.",no:"You can't pay the fare with chocolate 😄"}],
  2:[{em:"📺",lb:"Tablet",look:"A cartoon is on.",no:"The light of the screen woke the baby up even more!"},{em:"🧸",lb:"Teddy bear",look:"A fluffy teddy bear.",no:"The baby hugged the teddy... but can't sleep with this noise."}],
  3:[{em:"🪣",lb:"Bucket",look:"An empty bucket.",no:"The bucket doesn't reach the top, the apricots are still far away."},{em:"🧤",lb:"Glove",look:"A gardening glove.",no:"You can't climb a tree with a glove 😅"}],
  4:[{em:"🗺️",lb:"Old map",look:"A map of a different city!",no:"The tourist looked at the map: \"This is Ankara?!\" 😂"},{em:"🎒",lb:"Backpack",look:"Your backpack.",no:"A backpack doesn't give directions."}],
  5:[{em:"🔨",lb:"Hammer",look:"A heavy hammer.",no:"The jar would break and you'd have glass in your chickpeas! 😱"},{em:"🧊",lb:"Ice",look:"Ice cubes.",no:"The cold made the lid even tighter 🥶"}],
  6:[{em:"📱",lb:"Phone",look:"There's no remote control app.",no:"You have no remote control app on your phone 📱"},{em:"🧲",lb:"Magnet",look:"A fridge magnet.",no:"A magnet won't find the remote 😄"}],
  7:[{em:"📎",lb:"Paper clip",look:"A small paper clip.",no:"The paper clip doesn't hold on the sash, it slipped off."},{em:"🩹",lb:"Band-aid",look:"A kids' band-aid.",no:"Sticking gold on with a band-aid? 😂"}],
  8:[{em:"🍋",lb:"Lemon cologne",look:"Holiday cologne!",no:"The cologne smells great, but the kids are waiting for candy 🍬"},{em:"🍞",lb:"Bread",look:"Fresh bread.",no:"Bread for the kids on a holiday? 😄"}],
  9:[{em:"🖍️",lb:"Crayon",look:"A red crayon.",no:"You can't write an exam with a crayon!"},{em:"🦷",lb:"Tooth",look:"Well... your own tooth.",no:"Sharpening a pencil with your teeth?! 😬"}],
  10:[{em:"🧥",lb:"Coat",look:"A thick coat.",no:"A coat protects you, not the laundry!"},{em:"🪭",lb:"Hand fan",look:"A fancy hand fan.",no:"You can't fan a cloud away 😄"}],
  11:[{em:"💍",lb:"Ring",look:"Mom's ring!",no:"Don't trade mom's ring! 😱"},{em:"🎫",lb:"Lottery ticket",look:"Last week's ticket.",no:"Seller: \"But this ticket didn't win!\""}],
  12:[{em:"🎈",lb:"Balloon",look:"A red balloon.",no:"The cat saw the balloon and climbed even higher 🙀"},{em:"📯",lb:"Whistle",look:"A referee's whistle.",no:"The whistle scared the cat and it climbed even higher!"}],
  13:[{em:"📻",lb:"Radio",look:"An old radio.",no:"A radio doesn't give you internet 📻"},{em:"🔋",lb:"Power bank",look:"An empty power bank.",no:"The power bank is empty 🪫"}],
  14:[{em:"🧊",lb:"Ice tray",look:"Frozen in the freezer.",no:"Ice would freeze the syrup and make the baklava soggy!"},{em:"🍴",lb:"Fork",look:"A metal fork.",no:"The fork got hot too and burned your hand! 🔥"}],
  15:[{em:"💧",lb:"Hot water",look:"Boiling water.",no:"Never pour boiling water on icy glass, it cracks! 💥"},{em:"🔨",lb:"Hammer",look:"A heavy hammer.",no:"You'll break the glass! 😱"}],
  16:[{em:"🧹",lb:"Broom",look:"A broom.",no:"Sweeping it under the rug is not a solution 😄"},{em:"🛋️",lb:"Cushion",look:"A fluffy cushion.",no:"You can't hide dirty plates with a cushion!"}],
  17:[{em:"🎧",lb:"Earphones",look:"Wireless earphones.",no:"Earphones don't charge a phone 🎧"},{em:"🗞️",lb:"Newspaper",look:"Yesterday's newspaper.",no:"There are no directions in a newspaper!"}],
  18:[{em:"🪁",lb:"Kite",look:"A colorful kite.",no:"The wind took the kite too! 🪁"},{em:"🍦",lb:"Ice cream",look:"About to melt.",no:"Ice cream doesn't reach the hat 😅"}],
  19:[{em:"cz-fon",lb:"Hair dryer",look:"A hair dryer.",no:"The hair dryer made the fire even bigger! 🔥"},{em:"🥤",lb:"Cola",look:"Ice cold cola.",no:"You don't pour cola on meat bread! 😱"}],
  20:[{em:"🧗",lb:"Climbing rope",look:"A short rope.",no:"Climbing 8 floors?! Never! 😱"},{em:"📞",lb:"Landline phone",look:"The line is dead.",no:"The landline doesn't work."}],
  21:[{em:"⏰",lb:"Alarm clock",look:"The battery is dead.",no:"The clock's battery is dead, it won't ring!"},{em:"🔔",lb:"Bell",look:"A bicycle bell.",no:"The bell is too quiet, nobody woke up."}],
  22:[{em:"🧴",lb:"Bug spray",look:"Chemical spray.",no:"No bug spray near the food! 🤢"},{em:"🔥",lb:"BBQ tongs",look:"Tongs.",no:"Picking up ants one by one? There are thousands! 🐜"}],
  23:[{em:"🫒",lb:"Olive oil",look:"Extra virgin olive oil.",no:"Olive oil on this kebab?! Bursa would never forgive you 😱"},{em:"🥛",lb:"Ayran",look:"Foamy ayran, a cold yogurt drink.",no:"You drink ayran with it, you don't pour it on top 😄"}],
  24:[{em:"📰",lb:"Newspaper",look:"A thick newspaper.",no:"The newspaper got wet right away and fell apart."},{em:"👢",lb:"Boots",look:"Short rain boots.",no:"The boots keep your feet dry, but the splash from the side soaked your suit!"}],
  25:[{em:"🐟",lb:"Fish",look:"Fresh fish.",no:"The cat grabbed the fish... and the cheese too! 😱"},{em:"🥛",lb:"Milk",look:"A bowl of milk.",no:"The cat drank the milk and turned back to the cheese 🧀"}]
};

function parca(s){ const dk=s.dk||0, yk=s.yk||0; return (dk===0?1:2*dk)*(yk+1); }
function ad(x){ return {kA:"Pouch A",kB:"Pouch B",kC:"Pouch C",a1:"Gold coin 1",a2:"Gold coin 2",a3:"Gold coin 3"}[x]||x; }
window.LEVELS_EK = [
  {
    il: "İstanbul",
    title: "Seagull attack on the ferry! 🕊️",
    story: "You're on the ferry with a warm simit in your hand. But seagulls are circling above you, ready to snatch it as soon as you take a bite!",
    bg: "linear-gradient(180deg,#bfe4ff 0%,#7cc4f2 60%,#3d8fd1 100%)",
    hint: "You can't chase seagulls away, but you can lure them somewhere else. Throw a small piece of the simit far out into the sea!",
    win: "You threw a small piece into the sea and the seagulls flew after it. Now you can enjoy your tea and simit!",
    items: [
      {id:"martilar", em:"🕊️", lb:s=> s.uzak ? "Seagulls (far away)" : "Seagulls (above you)", x:s=> s.uzak ? 80 : 50, y:s=> s.uzak ? 22 : 16, target:true, look:s=> s.uzak ? "They're after the piece of simit in the sea!" : "Eyes on your simit. They're very brave!"},
      {id:"sen", em:"🧑", lb:"You", x:24, y:40, target:true, look:"You're hungry and the simit smells delicious."},
      {id:"deniz", em:"🌊", lb:"Sea (far away)", x:80, y:40, target:true, look:"Foamy water behind the ferry."},
      {id:"simit", em:"🥯", lb:"Simit", x:46, y:58, drag:true, look:"A lovely sesame bread ring."},
      {id:"parca", em:"🍞", lb:"Piece of simit", x:22, y:80, drag:true, show:s=>s.parca && !s.uzak, look:"A small piece you broke off the simit."},
      {id:"cay", em:"🍵", lb:"Tea", x:58, y:84, drag:true, look:"Ferry tea, nice and hot."}
    ],
    decoys:[{em:"☂️",lb:"Umbrella",look:"A closed umbrella.",no:"You opened the umbrella and the wind turned it inside out! 🌬️"},{em:"📢",lb:"Whistle",look:"A plastic whistle.",no:"The seagulls weren't scared of the whistle at all. Even more came!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="simit>sen"){
        if(s.uzak) return {type:"win", msg:"The seagulls are far away and you're eating your simit. Bliss! 🥯"};
        if(!s.parca){ s.parca=true; return {type:"progress", msg:"You broke a small piece off the simit. What could you do with it? 🤔", flash:"parca"}; }
        return {msg:"You lift the simit to your mouth... a seagull dives and almost snatches it! 😱"};
      }
      if(k==="parca>deniz"){ s.uzak=true; return {type:"progress", msg:"You threw the piece far away and all the seagulls flew after it! 🕊️💨", flash:"martilar"}; }
      if(k==="parca>martilar") return {msg:"You dropped the piece next to you and even more seagulls came! 😩"};
      if(k==="simit>martilar") return {msg:"A seagull grabbed the whole simit and flew away! 😭 Luckily you had another one in your bag..."};
      if(k==="simit>deniz") return {msg:"Throwing the whole simit into the sea?! Then there's nothing left for you 😅"};
      if(k==="cay>sen") return {msg:"Tea is nice, but not without the simit! And the seagulls are still above you."};
      if(k==="cay>martilar") return {msg:"Seagulls don't drink tea 😂"};
      return null;
    }
  },
  {
    il: "Ankara",
    title: "The boiler shows an error! 🥶",
    story: "It's freezing in Ankara and the house is ice cold. The boiler says 'Low pressure' and the radiators are only half warm!",
    bg: "linear-gradient(180deg,#e6eef8 0%,#b9cbe3 100%)",
    hint: "The order matters: letting air out of the radiator lowers the pressure. Air first, then fill up the pressure, and reset the boiler last.",
    win: "You let the air out, brought the pressure to 1.5 and reset the boiler. The house is nice and warm!",
    items: [
      {id:"kombi", em:"cz-kombi", lb:s=> s.basinc ? "Boiler (pressure 1.5)" : "Boiler (pressure 0.3!)", x:22, y:26, target:true, look:s=> s.basinc ? "The needle is in the green." : "The needle is in the red: the pressure is too low!"},
      {id:"petek", em:"cz-radyator", lb:s=> s.hava ? "Radiator (air let out)" : "Radiator (cold at the top)", x:76, y:26, target:true, look:s=> s.hava ? "Ready to get warm from top to bottom." : "Warm at the bottom, ice cold at the top. There's air inside!"},
      {id:"anahtar", em:"🔑", lb:"Radiator key", x:18, y:60, drag:true, look:"It opens the small screw at the corner of the radiator."},
      {id:"vana", em:"🚰", lb:"Filling valve", x:48, y:62, drag:true, look:"The blue tap under the boiler. It lets water into the system."},
      {id:"reset", em:"🔘", lb:"Reset button", x:80, y:62, drag:true, look:"Restarts the boiler."},
      {id:"kova", em:"🪣", lb:"Small bowl", x:50, y:86, drag:true, look:"To catch the water dripping from the radiator."}
    ],
    decoys:[{em:"🔨",lb:"Hammer",look:"A heavy hammer.",no:"Don't hit the boiler! Calling a repairman would be cheaper 😬"},{em:"🕯️",lb:"Candle",look:"A pack of candles.",no:"Candles won't heat a house 🕯️"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="anahtar>petek"){ s.hava=true; const vardi=s.basinc; s.basinc=false; return {type:"progress", msg:vardi ? "Psssst... the air came out, then water. But the pressure dropped again! 😩" : "Psssst... the air came out. When water came, you closed the screw 💧", flash:"petek"}; }
      if(k==="vana>kombi"){ s.basinc=true; return {type:"progress", msg:"You opened the valve slowly and closed it when the needle reached 1.5 ✔", flash:"kombi"}; }
      if(k==="reset>kombi"){
        if(s.hava && s.basinc) return {type:"win", msg:"The boiler rumbled and the radiators got warm from top to bottom! 🔥🏠"};
        if(!s.basinc) return {msg:"You pressed reset, but the pressure is too low. Another error ❌"};
        return {msg:"The boiler is running, but the radiators are only half warm. There's air inside!"};
      }
      if(k==="vana>petek") return {msg:"The valve is under the boiler, not on the radiator!"};
      if(k==="anahtar>kombi") return {msg:"The radiator key doesn't fit the boiler 🔑"};
      if(k==="kova>petek") return {type:"info", msg:"You put the bowl under the radiator. Now you can let the air out."};
      if(d==="kova") return {msg:"The bowl is no use here."};
      return null;
    }
  },
  {
    il: "Adana",
    title: "Stain on the white shirt! 🟣",
    story: "The wedding is in an hour. A huge purple carrot juice stain on your snow-white shirt! And you don't have another one.",
    bg: "linear-gradient(180deg,#fff0f6 0%,#f3c6dd 100%)",
    hint: "Hot water sets the stain! Cold water first, then lemon. And to dry it, use the Adana sun, not the iron.",
    win: "Cold water, lemon and the Adana sun! The shirt is snow white and you made it to the wedding.",
    items: [
      {id:"gomlek", em:"👔", lb:s=> s.temiz ? "Shirt (wet, clean)" : s.islak ? "Shirt (wet, stained)" : "Shirt (purple stain)", x:30, y:28, drag:true, target:true, look:s=> s.temiz ? "The stain is gone! But it's soaking wet." : "A huge purple stain right on the chest."},
      {id:"ip", em:"🧵", lb:"Line on the balcony", x:78, y:22, target:true, look:"Right in the Adana sun. 40 degrees!"},
      {id:"soguk", em:"🚿", lb:"Cold water", x:16, y:62, drag:true, look:"Ice cold water from the tap."},
      {id:"sicak", em:"cz-kaynar", lb:"Boiling water", x:44, y:66, drag:true, look:"Freshly boiled water in the kettle."},
      {id:"limon", em:"🍋", lb:"Lemon", x:72, y:58, drag:true, look:"A juicy lemon."},
      {id:"utu", em:"cz-utu", lb:"Iron", x:84, y:84, drag:true, look:"A hot iron."}
    ],
    decoys:[{em:"🖊️",lb:"White pen",look:"A correction pen.",no:"Correction fluid on a shirt?! 😂"},{em:"🧴",lb:"Perfume",look:"Dad's perfume.",no:"Perfume doesn't remove stains, now it's just a stain that smells nice 😅"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="soguk>gomlek"){ if(s.islak) return {type:"info", msg:"It's already wet."}; s.islak=true; return {type:"progress", msg:"You rinsed the stain from behind with cold water. It got a bit lighter 💧", flash:"gomlek"}; }
      if(k==="limon>gomlek"){ if(!s.islak) return {msg:"You squeezed lemon on the dry stain. It didn't do much. How about wetting it first?"}; s.temiz=true; return {type:"progress", msg:"You squeezed the lemon and rubbed... the purple stain is gone! ✨", flash:"gomlek"}; }
      if(k==="sicak>gomlek") return {msg:"The boiling water set the stain in the fabric! 😱 Luckily there was a spare shirt in the closet..."};
      if(k==="gomlek>ip"){ if(s.temiz) return {type:"win", msg:"The Adana sun dried it in 10 minutes! Snow white 👔☀️"}; return {msg:"If you hang it up with the stain, the sun will set it even more!"}; }
      if(k==="utu>gomlek") return s.temiz ? {msg:"You can't dry a wet shirt with an iron, all you got was a cloud of steam! Hang it in the sun."} : {msg:"You ironed over the stain! Now it's there forever 😩"};
      return null;
    }
  },
  {
    il: "Manisa",
    title: "It's raining candy! 🍬",
    story: "The candy festival in Manisa! Wrapped spiced candy is thrown from the dome of the mosque. Everyone is grabbing some, but you can't catch a single one!",
    bg: "linear-gradient(180deg,#ffe9c2 0%,#f6b26b 100%)",
    hint: "The locals don't catch it by hand. Open something, turn it UPSIDE DOWN and you have a giant basket!",
    win: "You opened the umbrella, turned it upside down and the candy rained in! Just like a local.",
    items: [
      {id:"kubbe", em:"🕌", lb:"Dome (candy falling)", x:50, y:18, target:true, look:"Colorful candy is raining down from above!"},
      {id:"sen", em:"🙋", lb:"You", x:24, y:46, target:true, look:"Your arms are in the air, but you miss every time."},
      {id:"semsiye", em:s=> s.ters ? "🥣" : s.acik ? "☂️" : "🌂", lb:s=> s.ters ? "Upside-down umbrella" : s.acik ? "Open umbrella" : "Closed umbrella", x:76, y:48, drag:true, look:s=> s.ters ? "It's like a giant bowl!" : "Mom's big umbrella."},
      {id:"sapka", em:"👒", lb:"Straw hat", x:18, y:82, drag:true, look:"A small hat."},
      {id:"el", em:"✋", lb:"Your hand", x:46, y:80, drag:true, look:"For opening and turning things."},
      {id:"anne", em:"👩", lb:"Mom", x:80, y:82, target:true, look:"\"Bring me some candy too, it's good for you!\""}
    ],
    decoys:[{em:"🧺",lb:"Small basket",look:"A small basket you carry in your hand.",no:"The basket is too small, the candy fell outside!"},{em:"🎒",lb:"Bag",look:"A bag with a zipper.",no:"The opening of the bag is too narrow, no candy got in."}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>semsiye"){
        if(!s.acik){ s.acik=true; return {type:"progress", msg:"You opened the umbrella ☂️ Now what?", flash:"semsiye"}; }
        if(!s.ters){ s.ters=true; return {type:"progress", msg:"You turned the umbrella UPSIDE DOWN and got a giant bowl! 🥣", flash:"semsiye"}; }
        return {type:"info", msg:"The umbrella is ready!"};
      }
      if(k==="semsiye>kubbe" || k==="semsiye>sen"){
        if(s.ters) return {type:"win", msg:"The candy rained into the umbrella! A whole armful of it 🍬🍬🍬"};
        if(s.acik) return {msg:"The candy bounced off the open umbrella and went to everyone else 😂"};
        return {msg:"Catching candy with a closed umbrella? 😄"};
      }
      if(k==="sapka>kubbe" || k==="sapka>sen") return {msg:"One piece landed in the hat, the rest landed on your head 😅"};
      if(k==="el>kubbe" || k==="el>sen") return {msg:"You tried with your hands, but it all slipped through your fingers!"};
      if(t==="anne") return {msg:"You don't have any candy for mom yet!"};
      return null;
    }
  },
  {
    il: "Nevşehir",
    title: "Break the clay pot! 🏺",
    story: "Guests at the table in Cappadocia. The pottery kebab is fresh out of the fire and very hot. Break the pot and get the kebab onto the plate!",
    bg: "linear-gradient(180deg,#ffe2c4 0%,#e8a66b 100%)",
    hint: "Don't touch the hot pot with bare hands! Hold it with a thick cloth, bring it over the plate and tap the NECK with the hammer, not the middle.",
    win: "You held it with the cloth over the plate and tapped the neck. The kebab poured onto the plate and the guests applauded!",
    items: [
      {id:"testi", em:"🏺", lb:s=> s.tutuldu ? "Pot (held with cloth)" : "Hot clay pot", x:50, y:28, drag:true, target:true, look:"Fresh out of the fire and steaming! The top is sealed with dough."},
      {id:"tabak", em:"🍽️", lb:s=> s.ustunde ? "Plate (pot above it)" : "Serving plate", x:22, y:58, target:true, look:"A big, deep plate."},
      {id:"bez", em:"🧣", lb:"Thick cloth", x:80, y:56, drag:true, look:"A thick cloth, folded several times."},
      {id:"cekic", em:"🔨", lb:"Small hammer", x:46, y:84, drag:true, look:"A special little hammer for breaking the pot."},
      {id:"misafir", em:"👨‍👩‍👧", lb:"Guests", x:82, y:22, target:true, look:"\"Come on, let's see you break it!\""},
      {id:"el", em:"✋", lb:"Your hand", x:16, y:84, drag:true, look:"Your bare hand."}
    ],
    decoys:[{em:"🧊",lb:"Ice",look:"Ice cubes.",no:"Ice on a hot pot makes it crack and fly everywhere! 💥"},{em:"🔪",lb:"Knife",look:"A bread knife.",no:"You can't break a pot with a knife, now the knife is dull 😅"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>testi") return {msg:"Ouch! You touched the hot pot with bare hands! 🔥 Luckily you held your hand under cold water."};
      if(k==="bez>testi"){ s.tutuldu=true; return {type:"progress", msg:"You wrapped the pot in the thick cloth. Now you can hold it 🧣", flash:"testi"}; }
      if(k==="testi>tabak"){ if(!s.tutuldu) return {msg:"You can't lift the pot with bare hands, it's hot! 🔥"}; s.ustunde=true; return {type:"progress", msg:"You tilted the pot and held it over the plate.", flash:"tabak"}; }
      if(k==="cekic>testi" || k==="cekic>tabak"){
        if(!s.tutuldu) return {msg:"The pot is standing on the stone. Break it now and the kebab lands on the floor!"};
        if(!s.ustunde) return {msg:"If you break it in the air, the kebab will land on your guests! 😱 Hold it over the plate."};
        return {type:"win", msg:"Tap! The neck broke cleanly and the kebab poured onto the plate 🏺🍖"};
      }
      if(k==="testi>misafir") return {msg:"Handing the hot pot to a guest?! 😱"};
      if(k==="cekic>misafir") return {msg:"You don't hand a hammer to a guest 😄"};
      return null;
    }
  },
  {
    title: "The oil is on fire! 🔥",
    story: "You were on the phone while frying potatoes, and the oil in the pan caught fire! The flames are rising!",
    bg: "linear-gradient(180deg,#fff1e0 0%,#ffc49b 100%)",
    hint: "NEVER pour water on burning oil, it explodes! Turn off the stove first, then cover the pan with a lid. Without air, the flame goes out.",
    win: "You turned off the stove and put the lid on. The flame ran out of air and went out. You stayed calm, well done!",
    items: [
      {id:"tava", em:"🍳", lb:s=> s.sondu ? "Pan (fire out)" : "Pan (on fire!) 🔥", x:44, y:28, target:true, look:"The oil is burning and the flames are rising!"},
      {id:"dugme", em:"🎛️", lb:s=> s.kapali ? "Stove knob (off)" : "Stove knob (on)", x:80, y:30, target:true, look:"The gas knob of the stove."},
      {id:"su", em:"🥛", lb:"Glass of water", x:14, y:58, drag:true, look:"A glass of water."},
      {id:"kapak", em:"cz-kapak", lb:"Pot lid", x:44, y:62, drag:true, look:"A lid that fits the pan perfectly."},
      {id:"el", em:"✋", lb:"Your hand", x:76, y:62, drag:true, look:"You can turn the knob with your hand."},
      {id:"un", em:"🌾", lb:"Flour", x:26, y:86, drag:true, look:"A bag of flour."}
    ],
    decoys:[{em:"cz-fon",lb:"Hair dryer",look:"A hair dryer.",no:"The hair dryer fanned the flames! 🔥🔥 Never!"},{em:"🧴",lb:"Deodorant",look:"Spray deodorant.",no:"Sprays are flammable! Never spray them near fire 😱"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="su>tava") return {msg:"STOP! Never pour water on burning oil, it explodes into a fireball! 💥 Luckily you stopped at the last moment."};
      if(k==="un>tava") return {msg:"Flour dust burns, the flames shot up! 😱 Flour is the wrong choice too."};
      if(k==="el>tava") return {msg:"Don't try to carry a burning pan! The oil splashes and burns you 🔥"};
      if(k==="el>dugme"){ s.kapali=true; return {type:"progress", msg:"You turned off the stove and the gas ✔ But the oil in the pan is still burning!", flash:"dugme"}; }
      if(k==="kapak>tava"){
        if(!s.kapali) return {msg:"You put the lid on, but the stove is still heating from below and the oil will catch fire again! Turn off the stove first."};
        s.sondu=true; return {type:"win", msg:"You put the lid on and the flame ran out of air. Bravo, cool-headed firefighter! 🧯"};
      }
      if(k==="kapak>dugme") return {msg:"You can't turn a knob with a lid 😅"};
      return null;
    }
  },
  {
    title: "Three switches, one bulb! 💡",
    story: "There are 3 switches in the basement, but only one turns on the lamp in the room upstairs. You can't see the room, and you can go up ONLY ONCE!",
    bg: "linear-gradient(180deg,#e9e4ff 0%,#b5a8f0 100%)",
    hint: "A burning bulb gives light, but it also gets HOT! Turn one switch on, wait a while, then turn it off. Turn on another one and go up. Touch the bulb!",
    win: "Light + heat, and you found it in one go! Even the electrician was amazed.",
    items: [
      {id:"d1", em:s=> s.a1 ? "cz-dugme1" : "cz-dugme0", lb:s=> "1: "+(s.a1?"on":"off"), x:16, y:22, target:true, look:"An old-fashioned switch."},
      {id:"d2", em:s=> s.a2 ? "cz-dugme1" : "cz-dugme0", lb:s=> "2: "+(s.a2?"on":"off"), x:50, y:22, target:true, look:"An old-fashioned switch."},
      {id:"d3", em:s=> s.a3 ? "cz-dugme1" : "cz-dugme0", lb:s=> "3: "+(s.a3?"on":"off"), x:84, y:22, target:true, look:"An old-fashioned switch."},
      {id:"merdiven", em:"cz-basamak", lb:s=> s.girdi ? "You went upstairs" : "Stairs up", x:84, y:52, target:true, look:"Leads to the room upstairs. Only once!"},
      {id:"lamba", em:"💡", lb:s=> s.gozlem, x:50, y:52, target:true, show:s=>s.girdi, look:s=> s.gozlem},
      {id:"el", em:"👆", lb:"Your finger", x:16, y:80, drag:true, look:"For pressing switches."},
      {id:"saat", em:"⏳", lb:"Wait 10 minutes", x:44, y:82, drag:true, look:"An hourglass. Drag it to the stairs to sit down and wait."},
      {id:"sen", em:"🚶", lb:"You", x:72, y:82, drag:true, look:"You're ready to go up."},
      {id:"etiket", em:"🏷️", lb:"'LAMP' label", x:16, y:52, drag:true, look:"You'll stick it on the right switch."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      const n={d1:1,d2:2,d3:3}[t];
      if(d==="el" && n){
        if(s.girdi) return {type:"info", msg:"You're upstairs now, no point in changing the switches."};
        s["a"+n]=!s["a"+n]; return {type:"progress", msg:n+": you turned the switch "+(s["a"+n]?"on":"off")+".", flash:t};
      }
      if(k==="saat>merdiven" || k==="saat>sen"){
        if(s.girdi) return {type:"info", msg:"You're upstairs, no need to wait."};
        [1,2,3].forEach(i=>{ if(s["a"+i]) s["s"+i]=true; });
        s.bekle=1;
        return {type:"progress", msg:"You sat on the stairs and waited 10 minutes ⏳ (if a bulb is on, it got hot)", flash:"saat"};
      }
      if(k==="sen>merdiven"){
        if(s.girdi) return {type:"info", msg:"You're already upstairs."};
        s.girdi=true;
        const sinif=[[],[],[]]; [1,2,3].forEach(i=> sinif[s["a"+i]?2:s["s"+i]?1:0].push(i));
        s.tek=sinif.every(c=>c.length===1);
        const c=s.tek ? sinif[1][0]%3 : sinif.reduce((e,x,i)=> x.length>sinif[e].length ? i : e, 0);
        s.dogru=sinif[c][0];
        s.gozlem = c===2 ? "The bulb is ON" : c===1 ? "The bulb is off but HOT" : "The bulb is off and COLD";
        return {type:"progress", msg:"You went up, looked at the bulb and touched it: "+s.gozlem+"!", flash:"lamba"};
      }
      if(d==="etiket" && n){
        if(!s.girdi) return {msg:"No guessing with labels! Electrician: \"One wrong wire and the whole house goes dark!\" 😬"};
        if(!s.tek) return {msg:"You can't be sure with what you know! Restart with ↺ and put the three switches in three different states."};
        if(n===s.dogru) return {type:"win", msg:n+": that's the switch! The label is in the right place 🏷️💡"};
        return {msg:"Wrong switch! Think about the bulb again: is it on, hot or cold? 🤔"};
      }
      if(k==="el>lamba") return {type:"info", msg:"You touched the bulb: "+s.gozlem+"."};
      if(k==="etiket>lamba") return {msg:"The label goes on the switch, not on the bulb!"};
      return null;
    }
  },
  {
    il: "Diyarbakır",
    title: "Which watermelon is ripe? 🍉",
    story: "The watermelons of Diyarbakır are giants! Pick the ripest one for dad. The seller says \"No cutting, just pick one!\"",
    bg: "linear-gradient(180deg,#e8ffd8 0%,#9fd67a 100%)",
    hint: "Tap a ripe watermelon and it sounds deep and dull, 'boom boom', and its stem is dry. And you can't carry a giant like that in your arms: you need a wheelbarrow!",
    win: "You found the deep sound and moved it with the wheelbarrow. Bright red inside! Dad is proud.",
    items: [
      {id:"k1", em:"🍉", lb:s=> s.t1 ? "1: thin 'ting ting' sound" : "Watermelon 1", x:16, y:26, target:true, drag:true, look:"The stem is bright green."},
      {id:"k2", em:"🍉", lb:s=> s.t2 ? "2: deep 'boom boom' sound" : "Watermelon 2", x:50, y:24, target:true, drag:true, look:"The stem is dry and there's a yellow spot at the bottom."},
      {id:"k3", em:"🍉", lb:s=> s.t3 ? "3: no sound, soft" : "Watermelon 3", x:84, y:26, target:true, drag:true, look:"One side looks a bit sunken."},
      {id:"parmak", em:"👊", lb:"Your knuckle", x:22, y:58, drag:true, look:"For tapping."},
      {id:"araba", em:"🛒", lb:s=> s.yuklu ? "Wheelbarrow (melon inside)" : "Wheelbarrow", x:56, y:60, drag:true, target:true, look:"The seller's wheelbarrow."},
      {id:"baba", em:"👨", lb:"Dad", x:86, y:62, target:true, look:"\"Pick a ripe one, kid. If it's not red inside, it's on you!\""}
    ],
    decoys:[{em:"🔪",lb:"Knife",look:"A sharp knife.",no:"Seller: \"I said no cutting!\" 😠"},{em:"⚖️",lb:"Scale",look:"The seller's scale.",no:"Heavy doesn't mean ripe!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="parmak>k1"){ s.t1=true; return {type:"progress", msg:"Ting ting... A thin, weak sound. Not ripe! 🙅", flash:"k1"}; }
      if(k==="parmak>k2"){ s.t2=true; return {type:"progress", msg:"Boom boom! A deep, full sound. That's the one! 👌", flash:"k2"}; }
      if(k==="parmak>k3"){ s.t3=true; return {type:"progress", msg:"No sound, and your finger sank in... This one is rotten! 🤢", flash:"k3"}; }
      if(k==="k2>araba"){ if(!s.t2) return {msg:"Taking it without being sure? How about a test first 🤔"}; s.yuklu=true; return {type:"progress", msg:"You loaded the giant watermelon onto the wheelbarrow 🛒", flash:"araba"}; }
      if(k==="k1>araba" || k==="k3>araba") return {msg:"This one turned out bad! Dad shook his head 😬"};
      if(k==="araba>baba"){ if(s.yuklu) return {type:"win", msg:"You brought it to dad in the wheelbarrow. He cut it: bright red and sweet as sugar! 🍉"}; return {msg:"The wheelbarrow is empty! Pick a watermelon first."}; }
      if(k==="k2>baba") return {msg:"You took the giant in your arms... so heavy! It slipped, hit the ground and burst into pieces 😭"};
      if(k==="k1>baba" || k==="k3>baba") return {msg:"Dad cut it... it was no good inside! 😩"};
      if(t==="baba" && d==="parmak") return {msg:"No tapping on dad 😂"};
      return null;
    }
  },
  {
    title: "Exactly 4 liters! 🪣",
    story: "Mom wants EXACTLY 4 liters of water in the pot for the rice. All you have is a 3-liter and a 5-liter bucket, with no marks on them!",
    bg: "linear-gradient(180deg,#dff6ff 0%,#9fdcf5 100%)",
    hint: "Fill the 5, pour it into the 3 (2 stay in the 5). Empty the 3, pour the 2 into it. Fill the 5 again and top up the 3. What's left in the 5?",
    win: "Exactly 4 liters! Mom measured it and was amazed: \"You're a math star!\"",
    items: [
      {id:"k3", em:"🪣", lb:s=> "3 L bucket: "+(s.a||0)+" L", x:24, y:30, drag:true, target:true, look:"Holds up to 3 liters."},
      {id:"k5", em:"cz-bidon", lb:s=> "5 L bucket: "+(s.b||0)+" L", x:66, y:30, drag:true, target:true, look:"Holds up to 5 liters."},
      {id:"cesme", em:"🚰", lb:"Fountain", x:16, y:70, target:true, look:"Bring a bucket here to fill it to the brim."},
      {id:"lavabo", em:"🕳️", lb:"Drain (empty)", x:48, y:74, target:true, look:"Bring a bucket here to empty it completely."},
      {id:"tencere", em:"🍲", lb:"Pot (4 L needed)", x:82, y:70, target:true, look:"Mom: \"No more, no less, exactly 4 liters!\""}
    ],
    decoys:[{em:"🥤",lb:"Glass",look:"Nobody knows how much it holds.",no:"Counting glasses... how many make 4 liters? Mom laughed."},{em:"🫖",lb:"Teapot",look:"Nobody knows how much it holds.",no:"You don't know how many liters fit in the teapot!"}],
    combine(d,t,s){
      const k=d+">"+t; s.a=s.a||0; s.b=s.b||0;
      if(k==="k3>cesme"){ s.a=3; return {type:"progress", msg:"You filled the 3-liter bucket.", flash:"k3"}; }
      if(k==="k5>cesme"){ s.b=5; return {type:"progress", msg:"You filled the 5-liter bucket.", flash:"k5"}; }
      if(k==="k3>lavabo"){ s.a=0; return {type:"progress", msg:"You emptied the 3-liter bucket.", flash:"k3"}; }
      if(k==="k5>lavabo"){ s.b=0; return {type:"progress", msg:"You emptied the 5-liter bucket.", flash:"k5"}; }
      if(k==="k5>k3"){ const m=Math.min(s.b,3-s.a); s.b-=m; s.a+=m; return {type:"progress", msg:"From the 5 into the 3: "+m+" L poured.", flash:"k3"}; }
      if(k==="k3>k5"){ const m=Math.min(s.a,5-s.b); s.a-=m; s.b+=m; return {type:"progress", msg:"From the 3 into the 5: "+m+" L poured.", flash:"k5"}; }
      if(k==="k5>tencere"){ if(s.b===4) return {type:"win", msg:"Exactly 4 liters in the pot! 🎯"}; const v=s.b; s.a=0; s.b=0; return {msg:v+" L went in. Mom: \"That's not 4!\" You emptied the pot and started over."}; }
      if(k==="k3>tencere"){ const v=s.a; s.a=0; s.b=0; return {msg:v+" L went in. Mom: \"That's not 4!\" Start over."}; }
      return null;
    }
  },
  {
    title: "Wolf, lamb and cabbage! ⛵",
    story: "You're the shepherd. Only one thing fits in the boat with you. Left alone, the wolf eats the lamb and the lamb eats the cabbage. Get everything across!",
    bg: "linear-gradient(180deg,#d9f7d1 0%,#8fd3e8 50%,#d9f7d1 100%)",
    hint: "Take the lamb first. Go back empty. Take the wolf, but bring the lamb BACK with you! Take the cabbage, go back empty, and fetch the lamb last.",
    win: "Everyone is across and nobody got eaten! People have been asking this riddle for centuries, and you solved it.",
    items: [
      {id:"kurt", em:"🐺", lb:s=> "Wolf "+(s.kurt?"(across)":"(this side)"), x:s=> s.kurt ? 84 : 16, y:20, drag:true, look:"Staring at the lamb with hungry eyes."},
      {id:"kuzu", em:"🐑", lb:s=> "Lamb "+(s.kuzu?"(across)":"(this side)"), x:s=> s.kuzu ? 84 : 16, y:42, drag:true, look:"Has its eyes on the cabbage."},
      {id:"lahana", em:"🥬", lb:s=> "Cabbage "+(s.lahana?"(across)":"(this side)"), x:s=> s.lahana ? 84 : 16, y:64, drag:true, look:"A fresh, crunchy cabbage."},
      {id:"kayik", em:"⛵", lb:s=> "Boat "+(s.kayik?"(across)":"(this side)"), x:s=> s.kayik ? 66 : 34, y:88, drag:true, target:true, look:"Drag something onto the boat to cross with it. Drag the boat to the river to cross alone."},
      {id:"nehir", em:"🌊", lb:"River", x:50, y:28, target:true, look:"Drag the boat here to cross the river alone."},
      {id:"bayrak", em:"🚩", lb:"Other bank", x:50, y:60, target:true, look:"Everything has to end up here."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      const bas=()=>{ s.kurt=0; s.kuzu=0; s.lahana=0; s.kayik=0; };
      const tehlike=()=>{
        const yer=s.kayik?0:1; // kayığın olmadığı kıyı
        const o=x=> (s[x]||0)===yer;
        if(o("kurt") && o("kuzu")) return "As soon as you turned your back, the wolf went for the lamb! 🐺🐑";
        if(o("kuzu") && o("lahana")) return "While you were away, the lamb munched up the cabbage! 🐑🥬";
        return null;
      };
      let gecen=null;
      if(["kurt","kuzu","lahana"].includes(d) && (t==="kayik" || t==="nehir" || t==="bayrak")){
        if((s[d]||0)!==(s.kayik||0)) return {type:"info", msg:"The boat is on the other bank! Bring it over first."};
        gecen=d;
      } else if(k==="kayik>nehir" || k==="kayik>bayrak"){ gecen="bos"; }
      if(!gecen) return null;
      s.kayik = s.kayik ? 0 : 1;
      if(gecen!=="bos") s[gecen]=s.kayik;
      const ad={kurt:"The wolf",kuzu:"The lamb",lahana:"The cabbage"}[gecen];
      const tt=tehlike();
      if(tt){ bas(); return {msg:tt+" Everyone goes back to the start."}; }
      if(s.kurt && s.kuzu && s.lahana) return {type:"win", msg:"The last trip is done, everyone is safely across! 🎉"};
      return {type:"progress", msg: gecen==="bos" ? (s.kayik ? "You rowed across alone ⛵" : "You rowed back alone ⛵") : ad+(s.kayik ? " is on the other side now ⛵" : " came back with you ⛵"), flash:"kayik"};
    }
  },
  {
    title: "3 cuts for 8 people! 🎂",
    story: "The birthday cake has to be shared equally by 8 people. But grandma says \"More than 3 cuts and the cake will fall apart!\"",
    bg: "linear-gradient(180deg,#ffe3f1 0%,#ffb3d4 100%)",
    hint: "Two cuts from above give you 4 slices. Don't make the third one from above... Cut the cake through the middle from the SIDE!",
    win: "Two cuts from above, one from the side: exactly 8 equal slices! Grandma: \"This child will be an engineer!\"",
    items: [
      {id:"pasta", em:"🎂", lb:s=> (s.dk||s.yk) ? "Cake ("+parca(s)+" pieces, "+((s.dk||0)+(s.yk||0))+"/3 cuts)" : "Cake (0/3 cuts)", x:50, y:30, target:true, look:"A thick cake with two layers."},
      {id:"dik", em:"🔪", lb:"Knife: from above", x:18, y:62, drag:true, look:"Cuts the cake from top to bottom."},
      {id:"yatay", em:"🗡️", lb:"Knife: from the side", x:56, y:64, drag:true, look:"Cuts the cake from the side, between the layers."},
      {id:"misafir", em:"👨‍👩‍👧‍👦", lb:"8 guests", x:82, y:30, target:true, look:"They're all waiting for an equal slice!"},
      {id:"tabak", em:"🍽️", lb:"Plates", x:84, y:84, drag:true, look:"8 dessert plates."}
    ],
    decoys:[{em:"✂️",lb:"Scissors",look:"Kitchen scissors.",no:"You can't cut a cake with scissors, there's cream everywhere 😅"},{em:"📏",lb:"Ruler",look:"A 30 cm ruler.",no:"Measuring is nice, but you still only have 3 cuts!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="dik>pasta" || k==="yatay>pasta"){
        if(d==="dik") s.dk=(s.dk||0)+1; else s.yk=(s.yk||0)+1;
        const n=(s.dk||0)+(s.yk||0), p=parca(s);
        if(n<3) return {type:"progress", msg:(d==="dik" ? "You cut it from above. Now there are " : "You cut it from the side. Now there are ")+p+" pieces.", flash:"pasta"};
        if(p===8) return {type:"win", msg:"The third cut and... exactly 8 slices! 🎂"};
        s.dk=0; s.yk=0; return {msg:"3 cuts are done, but there are "+p+" pieces, not 8! Grandma brought out a new cake, start again."};
      }
      if(k==="tabak>misafir" || k==="tabak>pasta") return {msg:"First you need to cut the cake into 8!"};
      if(t==="misafir") return {msg:"The guests want cake, not a knife 😄"};
      return null;
    }
  },
  {
    title: "The ball fell into the pipe! ⚽",
    story: "Your little brother's ping pong ball fell into a deep pipe in the garden. Neither your hand nor the stick reaches it!",
    bg: "linear-gradient(180deg,#e6f9e2 0%,#a8e09a 100%)",
    hint: "A ping pong ball is very light... what does it do in water? Fill the pipe with water, but one bottle may not be enough!",
    win: "You filled the pipe with water and the ping pong ball floated right up to the top. Your brother loved it!",
    items: [
      {id:"boru", em:"🕳️", lb:s=> s.su>=2 ? "Pipe (full of water)" : s.su===1 ? "Pipe (half full)" : "Deep pipe", x:50, y:30, target:true, look:s=> s.su===1 ? "The ball came up a bit, but it's still deep down." : "Narrow and deep. You can see the orange ball at the bottom."},
      {id:"top", em:"🏓", lb:"Ping pong ball", x:50, y:14, drag:true, show:s=>s.su>=2, look:"Wet, but in perfect shape."},
      {id:"sise", em:s=> s.dolu ? "cz-sise" : "cz-siseB", lb:s=> s.dolu ? "Bottle (full)" : "Bottle (empty)", x:20, y:62, drag:true, look:"A 1.5 liter plastic bottle."},
      {id:"cesme", em:"🚰", lb:"Garden tap", x:16, y:86, target:true, look:"You can fill the bottle here."},
      {id:"sopa", em:"cz-sopa", lb:"Short stick", x:56, y:64, drag:true, look:"Shorter than the pipe."},
      {id:"kardes", em:"🧒", lb:"Your sister", x:84, y:62, target:true, look:"\"My ball! My ball is gone!\" 😭"}
    ],
    decoys:[{em:"🧲",lb:"Magnet",look:"A strong magnet.",no:"A ping pong ball is plastic, a magnet won't pull it!"},{em:"🍯",lb:"Honey",look:"Sticky honey.",no:"You put honey on the tip of the stick... the ball didn't stick, and now the stick is all honey 🍯"}],
    combine(d,t,s){
      const k=d+">"+t; s.su=s.su||0;
      if(k==="sise>cesme"){ if(s.dolu) return {type:"info", msg:"The bottle is already full."}; s.dolu=true; return {type:"progress", msg:"You filled the bottle to the brim 💧", flash:"sise"}; }
      if(k==="sise>boru"){
        if(!s.dolu) return {msg:"The bottle is empty! Fill it first."};
        if(s.su>=2) return {type:"info", msg:"The pipe is already full."};
        s.dolu=false; s.su++;
        return s.su>=2 ? {type:"progress", msg:"The water reached the top and the ball floated out! 🏓", flash:"top"} : {type:"progress", msg:"You poured the water and the ball came up a bit... but it's not enough. More water!", flash:"boru"};
      }
      if(k==="sopa>boru") return {msg:"The stick is too short to reach the ball! And you pushed it even deeper."};
      if(k==="top>kardes") return {type:"win", msg:"Your brother got his ball back and jumped for joy! 🏓😄"};
      if(k==="sise>kardes") return {msg:"Your brother doesn't want water, he wants his ball 😄"};
      return null;
    }
  },
  {
    title: "The candles are too far! 🕯️",
    story: "Grandpa's 80th birthday cake is huge and the candles are right in the middle. The lighter is empty and the matches are too short. You'd burn your fingers!",
    bg: "linear-gradient(180deg,#fff2d9 0%,#ffcf8a 100%)",
    hint: "There's something long, thin and burnable in the kitchen: raw spaghetti! Light it with a match and use it like a long stick. And turn off the lights last.",
    win: "You lit all the candles with spaghetti and turned off the lights. Grandpa blew them out and everyone applauded!",
    items: [
      {id:"pasta", em:"🎂", lb:s=> s.yandi ? "Cake (candles lit)" : "Cake (80 candles)", x:50, y:28, target:true, look:"The candles are in the middle, far from the edge."},
      {id:"kibrit", em:"cz-kibrit", lb:"Short match", x:16, y:58, drag:true, look:"Very short! It burns down right away."},
      {id:"spagetti", em:"cz-spagetti", lb:s=> s.yanan ? "Burning spaghetti" : "Raw spaghetti", x:46, y:62, drag:true, target:true, look:"Long, thin and dry."},
      {id:"dugme", em:s=> s.karanlik ? "cz-dugme0" : "cz-dugme1", lb:s=> s.karanlik ? "Lights (off)" : "Light switch", x:84, y:26, target:true, look:"The living room lights."},
      {id:"el", em:"✋", lb:"Your hand", x:80, y:62, drag:true, look:"For pressing switches."},
      {id:"dede", em:"👴", lb:"Grandpa", x:20, y:26, target:true, look:"\"Well, where are the candles to blow out?\""}
    ],
    decoys:[{em:"🧻",lb:"Napkin",look:"A paper napkin.",no:"The napkin caught fire right away and fell on the plate! You put it out, but never do that 😱"},{em:"🔦",lb:"Flashlight",look:"A flashlight.",no:"You can't light candles with a flashlight 😄"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>dugme"){
        if(!s.yandi) return {msg:"Now it's dark! You can't even see the matches 😅 Turn off the lights later."};
        return {type:"win", msg:"Lights off, and 80 candles are glowing! Grandpa blew them out: \"I'm so lucky to have you all!\" 🎂"};
      }
      if(k==="kibrit>pasta") return {msg:"The match burned your finger before it reached the candles! 🔥 Ouch!"};
      if(k==="kibrit>spagetti"){ if(s.yanan) return {type:"info", msg:"The spaghetti is already burning."}; s.yanan=true; return {type:"progress", msg:"You lit the tip of the spaghetti. Now you have a long lighter 🔥", flash:"spagetti"}; }
      if(k==="spagetti>pasta"){ if(!s.yanan) return {msg:"You can't light candles with raw spaghetti, light the spaghetti first!"}; s.yandi=true; return {type:"progress", msg:"One by one, you lit all the candles 🕯️🕯️🕯️", flash:"pasta"}; }
      if(k==="spagetti>dede") return {msg:"Don't hand burning spaghetti to grandpa! 😱"};
      if(k==="kibrit>dede") return {msg:"Grandpa smiled: \"I can't light them, dear, my eyes are too weak.\""};
      return null;
    }
  },
  {
    il: "Bitlis",
    title: "Stuck in the snow! 🚙",
    story: "The snow in Bitlis is knee-deep. Dad's car is stuck, and the more he hits the gas, the more the wheels spin!",
    bg: "linear-gradient(180deg,#f3f8ff 0%,#cfe0f5 100%)",
    hint: "More gas only digs the wheel in deeper. Clear the snow in front of the wheel with the shovel, put something with grip under it, then push.",
    win: "You cleared the snow, put the mat under the wheel and pushed from behind. The car is free and dad honked to say thanks!",
    items: [
      {id:"araba", em:"🚙", lb:"Dad's car", x:50, y:26, target:true, look:"The back wheels are buried in snow."},
      {id:"teker", em:"cz-lastik", lb:s=> s.paspas ? "Wheel (mat underneath)" : s.kazildi ? "Wheel (cleared)" : "Wheel (buried in snow)", x:50, y:52, target:true, look:"Shiny ice underneath."},
      {id:"kurek", em:"cz-kurek", lb:"Snow shovel", x:16, y:70, drag:true, look:"A sturdy snow shovel."},
      {id:"paspas", em:"cz-paspas", lb:"Car mat", x:84, y:64, drag:true, show:s=>!s.paspas, look:"A rubber mat with a rough surface."},
      {id:"sen", em:"💪", lb:"You (push!)", x:22, y:88, drag:true, look:"You're ready to push from behind."},
      {id:"gaz", em:"🦶", lb:"Full gas!", x:54, y:88, drag:true, look:"Tell dad to \"hit the gas\"."}
    ],
    decoys:[{em:"cz-kaynar",lb:"Hot water",look:"Hot water from the thermos.",no:"The hot water melted the snow... then it froze right away and got even slipperier! 🧊"},{em:"🧣",lb:"Scarf",look:"A wool scarf.",no:"The scarf wrapped around the wheel, no grip at all."}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kurek>teker" || k==="kurek>araba"){ if(s.kazildi) return {type:"info", msg:"You've already cleared the snow."}; s.kazildi=true; return {type:"progress", msg:"You shoveled away the snow in front of the wheel ⛏️", flash:"teker"}; }
      if(k==="paspas>teker"){ if(!s.kazildi) return {msg:"The mat slid on the snow and didn't get under the wheel. Clear the snow first!"}; s.paspas=true; return {type:"progress", msg:"You pushed the mat under the wheel. Now it has some grip 🟫", flash:"teker"}; }
      if(k==="gaz>araba" || k==="gaz>teker") return {msg:"Vrooom! The wheel spun and the car dug in even deeper! 😩"};
      if(k==="sen>araba" || k==="sen>teker"){
        if(s.kazildi && s.paspas) return {type:"win", msg:"Dad gave it a little gas, you pushed... and the car broke free! 🚙💨"};
        return {msg:"You push and push... the car didn't move, but you slipped and fell ❄️"};
      }
      return null;
    }
  },
  {
    title: "Flat tire! 🛞",
    story: "You got a flat tire on the road and dad hurt his arm. You have to put on the spare! But the order is very important...",
    bg: "linear-gradient(180deg,#eef0f3 0%,#b8c0cc 100%)",
    hint: "If you try to loosen the nuts while the wheel is in the air, it just spins! Loosen them a bit while the car is ON THE GROUND, then lift it with the jack.",
    win: "You loosened, lifted, put on the spare and lowered the car. Dad: \"Like a real mechanic!\"",
    items: [
      {id:"araba", em:"🚗", lb:s=> s.kalkik ? "Car (on the jack)" : "Car (on the ground)", x:50, y:24, target:true, look:"The front right tire is flat."},
      {id:"teker", em:s=> s.degisti ? "cz-lastik" : "cz-lastikP", lb:s=> s.degisti ? "Spare tire is on" : s.gevsek ? "Flat tire (nuts loose)" : "Flat tire (nuts tight)", x:50, y:50, target:true, look:"Held by 4 nuts."},
      {id:"anahtar", em:"🔧", lb:"Wheel wrench", x:16, y:70, drag:true, look:"A wheel wrench with a long handle."},
      {id:"kriko", em:"cz-kriko", lb:"Jack", x:50, y:78, drag:true, look:"Lifts or lowers the car."},
      {id:"stepne", em:"cz-lastik", lb:"Spare tire", x:84, y:70, drag:true, show:s=>!s.degisti, look:"The spare tire from the trunk."},
      {id:"baba", em:"👨", lb:"Dad", x:84, y:26, target:true, look:"Holding his arm: \"You do it, I'll tell you how.\""}
    ],
    decoys:[{em:"🩹",lb:"Band-aid",look:"That's not a tire patch!",no:"A band-aid on a flat tire? 😂"},{em:"cz-pompa",lb:"Pump",look:"A bicycle pump.",no:"The tire is torn, pumping won't help!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="anahtar>teker"){
        if(s.degisti) return {type:"info", msg:"The new wheel is on."};
        if(s.gevsek) return {type:"info", msg:"The nuts are already loose."};
        if(s.kalkik) return {msg:"The wheel just spins in the air, the nuts won't come loose! 😩 Lower the car and loosen them on the ground."};
        s.gevsek=true; return {type:"progress", msg:"With the car on the ground, you loosened the nuts by half a turn 🔧", flash:"teker"};
      }
      if(k==="kriko>araba" || k==="kriko>teker"){
        if(!s.kalkik){ s.kalkik=true; return {type:"progress", msg:"You turned the jack and the car went up ⬆️", flash:"araba"}; }
        s.kalkik=false;
        if(s.degisti) return {type:"win", msg:"You lowered the car and tightened the nuts. Back on the road! 🚗💨"};
        return {type:"progress", msg:"You lowered the car again ⬇️", flash:"araba"};
      }
      if(k==="stepne>teker" || k==="stepne>araba"){
        if(!s.kalkik) return {msg:"You can't take the wheel off while the car is on the ground! Lift it first."};
        if(!s.gevsek) return {msg:"The nuts are super tight, the wheel won't come off!"};
        s.degisti=true; return {type:"progress", msg:"You took off the flat tire and put on the spare ⭕", flash:"teker"};
      }
      if(t==="baba") return {msg:"Dad hurt his arm, don't give him any work 😅"};
      return null;
    }
  },
  {
    il: "Kastamonu",
    title: "50 cloves of garlic! 🧄",
    story: "Pickling day with the famous local garlic. Grandma wants 50 peeled cloves! One by one it will take until evening, and your fingers will smell.",
    bg: "linear-gradient(180deg,#fbf6ee 0%,#e7d8c0 100%)",
    hint: "First press the heads with the side of the knife to break them into cloves. Put the cloves in a bowl, cover it with the second bowl and shake with all your strength!",
    win: "You shook them between the bowls and the skins came off by themselves! Grandma: \"Who taught you that?\"",
    items: [
      {id:"bas", em:"🧄", lb:s=> s.ayrildi ? "Garlic cloves" : "Garlic heads", x:30, y:28, drag:true, show:s=>!s.icinde, look:s=> s.ayrildi ? "Cloves with their skin on." : "Big fat heads."},
      {id:"kase1", em:"🥣", lb:s=> s.kapali ? "Bowls (closed)" : s.icinde ? "Bowl (cloves inside)" : "Metal bowl", x:70, y:28, target:true, drag:true, look:"A deep metal bowl."},
      {id:"kase2", em:"🥣", lb:"Second bowl", x:84, y:58, drag:true, show:s=>!s.kapali, look:"Another bowl of the same size."},
      {id:"bicak", em:"🔪", lb:"Wide knife", x:16, y:60, drag:true, look:"A knife with a wide, flat side."},
      {id:"kollar", em:"💪", lb:"Your arms", x:48, y:62, drag:true, look:"Ready to shake!"},
      {id:"nine", em:"👵", lb:"Grandma", x:50, y:86, target:true, look:"\"You'll be done by evening, dear!\""}
    ],
    decoys:[{em:"💅",lb:"Your nails",look:"Short nails.",no:"One by one with your nails... after 3 cloves your fingers hurt, and they stink 😩"},{em:"🧊",lb:"Ice",look:"Ice cubes.",no:"Ice doesn't peel garlic, now it's just cold 😄"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="bicak>bas"){ if(s.ayrildi) return {type:"info", msg:"They're already broken into cloves."}; s.ayrildi=true; return {type:"progress", msg:"You pressed with the side of the knife and the heads broke into cloves 🧄", flash:"bas"}; }
      if(k==="bas>kase1"){ if(!s.ayrildi) return {msg:"You put whole heads in the bowl. You can shake them all you want! Break them into cloves first."}; s.icinde=true; return {type:"progress", msg:"You put the cloves in the bowl.", flash:"kase1"}; }
      if(k==="kase2>kase1"){ if(!s.icinde) return {msg:"Covering an empty bowl? 😄"}; s.kapali=true; return {type:"progress", msg:"You put the second bowl on top, rim to rim 🥣🥣", flash:"kase1"}; }
      if(k==="kollar>kase1"){
        if(s.kapali) return {type:"win", msg:"Shake shake for 20 seconds... open it: skins on one side, cloves on the other! ✨"};
        if(s.icinde) return {msg:"You shook it without a cover. Garlic all over the kitchen! 😂"};
        return {msg:"You shook an empty bowl 😄"};
      }
      if(k==="bas>nine" || k==="kase1>nine") return {msg:"Grandma: \"But these aren't peeled yet!\""};
      if(k==="bicak>kase1") return {msg:"Hitting a bowl with a knife? 😄"};
      return null;
    }
  },
  {
    title: "Water for the vacation! 🪴",
    story: "You're going on vacation for a week. Without water mom's geranium will dry out, and the neighbors are away too!",
    bg: "linear-gradient(180deg,#eaffea 0%,#b5e6b5 100%)",
    hint: "A cotton string soaks up water and carries it along like a wick! Put the water HIGHER than the pot, one end of the string in the water, the other in the soil.",
    win: "Bucket on the shelf, cotton string in place. Drop by drop, all week long, and the geranium bloomed!",
    items: [
      {id:"saksi", em:"🪴", lb:"Geranium pot", x:50, y:56, target:true, look:"On a small table."},
      {id:"kova", em:"🪣", lb:s=> s.yuksek ? "Water bucket (on the shelf)" : "Water bucket (on the floor)", x:s=> s.yuksek ? 22 : 18, y:s=> s.yuksek ? 22 : 82, drag:true, target:true, look:"Full of water to the brim."},
      {id:"raf", em:"🗄️", lb:"High shelf", x:22, y:38, target:true, look:"Higher than the flower pot."},
      {id:"ip", em:"🧶", lb:s=> s.suda ? "Cotton string (end in water)" : "Cotton string", x:78, y:30, drag:true, look:"A thick cotton string. It soaks up water."},
      {id:"hortum", em:"cz-hortum", lb:"Hose", x:80, y:82, drag:true, look:"A hose connected to the tap."}
    ],
    decoys:[{em:"🧊",lb:"Ice",look:"A bag of ice.",no:"The ice melts in a day, then 6 days with no water! ❄️"},{em:"🥤",lb:"Glass of water",look:"A single glass.",no:"One glass of water won't even last a day."}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kova>raf"){ s.yuksek=true; return {type:"progress", msg:"You put the bucket on the high shelf ⬆️", flash:"kova"}; }
      if(k==="ip>kova"){ s.suda=true; return {type:"progress", msg:"You hung one end of the string down to the bottom of the bucket 🧶", flash:"ip"}; }
      if(k==="ip>saksi"){
        if(!s.suda) return {msg:"You stuck a dry string in the soil... where will the water come from? 🤔"};
        if(!s.yuksek) return {msg:"The bucket is on the floor and the pot is higher up! The water didn't climb and the flower dried out in a week 🥀"};
        return {type:"win", msg:"You put the other end of the string in the soil. Drip, drip, drip! 🪴💧"};
      }
      if(k==="kova>saksi") return {msg:"You poured in the whole bucket! The pot overflowed and the roots will rot 😱"};
      if(d==="hortum") return {msg:"If you leave the hose running, the house will flood! 🌊"};
      return null;
    }
  },
  {
    title: "The ring is stuck! 💍",
    story: "You tried on mom's ring and now it won't come off! Your finger is swelling, and you have to get it off before she comes home.",
    bg: "linear-gradient(180deg,#fff4e0 0%,#ffd59e 100%)",
    hint: "Heat makes the swelling worse! Shrink the finger with cold water and hold your hand up. Then make it slippery with soap and take the ring off by TURNING it.",
    win: "Cold water, hand up, soap and slow turning... The ring came off and mom never noticed!",
    items: [
      {id:"parmak", em:"🖐️", lb:s=> s.kaygan ? "Finger (soapy)" : s.soguk ? "Finger (swelling down)" : "Finger (swollen!)", x:50, y:28, target:true, look:"The ring is super tight and the finger is red."},
      {id:"yuzuk", em:"💍", lb:"Ring", x:50, y:48, target:true, look:"Mom's gold ring."},
      {id:"soguk", em:"🧊", lb:"Ice water", x:16, y:70, drag:true, look:"A bowl of ice water."},
      {id:"sicak", em:"cz-kaynar", lb:"Hot water", x:84, y:28, drag:true, look:"Hot tap water."},
      {id:"sabun", em:"🧼", lb:"Soap", x:44, y:78, drag:true, look:"Liquid soap."},
      {id:"el", em:"🤏", lb:"Your other hand", x:84, y:68, drag:true, look:"For holding and turning the ring."}
    ],
    decoys:[{em:"cz-pense",lb:"Pliers",look:"Huge pliers.",no:"Pulling with pliers would hurt your finger and the ring! 😱"},{em:"🧈",lb:"Butter",look:"Cold butter from the fridge.",no:"The butter is hard and won't spread. Now your finger is greasy!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if((k==="soguk>parmak"||k==="soguk>yuzuk")){ if(s.soguk) return {type:"info", msg:"The swelling is already down."}; s.soguk=true; return {type:"progress", msg:"You put your hand in ice water, then held it up. The swelling went down 🧊", flash:"parmak"}; }
      if(k==="sicak>parmak"||k==="sicak>yuzuk"){ s.soguk=false; return {msg:"The hot water made your finger swell even more! 😩"}; }
      if(k==="sabun>parmak"||k==="sabun>yuzuk"){ if(!s.soguk) return {msg:"You used soap, but the finger is too swollen and the ring won't move. Get the swelling down first!"}; s.kaygan=true; return {type:"progress", msg:"You put plenty of soap around the ring 🧼", flash:"parmak"}; }
      if(k==="el>yuzuk"||k==="el>parmak"){
        if(s.soguk && s.kaygan) return {type:"win", msg:"You turned it slowly, bit by bit... IT'S OFF! 💍✨"};
        return {msg:"You pulled hard and your finger got even redder! Ouch 😣"};
      }
      return null;
    }
  },
  {
    title: "Two glasses, stuck! 🥛",
    story: "Two glasses are stuck inside each other! They're from grandma's best set, and she'd be sad if they broke.",
    bg: "linear-gradient(180deg,#e8f7ff 0%,#b3defa 100%)",
    hint: "Cold glass shrinks, warm glass expands. Put ice in the inner glass and set the outer one in hot water!",
    win: "The inner one shrank, the outer one expanded... click! They came apart. Grandma: \"You'll be a physics teacher!\"",
    items: [
      {id:"bardak", em:"cz-bardaklar", lb:s=> (s.ic&&s.dis) ? "Glasses (loose!)" : s.ic ? "Glasses (cold inside)" : s.dis ? "Glasses (warm outside)" : "Stuck glasses", x:50, y:30, drag:true, target:true, look:"One fits tightly inside the other."},
      {id:"buz", em:"🧊", lb:"Ice cubes", x:16, y:60, drag:true, look:"Fresh from the freezer."},
      {id:"legen", em:"cz-legenS", lb:"Bowl of hot water", x:50, y:66, target:true, look:"Hot tap water. Not boiling."},
      {id:"surahi", em:"🫖", lb:"Boiling water", x:84, y:60, drag:true, look:"Freshly boiled water in the kettle."},
      {id:"buzdolabi", em:"cz-dolapB", lb:"Freezer", x:84, y:28, target:true, look:"The freezer."},
      {id:"el", em:"✋", lb:"Your hand", x:18, y:86, drag:true, look:"For pulling the glasses apart."}
    ],
    decoys:[{em:"🔨",lb:"Hammer",look:"A small hammer.",no:"A hammer on grandma's best glasses?! She'd faint! 😱"},{em:"🧴",lb:"Oil",look:"Sunflower oil.",no:"The oil didn't get in between, it only made your hands greasy."}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="buz>bardak"){ if(s.ic) return {type:"info", msg:"The inner one is already ice cold."}; s.ic=true; return {type:"progress", msg:"You filled the inner glass with ice and it shrank 🧊", flash:"bardak"}; }
      if(k==="bardak>legen"){ if(s.dis) return {type:"info", msg:"The outer one is already warm."}; s.dis=true; return {type:"progress", msg:"You set the outer glass in hot water and it expanded ♨️", flash:"bardak"}; }
      if(k==="surahi>bardak") return {msg:"The boiling water went into the inner glass, it expanded and got even tighter! And the glass could crack 😬"};
      if(k==="bardak>buzdolabi") return {msg:"Both got cold, both shrank. Nothing changed!"};
      if(k==="el>bardak"){
        if(s.ic && s.dis) return {type:"win", msg:"A gentle twist... click! They came apart 🥛🥛"};
        return {msg:"You pulled hard and the glasses creaked! They're about to break 😬"};
      }
      return null;
    }
  },
  {
    il: "Muğla",
    title: "The honey turned hard! 🍯",
    story: "The famous pine honey of Muğla has turned rock hard in the jar. Breakfast is in 10 minutes!",
    bg: "linear-gradient(180deg,#fff6d6 0%,#ffd36b 100%)",
    hint: "Never put honey right on the fire: it loses its goodness and the jar cracks. Put water in the pot, warm it up, open the lid and set the jar in the warm water.",
    win: "It melted slowly in warm water and the honey flows again, with all its goodness. Enjoy!",
    items: [
      {id:"kavanoz", em:"🍯", lb:s=> s.acik ? "Honey jar (lid open)" : "Honey jar (metal lid)", x:18, y:28, drag:true, target:true, look:"Glass jar, metal lid. Rock hard inside."},
      {id:"tencere", em:"🍲", lb:s=> s.ilik ? "Pot (warm water)" : s.su ? "Pot (cold water)" : "Empty pot", x:52, y:28, drag:true, target:true, look:"A medium-sized pot."},
      {id:"ocak", em:"cz-ocakY", lb:"Stove (low heat)", x:84, y:28, target:true, look:"The lowest flame."},
      {id:"surahi", em:"💧", lb:"Jug of water", x:16, y:66, drag:true, look:"Tap water."},
      {id:"mikro", em:"cz-mikro", lb:"Microwave", x:52, y:68, target:true, look:"Heats things up fast."},
      {id:"el", em:"✋", lb:"Your hand", x:84, y:66, drag:true, look:"For opening the lid."}
    ],
    decoys:[{em:"🔨",lb:"Meat mallet",look:"A meat mallet.",no:"If you hit the jar, it breaks and the honey is full of glass! 😱"},{em:"🥄",lb:"Spoon",look:"A teaspoon.",no:"The spoon won't go into the rock-hard honey, it bent 😅"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>kavanoz"){ if(s.acik) return {type:"info", msg:"The cover is already open."}; s.acik=true; return {type:"progress", msg:"You opened the metal lid to let some air in 🍯", flash:"kavanoz"}; }
      if(k==="surahi>tencere"){ if(s.su) return {type:"info", msg:"There's water in the pot."}; s.su=true; return {type:"progress", msg:"You put water in the pot 💧", flash:"tencere"}; }
      if(k==="tencere>ocak"){ if(!s.su) return {msg:"You put an empty pot on the stove and the bottom started to burn! 🔥"}; s.ilik=true; return {type:"progress", msg:"You warmed the water on low heat, just warm enough to put your hand in ♨️", flash:"tencere"}; }
      if(k==="kavanoz>tencere"){
        if(!s.ilik) return {msg:s.su ? "Honey doesn't melt in cold water. You wait and wait..." : "The pot is empty!"};
        if(!s.acik) return {msg:"The closed jar got warm, the air inside expanded and the lid popped off! 😮 Open the lid first."};
        return {type:"win", msg:"You set the jar in the warm water and the honey slowly melted. It flows like gold! 🍯✨"};
      }
      if(k==="kavanoz>ocak") return {msg:"You put the glass jar right on the fire... CRACK! It broke 💥"};
      if(k==="kavanoz>mikro") return {msg:"A metal lid in the microwave?! Sparks everywhere! ⚡"};
      return null;
    }
  },
  {
    title: "Rock-hard bread, guests coming! 🍞",
    story: "The guests will be here in 5 minutes. The bread is from yesterday and hard as a rock! And the store is closed.",
    bg: "linear-gradient(180deg,#fff3dc 0%,#f2c98c 100%)",
    hint: "Stale bread has lost its water. Sprinkle a little water on it, then put it in a HOT oven. The steam makes it soft inside and crispy outside.",
    win: "A little water, a hot oven, and 5 minutes later it was like freshly baked! \"Where did you buy this bread?\" the guests asked.",
    items: [
      {id:"ekmek", em:"🥖", lb:s=> s.islak ? "Bread (slightly damp)" : "Stale bread", x:22, y:28, drag:true, target:true, look:"You could hammer a nail with it!"},
      {id:"firin", em:"cz-firin", lb:s=> s.sicak ? "Oven (200° hot)" : "Oven (cold)", x:76, y:28, target:true, look:s=> s.sicak ? "Very hot inside." : "Off and ice cold."},
      {id:"fis", em:"💦", lb:"Spray bottle", x:20, y:62, drag:true, show:s=>!s.islak, look:"Water in a spray bottle."},
      {id:"el", em:"✋", lb:"Your hand", x:52, y:64, drag:true, look:"For turning the oven knob."},
      {id:"mikro", em:"cz-mikro", lb:"Microwave", x:82, y:64, target:true, look:"Heats up in 30 seconds."},
      {id:"tas", em:"🥣", lb:"Bowl of water", x:50, y:88, target:true, look:"Full of water to the brim."}
    ],
    decoys:[{em:"🧈",lb:"Butter",look:"Ice cold butter.",no:"You can't spread cold butter on rock-hard bread! 😅"},{em:"🔨",lb:"Meat mallet",look:"A meat mallet.",no:"You hit the bread with the mallet. Now you have crumbs 😂"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>firin"){ if(s.sicak) return {type:"info", msg:"The oven is already hot."}; s.sicak=true; return {type:"progress", msg:"You set the oven to 200 degrees and it's hot ♨️", flash:"firin"}; }
      if(k==="fis>ekmek"){ s.islak=true; return {type:"progress", msg:"You sprinkled a little water on the bread 💦", flash:"ekmek"}; }
      if(k==="ekmek>tas") return {msg:"You dunked the bread in water and it turned to mush! 🤢"};
      if(k==="ekmek>mikro") return {msg:"It got soft in the microwave... then rubbery, and harder than ever once it cooled down!"};
      if(k==="ekmek>firin"){
        if(!s.sicak) return {msg:"You put it in a cold oven. By the time it got hot, the bread was bone dry!"};
        if(!s.islak) return {msg:"You baked the dry bread and now it's a brick! 😬"};
        return {type:"win", msg:"5 minutes later, what a smell! Crispy outside, soft inside 🥖✨"};
      }
      return null;
    }
  },
  {
    title: "The coat zipper is stuck! 🧥",
    story: "The school bus is here and it's freezing outside. The zipper of your coat is stuck halfway!",
    bg: "linear-gradient(180deg,#e6efff 0%,#a9c0ef 100%)",
    hint: "Force it and the fabric rips. Free the lining with tweezers first, then rub the teeth with a pencil, and slide it slowly last.",
    win: "You freed the lining and made the teeth slippery with graphite. The zipper slid up and you caught the bus!",
    items: [
      {id:"fermuar", em:"🧥", lb:s=> s.kayganlandi ? "Zipper (slippery)" : s.kurtuldu ? "Zipper (lining free)" : "Zipper (lining stuck)", x:50, y:30, target:true, look:s=> s.kurtuldu ? "The teeth are dry and tight." : "Some of the lining is caught in the zipper!"},
      {id:"cimbiz", em:"cz-cimbiz", lb:"Tweezers", x:16, y:62, drag:true, look:"Tweezers with a fine tip."},
      {id:"kalem", em:"✏️", lb:"Pencil", x:44, y:66, drag:true, look:"A soft 2B pencil."},
      {id:"el", em:"✋", lb:"Your hand (slide)", x:74, y:62, drag:true, look:"For pulling the zipper up."},
      {id:"servis", em:"🚌", lb:"School bus (waiting)", x:84, y:28, target:true, look:"The driver is honking! 📢"}
    ],
    decoys:[{em:"✂️",lb:"Scissors",look:"Sharp scissors.",no:"If you cut the lining, the coat is ruined! 😱"},{em:"cz-pense",lb:"Pliers",look:"A pair of pliers.",no:"You squeezed with the pliers and crushed the zipper head!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="cimbiz>fermuar"){ if(s.kurtuldu) return {type:"info", msg:"The lining is already free."}; s.kurtuldu=true; return {type:"progress", msg:"You pulled the lining out of the teeth with the tweezers 🥢", flash:"fermuar"}; }
      if(k==="kalem>fermuar"){ if(!s.kurtuldu) return {msg:"You rubbed the pencil on the fabric and now the lining is black! Free the stuck fabric first."}; s.kayganlandi=true; return {type:"progress", msg:"You rubbed the teeth with the pencil. Graphite makes them slippery ✏️", flash:"fermuar"}; }
      if(k==="el>fermuar"){
        if(s.kurtuldu && s.kayganlandi) return {type:"win", msg:"Zzzip! The zipper slid up like butter 🧥✨"};
        if(!s.kurtuldu) return {msg:"You forced it and the lining is about to rip! Something is stuck, free it first 😬"};
        return {msg:"It moved a little and got stuck again. The teeth are bone dry!"};
      }
      if(t==="servis") return {msg:"Go outside with an open coat and you'll freeze! 🥶"};
      return null;
    }
  },
  {
    title: "A sparrow in the living room! 🐦",
    story: "A sparrow flew in through the open door, got scared and hid on top of the cupboard. If you chase it, it will hit the walls!",
    bg: "linear-gradient(180deg,#fdf7e8 0%,#e7dcc2 100%)",
    hint: "Birds fly towards the light. Make the room dark and open just one window: the bird will find its own way out. No chasing!",
    win: "You closed the curtains, turned off the lamp and opened one window. The sparrow flew off into the light!",
    items: [
      {id:"kus", em:"🐦", lb:"Sparrow (on the cupboard)", x:50, y:20, target:true, look:"Scared, its heart is pounding."},
      {id:"pencere", em:"🪟", lb:s=> s.acik ? "Window (open)" : "Window (closed)", x:84, y:28, target:true, look:"It's sunny outside."},
      {id:"perde", em:"cz-perde", lb:s=> s.perde ? "Other curtains (closed)" : "Other curtains (open)", x:16, y:28, target:true, look:"The curtains of the other windows."},
      {id:"lamba", em:s=> s.sondu ? "cz-avize0" : "cz-avize1", lb:s=> s.sondu ? "Lamp (off)" : "Lamp (on)", x:50, y:48, target:true, look:"The lamp on the ceiling."},
      {id:"el", em:"✋", lb:"Your hand", x:28, y:76, drag:true, look:"For opening and closing things."},
      {id:"supurge", em:"🧹", lb:"Broom", x:72, y:76, drag:true, look:"A broom with a long handle."}
    ],
    decoys:[{em:"🍞",lb:"Bread crumbs",look:"A handful of crumbs.",no:"The bird is too scared to eat, and now there are crumbs on the carpet."},{em:"🧺",lb:"Laundry basket",look:"An empty basket.",no:"You threw the basket. The bird panicked and hit the lamp! 😟"}],
    combine(d,t,s){
      const k=d+">"+t;
      const tamam=()=> s.acik && s.perde && s.sondu;
      const bitir=(m)=> tamam() ? {type:"win", msg:m+" The room is dark and the only light is the window... whoosh, the sparrow is gone! 🐦☀️"} : null;
      if(k==="el>pencere"){ if(s.acik) return {type:"info", msg:"The window is open."}; s.acik=true; return bitir("You opened the window wide.") || {type:"progress", msg:"You opened the window 🪟", flash:"pencere"}; }
      if(k==="el>perde"){ if(s.perde) return {type:"info", msg:"The curtains are closed."}; s.perde=true; return bitir("You closed the other curtains.") || {type:"progress", msg:"You closed the curtains of the other windows 🎭", flash:"perde"}; }
      if(k==="el>lamba"){ if(s.sondu) return {type:"info", msg:"The lamp is off."}; s.sondu=true; return bitir("You turned off the lamp.") || {type:"progress", msg:"You turned off the lamp 💡", flash:"lamba"}; }
      if(k==="supurge>kus") return {msg:"The bird panicked and hit the glass! Luckily it was only dazed... No chasing! 😟"};
      if(k==="el>kus") return {msg:"You reached out and the bird started flying around in panic!"};
      if(d==="supurge") return {msg:"There's nothing to do here with a broom."};
      return null;
    }
  },
  {
    title: "Soaking wet shoes! 👟",
    story: "You played football in the rain and your shoes are soaking wet. There's school tomorrow and you have no other shoes!",
    bg: "linear-gradient(180deg,#e9f1f5 0%,#b8cbd6 100%)",
    hint: "ON TOP of the radiator, shoes crack and the soles come off. Take out the laces, stuff them with crumpled newspaper and put them NEXT TO the radiator.",
    win: "Laces out, newspaper soaked up the water, and next to the radiator they were bone dry by morning. And not ruined!",
    items: [
      {id:"ayakkabi", em:"👟", lb:s=> s.gazete ? "Shoes (full of newspaper)" : s.bagcik ? "Shoes (no laces)" : "Wet shoes", x:30, y:30, drag:true, target:true, look:"Full of water, drip drip drip."},
      {id:"kalorifer", em:"cz-radyator", lb:"On top of the radiator", x:76, y:24, target:true, look:"Very hot"},
      {id:"yan", em:"cz-yanR", lb:"Next to the radiator (1 step)", x:78, y:50, target:true, look:"Warm air, but not too hot."},
      {id:"el", em:"✋", lb:"Your hand", x:16, y:66, drag:true, look:"For taking out the laces."},
      {id:"gazete", em:"📰", lb:"Old newspapers", x:46, y:70, drag:true, look:"Crumpled up, they soak up water."},
      {id:"fon", em:"cz-fon", lb:"Hair dryer", x:76, y:80, drag:true, look:"Blows hot air."}
    ],
    decoys:[{em:"🧂",lb:"Salt",look:"A pack of salt.",no:"Salt in the shoes?! You'll get white stains when they dry 😅"},{em:"🧦",lb:"Dry socks",look:"Clean socks.",no:"You put dry socks in wet shoes. Now they're wet too 😩"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>ayakkabi"){ if(s.bagcik) return {type:"info", msg:"The laces are already out."}; s.bagcik=true; return {type:"progress", msg:"You took out the laces and opened the tongue to let air in 👟", flash:"ayakkabi"}; }
      if(k==="gazete>ayakkabi"){ if(!s.bagcik) return {msg:"The laces are tight, the newspaper won't go in! Take out the laces first."}; s.gazete=true; return {type:"progress", msg:"You stuffed the shoes with crumpled newspaper 📰", flash:"ayakkabi"}; }
      if(k==="ayakkabi>kalorifer") return {msg:"On top of the radiator the soles came off and the leather cracked! 😱 You saved them at the last moment."};
      if(k==="fon>ayakkabi") return {msg:"Half an hour with the hair dryer... your arm is dead, the shoes are still wet and the glue got soft!"};
      if(k==="ayakkabi>yan"){
        if(s.bagcik && s.gazete) return {type:"win", msg:"Bone dry by morning, and as good as new! 👟☀️"};
        return {msg:"They waited all night... and they're still damp! Something has to soak up the water inside."};
      }
      return null;
    }
  },
  {
    il: "Yozgat",
    title: "The dough won't set! 🍲",
    story: "Soup night in Yozgat! The soup is ready, but the dough that goes with it is still hot and runny. It has to set before you can cut it!",
    bg: "linear-gradient(180deg,#f5f7ff 0%,#c9d3ee 100%)",
    hint: "Spread the dough on the tray and put it on the snow outside to set. If you cut it too early, it sticks to the knife! Then serve it.",
    win: "The dough set in the snow, you cut it into cubes and served it with the hot soup. Spoons at the ready!",
    items: [
      {id:"hamur", em:"🫕", lb:"Hot dough (in the pot)", x:18, y:28, drag:true, show:s=>!s.tepside, look:"Runny and steaming."},
      {id:"tepsi", em:s=> s.kesik ? "cz-tepsiK" : s.tepside ? "cz-tepsiH" : "cz-tepsi", lb:s=> s.kesik ? "Tray (dough cubes)" : s.donmus ? "Tray (dough is set)" : s.tepside ? "Tray (hot dough)" : "Empty tray", x:s=> s.disarda && !s.kesik ? 50 : 50, y:s=> s.disarda && !s.kesik ? 46 : 28, drag:true, target:true, look:"A wide copper tray."},
      {id:"balkon", em:"❄️", lb:"Balcony (snow)", x:82, y:24, target:true, look:"Half a meter of snow!"},
      {id:"bicak", em:"🔪", lb:"Knife", x:20, y:70, drag:true, look:"A sharp knife."},
      {id:"sofra", em:"cz-masaY", lb:"Dinner table (hot soup)", x:50, y:70, target:true, look:"Spicy chicken soup, bubbling hot."},
      {id:"dolap", em:"cz-dolapB", lb:"Fridge (packed full)", x:82, y:80, target:true, look:"The tray won't fit!"}
    ],
    decoys:[{em:"cz-vantilator",lb:"Fan",look:"Left over from summer.",no:"A fan in winter? After two hours the dough was only lukewarm 😅"},{em:"🧂",lb:"Salt",look:"Rock salt.",no:"Salt won't make the dough set, only salty!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="hamur>tepsi"){ s.tepside=true; return {type:"progress", msg:"You poured the dough onto the tray and spread it evenly 🟫", flash:"tepsi"}; }
      if(k==="tepsi>balkon"){ if(!s.tepside) return {msg:"You put an empty tray on the snow 😄"}; if(s.donmus) return {type:"info", msg:"It's already set."}; s.disarda=true; s.donmus=true; return {type:"progress", msg:"You put the tray on the snow. Half an hour later the dough is ice cold and firm ❄️", flash:"tepsi"}; }
      if(k==="tepsi>dolap") return {msg:"The fridge is packed full, the tray didn't fit!"};
      if(k==="bicak>tepsi"){ if(!s.tepside) return {msg:"There's nothing on the tray to cut."}; if(!s.donmus) return {msg:"The hot dough stuck to the knife and turned to mush! 🤢"}; s.kesik=true; return {type:"progress", msg:"You cut the firm dough into cubes 🔪", flash:"tepsi"}; }
      if(k==="hamur>sofra") return {msg:"You served runny dough and nobody knew what it was 😂"};
      if(k==="tepsi>sofra"){ if(s.kesik) return {type:"win", msg:"Hot soup, ice cold dough cubes! Enjoy it Yozgat style 🍲❄️"}; return {msg:"The dough isn't ready yet!"}; }
      return null;
    }
  },
  {
    il: "Kırşehir",
    title: "A string broke before the show! 🪕",
    story: "Five minutes until you go on stage at a folk music night, and a string on your bağlama broke! There's a spare one in the bag.",
    bg: "linear-gradient(180deg,#f7e9d7 0%,#d6a77a 100%)",
    hint: "Put on the string and tighten it with the peg. But don't guess by ear: use the tuner to get the right note, then go on stage.",
    win: "You put on the string, tightened it and tuned it perfectly. You played, and the whole hall got on its feet!",
    items: [
      {id:"baglama", em:"🪕", lb:s=> s.akort ? "Bağlama (in tune)" : s.gergin ? "Bağlama (out of tune)" : s.takili ? "Bağlama (loose string)" : "Bağlama (broken string)", x:30, y:30, drag:true, target:true, look:"Dad's old bağlama, a Turkish lute."},
      {id:"burgu", em:"🔩", lb:"Tuning peg", x:12, y:56, target:true, look:"Tightens or loosens the string."},
      {id:"tel", em:"cz-tel", lb:"Spare string", x:72, y:24, drag:true, show:s=>!s.takili, look:"The spare steel string from the bag."},
      {id:"el", em:"✋", lb:"Your hand", x:40, y:66, drag:true, look:"For turning the peg."},
      {id:"akort", em:"📟", lb:"Tuner", x:72, y:62, drag:true, look:"It turns green when the note is right."},
      {id:"sahne", em:"🎤", lb:"Stage", x:84, y:86, target:true, look:"The audience is waiting!"}
    ],
    decoys:[{em:"cz-bant",lb:"Tape",look:"Sticky tape.",no:"You taped the broken string together... it snapped on the first note 😅"},{em:"🧶",lb:"Wool yarn",look:"Knitting yarn.",no:"Wool yarn doesn't make a sound! 😂"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="tel>baglama"){ s.takili=true; return {type:"progress", msg:"You put on the new string, but it's hanging loose.", flash:"baglama"}; }
      if(k==="el>burgu" || k==="el>baglama"){ if(!s.takili) return {msg:"You turned the peg, but there's no string!"}; if(s.gergin) return {type:"info", msg:"The string is tight."}; s.gergin=true; return {type:"progress", msg:"You turned the peg and the string got tight. But is it the right note? 🤔", flash:"baglama"}; }
      if(k==="akort>baglama"){ if(!s.gergin) return {msg:"A loose string makes no sound, so the tuner shows nothing."}; s.akort=true; return {type:"progress", msg:"You fine-tuned it with the tuner... green light ✅", flash:"baglama"}; }
      if(k==="baglama>sahne"){
        if(s.akort) return {type:"win", msg:"With the first note the hall went silent, then everyone stood up! 🪕👏"};
        if(s.gergin) return {msg:"You played out of tune and the man in the front row covered his ears! 🙉"};
        return {msg:"Going on stage with a missing string?!"};
      }
      return null;
    }
  },
  {
    title: "A bee in the car! 🐝",
    story: "Dad is driving on the highway when a bee flies in through the window and buzzes around the steering wheel. Dad is panicking!",
    bg: "linear-gradient(180deg,#fff9d6 0%,#ffe27a 100%)",
    hint: "Safety first: tell dad to pull over and stop. Then open all the windows and gently guide the bee out with a sheet of paper.",
    win: "Dad pulled over, you opened the windows and guided the bee out with the map. Nobody got stung. Drive on!",
    items: [
      {id:"baba", em:"👨‍✈️", lb:s=> s.durdu ? "Dad (pulled over)" : "Dad (driving!)", x:22, y:28, target:true, look:s=> s.durdu ? "Hazard lights on, feeling better." : "\"A bee! A bee! What do I do?!\" Eyes on the bee!"},
      {id:"ari", em:"🐝", lb:"Bee", x:52, y:20, target:true, look:"Bzzz bzzz... it's scared too."},
      {id:"cam", em:"🪟", lb:s=> s.acik ? "Windows (open)" : "Windows (closed)", x:84, y:30, target:true, look:"Power windows."},
      {id:"soz", em:"💬", lb:"\"Dad, pull over!\"", x:20, y:66, drag:true, look:"Say it in a calm voice."},
      {id:"el", em:"✋", lb:"Your hand", x:50, y:70, drag:true, look:"For pressing the window button."},
      {id:"harita", em:"🗺️", lb:"Paper map", x:82, y:68, drag:true, look:"A folded paper map."}
    ],
    decoys:[{em:"🧴",lb:"Bug spray",look:"A spray from the glove box.",no:"You sprayed in a closed car and everyone is coughing! 🤢"},{em:"🍬",lb:"Sugar",look:"Fruit candy.",no:"The bee came for the candy and landed on your lap! 😱"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="soz>baba"){ if(s.durdu) return {type:"info", msg:"Dad has already stopped."}; s.durdu=true; return {type:"progress", msg:"Dad signaled, pulled over and stopped 🚗", flash:"baba"}; }
      if(k==="el>cam"){ s.acik=true; return {type:"progress", msg:"You opened all the windows wide 🪟", flash:"cam"}; }
      if(k==="harita>ari"){
        if(!s.durdu) return {msg:"Dad was looking at the bee and the car swerved. Honk honk! 😱 You need to stop first."};
        if(!s.acik) return {msg:"You guided the bee, but the windows are closed and it has nowhere to go! It hit the glass and got angry."};
        return {type:"win", msg:"You guided it gently with the map, and bzzz, the bee flew out of the open window 🐝👋"};
      }
      if(k==="el>ari") return {msg:"You chased it with your hand... OUCH! It stung you! 😣"};
      if(k==="harita>baba") return {msg:"Giving dad a map? The road isn't the problem, the bee is! 😄"};
      if(k==="soz>ari") return {msg:"Bees don't listen 😄"};
      return null;
    }
  },
  {
    title: "The silver tray is black! 🥈",
    story: "Your sister's party is tomorrow. Grandma's silver tray has turned completely black! Scrubbing it would take until morning.",
    bg: "linear-gradient(180deg,#f2f2f7 0%,#c6c6d6 100%)",
    hint: "Line the tub with aluminum foil, add baking soda and hot water, and lay the silver in it. The black moves to the foil all by itself!",
    win: "Foil, baking soda, hot water... and the tray is sparkling! The black went to the foil. The tray was the star of the party!",
    items: [
      {id:"tepsi", em:"cz-tepsiG", lb:"Black silver tray", x:20, y:28, drag:true, look:"Black stains all over."},
      {id:"legen", em:s=> s.su ? "cz-legenS" : "cz-legenB", lb:s=> "Tub"+(s.folyo?" +foil":"")+(s.karbonat?" +baking soda":"")+(s.su?" +hot water":""), x:56, y:30, target:true, look:"A plastic tub."},
      {id:"folyo", em:"cz-folyo", lb:"Aluminum foil", x:16, y:64, drag:true, show:s=>!s.folyo, look:"Shiny foil."},
      {id:"karbonat", em:"🧂", lb:"Baking soda", x:44, y:68, drag:true, show:s=>!s.karbonat, look:"A pack of baking soda."},
      {id:"su", em:"cz-kaynar", lb:"Hot water", x:72, y:64, drag:true, show:s=>!s.su, look:"From the kettle."},
      {id:"tel", em:"🧽", lb:"Steel wool", x:86, y:86, drag:true, look:"Rough steel wool."}
    ],
    decoys:[{em:"🧴",lb:"Bleach",look:"Contains chlorine.",no:"Bleach makes silver even blacker, and the smell is awful! 🤢"},{em:"🪥",lb:"Toothbrush",look:"An old toothbrush.",no:"You scrubbed with the brush. Half an hour for one corner. Will it be done by morning?"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="folyo>legen"){ s.folyo=true; return {type:"progress", msg:"You lined the tub with foil, shiny side up ✨", flash:"legen"}; }
      if(k==="karbonat>legen"){ s.karbonat=true; return {type:"progress", msg:"You sprinkled in the baking soda 🧂", flash:"legen"}; }
      if(k==="su>legen"){ s.su=true; return {type:"progress", msg:"You poured in the hot water and it started to fizz ♨️", flash:"legen"}; }
      if(k==="tepsi>legen"){
        if(s.folyo && s.karbonat && s.su) return {type:"win", msg:"You laid the tray in it... and the black disappeared before your eyes! Sparkling 🥈✨"};
        return {msg:"The tray sat in the tub, but nothing happened. Something is missing! 🤔"};
      }
      if(d==="tel") return {msg:"You scratched the silver with steel wool! If grandma sees that... 😱"};
      if(k==="su>tepsi" || k==="karbonat>tepsi" || k==="folyo>tepsi") return {msg:"On the tray itself it does nothing. Everything has to go together in one container!"};
      return null;
    }
  },
  {
    title: "Red sock in the white wash! 🧦",
    story: "The washing machine is washing the whites. Through the glass you see a RED sock spinning around! Save it before everything turns pink!",
    bg: "linear-gradient(180deg,#f2fbff 0%,#c7e8f7 100%)",
    hint: "The door is locked while the machine is running; force it and it breaks. Cancel the program first, wait until the water drains, and open the door when it unlocks.",
    win: "You canceled, the water drained, the door unlocked and you grabbed the sock! The whites stayed white and mom will never know.",
    items: [
      {id:"makine", em:"cz-makine", lb:s=> s.kapak ? "Machine (door open)" : s.bos ? "Machine (unlocked)" : s.iptal ? "Machine (draining)" : "Machine (running, locked)", x:50, y:30, target:true, look:s=> s.kapak ? "A red sock among the whites!" : "The lock light on the door is on 🔒"},
      {id:"dugme", em:"⏹️", lb:"Program button", x:84, y:26, target:true, look:"Hold for 3 seconds for 'Pause / Cancel'."},
      {id:"corap", em:"🧦", lb:"Red sock", x:50, y:56, drag:true, show:s=>s.kapak, look:"This is the culprit!"},
      {id:"el", em:"✋", lb:"Your hand", x:16, y:62, drag:true, look:"For pressing the button and opening the door."},
      {id:"bekle", em:"⏳", lb:"Wait 2 minutes", x:50, y:84, drag:true, look:"Drag it to the machine to wait."},
      {id:"sepet", em:"🧺", lb:"Basket for colors", x:84, y:66, target:true, look:"This is where the red sock belongs!"}
    ],
    decoys:[{em:"🪛",lb:"Screwdriver",look:"A flat screwdriver.",no:"If you force the door with a screwdriver, the lock breaks and the water floods the floor! 😱"},{em:"🧴",lb:"Bleach",look:"Contains chlorine.",no:"If you add bleach now, you'll ruin the red sock and the whites!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>dugme"){ if(s.iptal) return {type:"info", msg:"The program is already canceled."}; s.iptal=true; return {type:"progress", msg:"You held the button for 3 seconds and the program was canceled. The pump is draining the water... 💦", flash:"makine"}; }
      if(k==="bekle>makine"){ if(!s.iptal) return {msg:"While you waited, the machine kept spinning and the whites started to turn pink! 😱"}; if(s.bos) return {type:"info", msg:"The door is already unlocked."}; s.bos=true; return {type:"progress", msg:"The water is gone and the lock light went off 🔓", flash:"makine"}; }
      if(k==="el>makine"){
        if(s.kapak) return {type:"info", msg:"The door is open."};
        if(!s.bos) return {msg:"The door is locked! You pulled and almost broke the handle 😬"};
        s.kapak=true; return {type:"progress", msg:"You opened the door and there it is, the red sock! 🧦", flash:"corap"};
      }
      if(k==="corap>sepet") return {type:"win", msg:"The sock goes in the basket for colors! The whites are safe 🤍"};
      if(k==="corap>makine") return {msg:"You threw the sock back in with the whites?! 😂"};
      if(k==="bekle>dugme") return {msg:"While you waited, the machine kept spinning and the whites started to turn pink! 😱"};
      return null;
    }
  },
  {
    il: "Mersin",
    title: "The tomatoes are green! 🍅",
    story: "A crate of tomatoes arrived from Mersin, but they're all green. Grandma is making tomato paste in two days, so they have to turn red!",
    bg: "linear-gradient(180deg,#f0ffe8 0%,#bfe6a1 100%)",
    hint: "Ripe fruit gives off a gas that ripens other fruit. Put the tomatoes in a paper bag with ripe bananas, close it and store it in a cool, dark cupboard.",
    win: "Paper bag + ripe bananas + dark cupboard! All red in two days. The tomato paste is cooking!",
    items: [
      {id:"domates", em:"cz-domates", lb:"Green tomatoes", x:18, y:28, drag:true, show:s=>!s.dom, look:"Hard and completely green."},
      {id:"muz", em:"🍌", lb:"Ripe bananas", x:50, y:26, drag:true, show:s=>!s.muz, look:"Very ripe bananas with brown spots."},
      {id:"torba", em:"cz-kese", lb:s=> "Paper bag"+(s.dom?" +tomatoes":"")+(s.muz?" +bananas":""), x:50, y:56, drag:true, target:true, look:"A brown paper bag."},
      {id:"dolap", em:"🚪", lb:"Pantry cupboard (cool, dark)", x:84, y:28, target:true, look:"Cool and dark."},
      {id:"buzdolabi", em:"cz-dolapB", lb:"Fridge", x:16, y:82, target:true, look:"Cold!"},
      {id:"gunes", em:"☀️", lb:"Sunny windowsill", x:84, y:82, target:true, look:"Blazing sun."}
    ],
    decoys:[{em:"cz-poset",lb:"Plastic bag",look:"A thin plastic bag.",no:"The tomatoes sweated in the plastic bag and started to go moldy! 🤢"},{em:"🧂",lb:"Salt",look:"A pack of salt.",no:"Salt doesn't make tomatoes red 😅"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="domates>torba"){ s.dom=true; return {type:"progress", msg:"You put the tomatoes in the paper bag 🍅", flash:"torba"}; }
      if(k==="muz>torba"){ s.muz=true; return {type:"progress", msg:"You put the ripe bananas in with them 🍌", flash:"torba"}; }
      if(k==="torba>dolap"){
        if(s.dom && s.muz) return {type:"win", msg:"Two days later you open the bag: bright red! 🍅🍅🍅"};
        if(s.dom) return {msg:"Two days later... a bit pink, but not ready for tomato paste! How about a little helper next to them?"};
        return {msg:"There are no tomatoes in the bag!"};
      }
      if(k==="domates>buzdolabi" || k==="torba>buzdolabi") return {msg:"Tomatoes don't ripen in the cold, and they lose their taste! ❄️"};
      if(k==="domates>gunes" || k==="torba>gunes") return {msg:"In the sun the tomatoes shriveled and their skin split! ☀️😩"};
      if(k==="muz>domates" || k==="domates>muz") return {msg:"You put them side by side in the open. The gas just drifted away and not much happened."};
      return null;
    }
  },
  {
    title: "Dead battery, the car won't start! 🔋",
    story: "You need to get to school, but the car just goes 'click click'. The battery is dead. Your neighbor Ahmet came to help with jumper cables!",
    bg: "linear-gradient(180deg,#eef3f7 0%,#b9c7d3 100%)",
    hint: "RED cable first: plus (+) to plus (+). Then the BLACK cable: from the neighbor's minus (−) to the metal of your engine. The neighbor starts first, then you.",
    win: "Red to plus, black to minus. The neighbor started his car, then yours roared too! You got to school on time.",
    items: [
      {id:"bizim", em:"🚗", lb:s=> "Your car"+(s.kirmizi?" (red connected)":""), x:20, y:28, target:true, look:"Hood open. You can see the + and − of the battery."},
      {id:"komsu", em:"🚙", lb:s=> "Neighbor's car"+(s.siyah?" (black connected)":""), x:80, y:28, target:true, look:"Hood open, battery full."},
      {id:"kirmizi", em:"cz-kirmiziK", lb:"Red cable (+)", x:18, y:62, drag:true, show:s=>!s.kirmizi, look:"Connects the plus poles."},
      {id:"siyah", em:"cz-siyahK", lb:"Black cable (−)", x:50, y:66, drag:true, show:s=>!s.siyah, look:"For the minus pole and the engine metal."},
      {id:"amca", em:"👨‍🦳", lb:s=> s.calisti ? "Ahmet (engine running)" : "Ahmet", x:82, y:62, target:true, look:"\"Tell me when to start!\""},
      {id:"soz", em:"💬", lb:"\"Start the engine!\"", x:48, y:88, drag:true, look:"Give your neighbor a sign."},
      {id:"anahtar", em:"🔑", lb:"Your car key", x:16, y:86, drag:true, look:"Dad's key."}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kirmizi>bizim" || k==="kirmizi>komsu"){ s.kirmizi=true; return {type:"progress", msg:"You connected the red cable to the PLUS (+) of both batteries 🟥", flash:"bizim"}; }
      if(k==="siyah>bizim" || k==="siyah>komsu"){
        if(!s.kirmizi) return {msg:"Stop! The red (+) cable goes first. Otherwise there are sparks ⚡"};
        s.siyah=true; return {type:"progress", msg:"You connected the black cable from the neighbor's minus to the metal of your engine ⬛", flash:"komsu"};
      }
      if(k==="soz>amca"){ if(!(s.kirmizi && s.siyah)) return {msg:"The cables aren't connected, he started it for nothing 😅"}; s.calisti=true; return {type:"progress", msg:"Ahmet started his engine and waited a few minutes 🚙💨", flash:"amca"}; }
      if(k==="anahtar>bizim"){
        if(s.calisti) return {type:"win", msg:"Vrooom! Your car is running too. Thank you, Ahmet! 🚗✨"};
        return {msg:"Click click click... The battery is dead, it won't start!"};
      }
      if(k==="anahtar>komsu" || k==="anahtar>amca") return {msg:"This key is for your car!"};
      return null;
    }
  },
  {
    title: "Which gold coin is fake? ⚖️",
    story: "The old jeweler: \"One of these 3 pouches holds a fake coin, so that pouch is LIGHTER. Find the pouch, then find the fake among its 3 coins. You may use the scale only TWICE!\"",
    bg: "linear-gradient(180deg,#fff7dc 0%,#f2cf6b 100%)",
    hint: "Weigh two pouches. If they're equal, the fake is in the third one, if not, in the lighter one. Open that pouch and weigh two coins: if equal, it's the third, if not, the lighter one!",
    win: "You found the fake in two weighings! The old jeweler: \"I've been asking this riddle for 40 years, and nobody has ever solved it this fast.\"",
    items: [
      {id:"terazi", em:"⚖️", lb:s=> s.sol ? "Scale: on the left "+ad(s.sol)+"..." : (s.sonuc || "Scale")+" ("+(s.tarti||0)+"/2)", x:50, y:24, target:true, look:"The first thing you drop on the scale goes on the left. Drop the second one and it weighs them."},
      {id:"kA", em:"👝", lb:"Pouch A", x:14, y:50, drag:true, show:s=>s.acilan!=="kA", look:"There are 3 gold coins inside."},
      {id:"kB", em:"👝", lb:"Pouch B", x:40, y:50, drag:true, show:s=>s.acilan!=="kB", look:"There are 3 gold coins inside."},
      {id:"kC", em:"👝", lb:"Pouch C", x:66, y:50, drag:true, show:s=>s.acilan!=="kC", look:"There are 3 gold coins inside."},
      {id:"masa", em:"cz-masa", lb:s=> s.acilan ? ad(s.acilan)+" open" : "Table (open a pouch)", x:88, y:62, target:true, look:"Drop a pouch here to open it and pour out the coins."},
      {id:"a1", em:"🪙", lb:"Gold coin 1", x:16, y:78, drag:true, show:s=>!!s.acilan, look:"A shiny gold coin."},
      {id:"a2", em:"🪙", lb:"Gold coin 2", x:42, y:82, drag:true, show:s=>!!s.acilan, look:"A shiny gold coin."},
      {id:"a3", em:"🪙", lb:"Gold coin 3", x:68, y:78, drag:true, show:s=>!!s.acilan, look:"A shiny gold coin."},
      {id:"dede", em:"👴", lb:"Old jeweler", x:86, y:24, target:true, look:"\"Bring me the fake coin. Not the pouch, the coin!\""}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      const AGIR={kA:3,kB:3,kC:2, a1:1,a2:1,a3:1};
      const w=x=> (s.acilan==="kC" && x==="a2") ? 0.5 : AGIR[x];
      if(t==="terazi" && AGIR[d]){
        if(s.sol && s.sol[0]!==d[0]) return {type:"info", msg:"You can't compare a pouch with a coin! Pouch with pouch, coin with coin."};
        if(!s.sol){ if((s.tarti||0)>=2) { Object.keys(s).forEach(x=>delete s[x]); return {msg:"Jeweler: \"You've used both weighings!\" The coins went back into the pouches, start over."}; } s.sol=d; return {type:"progress", msg:ad(d)+" is on the left. What goes on the right?", flash:"terazi"}; }
        if(s.sol===d) return {type:"info", msg:"That one is already on the scale!"};
        const a=w(s.sol), b=w(d); s.tarti=(s.tarti||0)+1; if(d.startsWith("k")) s.keseTarti=true; else s.altinTarti=true;
        s.sonuc = a===b ? ad(s.sol)+" = "+ad(d)+" (equal)" : (a<b ? ad(s.sol)+" is LIGHTER" : ad(d)+" is LIGHTER");
        s.sol=null;
        return {type:"progress", msg:"Weighed: "+s.sonuc, flash:"terazi"};
      }
      if(t==="masa" && d.startsWith("k")){ if(!s.keseTarti && !s.acilan) return {msg:"Jeweler: \"Don't open one before you know which pouch it is! Weigh first.\""}; if(s.acilan) return {type:"info", msg:"There's already an open pouch on the table."}; s.acilan=d; s.sol=null; return {type:"progress", msg:ad(d)+" is open, 3 gold coins on the table 🪙🪙🪙", flash:"masa"}; }
      if(t==="dede" && d.startsWith("a")){
        if(!s.altinTarti) return {msg:"Jeweler: \"How do you know without weighing? I don't accept guesses!\""};
        if(s.acilan==="kC" && d==="a2") return {type:"win", msg:"The jeweler bit the coin: \"Fake! Well done!\" 🏆"};
        return {msg:"The jeweler weighed the coin: \"This is real gold, dear! No guessing.\""};
      }
      if(t==="dede" && d.startsWith("k")) return {msg:"Jeweler: \"Not the pouch, bring me the fake COIN!\""};
      return null;
    }
  },
  {
    il: "Zonguldak",
    title: "The stove is smoking! 🔥",
    story: "Grandpa's house in Zonguldak. You're trying to light the coal stove, but the house is full of smoke and your eyes are burning!",
    bg: "linear-gradient(180deg,#e9e6e1 0%,#a9a29a 100%)",
    hint: "First open the window to let the smoke out. The damper of the stove is closed, open it. Wet wood makes smoke, use DRY wood.",
    win: "Window open, damper open, dry wood in. The stove is drawing air and crackling away!",
    items: [
      {id:"soba", em:"cz-soba", lb:"Coal stove", x:50, y:28, target:true, look:"Smoking inside, no flame."},
      {id:"siber", em:"🎚️", lb:s=> s.siber ? "Damper (open)" : "Damper (closed)", x:50, y:52, target:true, look:"The air flap in the stove pipe."},
      {id:"pencere", em:"🪟", lb:s=> s.pencere ? "Window (open)" : "Window (closed)", x:84, y:26, target:true, look:"The smoke is gathering here."},
      {id:"el", em:"✋", lb:"Your hand", x:16, y:30, drag:true, look:"For opening and turning things."},
      {id:"kuru", em:"🪵", lb:"Dry wood", x:18, y:72, drag:true, look:"Bone dry and crackly."},
      {id:"yas", em:"🌿", lb:"Wet wood", x:82, y:72, drag:true, look:"Freshly cut and damp."}
    ],
    decoys:[{em:"🛢️",lb:"Kerosene",look:"A can of kerosene.",no:"Never pour kerosene into a stove, it flares up! Very dangerous! 😱"},{em:"📰",lb:"Wet newspaper",look:"It was left in the rain.",no:"The wet newspaper only smoked. Even more smoke! 😵"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>pencere"){ if(s.pencere) return {type:"info", msg:"The window is open."}; s.pencere=true; return {type:"progress", msg:"You opened the window wide and the smoke is pouring out 🌬️", flash:"pencere"}; }
      if(k==="el>siber"){ if(s.siber) return {type:"info", msg:"The damper is open."}; s.siber=true; return {type:"progress", msg:"You opened the damper and the stove pipe is drawing air 🎚️", flash:"siber"}; }
      if(k==="yas>soba") return {msg:"The wet wood hissed, and now you can't see a thing for smoke! 😵"};
      if(k==="kuru>soba"){
        if(!s.siber) return {msg:"Even the dry wood smoked, the smoke can't get out through the pipe! Some flap must be closed."};
        if(!s.pencere) return {msg:"The stove is burning, but the room is still full of smoke and you can't breathe! Air it out first."};
        return {type:"win", msg:"It's crackling away and the smoke goes up the pipe. The house is getting warm! 🔥🏠"};
      }
      if(k==="el>soba") return {msg:"Don't touch the stove with your hand, you'll get burned! 🔥"};
      return null;
    }
  },
  {
    title: "The library book got wet! 📚",
    story: "Water spilled on the book you borrowed from the school library! It's due tomorrow and the pages will be all wavy!",
    bg: "linear-gradient(180deg,#f4efe6 0%,#d8c7a7 100%)",
    hint: "Heat makes pages curl. Put paper towels between the pages, close the book, put something heavy on top and wait overnight.",
    win: "The paper towels soaked up the water and the heavy dictionary pressed it flat. In the morning the book looked almost new! The librarian didn't notice a thing.",
    items: [
      {id:"kitap", em:"📘", lb:s=> s.bastirildi ? "Book (under the dictionary)" : s.havlu ? "Book (paper towels inside)" : "Wet book", x:50, y:24, target:true, look:"The pages are sticking together."},
      {id:"havlu", em:"🧻", lb:"Paper towels", x:16, y:56, drag:true, look:"A roll of absorbent paper towels."},
      {id:"sozluk", em:"📕", lb:"Thick dictionary", x:50, y:64, drag:true, look:"A dictionary that weighs 2 kilos."},
      {id:"fon", em:"cz-fon", lb:"Hair dryer", x:84, y:56, drag:true, look:"Hot air."},
      {id:"kalorifer", em:"cz-radyator", lb:"Radiator", x:84, y:26, target:true, look:"Nice and warm."},
      {id:"gece", em:"🌙", lb:"Wait overnight", x:28, y:86, drag:true, look:"Drag it to the book and morning will come."}
    ],
    decoys:[{em:"cz-utu",lb:"Iron",look:"A hot iron.",no:"The iron scorched the pages, the edges turned yellow! 😱"},{em:"🍚",lb:"Rice",look:"A bag of rice.",no:"You buried the book in rice. Now the pages are full of rice 😂"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="havlu>kitap"){ if(s.havlu) return {type:"info", msg:"The paper towels are already in place."}; s.havlu=true; return {type:"progress", msg:"You put paper towels between every few pages 🧻", flash:"kitap"}; }
      if(k==="sozluk>kitap"){ if(!s.havlu) return {msg:"You pressed the wet pages and they stuck together! 😩 Put something in between first."}; s.bastirildi=true; return {type:"progress", msg:"You closed the book and put the thick dictionary on top 📕", flash:"kitap"}; }
      if(k==="gece>kitap"){
        if(s.havlu && s.bastirildi) return {type:"win", msg:"Morning: the pages are dry and perfectly flat! 📘✨"};
        return {msg:"You looked at the book in the morning: the pages dried all wavy! 😩"};
      }
      if(d==="fon") return {msg:"The hair dryer curled the pages and the edges are all wavy!"};
      if(t==="kalorifer") return {msg:"The radiator dried out the pages and the book looks like an accordion! 😱"};
      return null;
    }
  },
  {
    il: "Bolu",
    title: "The stew is too salty! 🧂",
    story: "You're helping an old master chef. You added the salt twice and now the stew is terribly salty! The guests are on their way.",
    bg: "linear-gradient(180deg,#fff8ec 0%,#f0d2a1 100%)",
    hint: "The chef's secret: chop a peeled raw potato and put it in the pot to soak up the salt. Add a little water. Then taste it.",
    win: "The potato soaked up the salt and the water balanced it out. The chef tasted it: \"You'll make a great cook!\"",
    items: [
      {id:"tencere", em:"🍲", lb:s=> (s.patates&&s.su) ? "Stew (balanced)" : "Stew (way too salty!)", x:50, y:28, target:true, look:"Bubbling and it smells good, but there's too much salt."},
      {id:"patates", em:"🥔", lb:s=> s.soyuldu ? "Chopped potato" : "Raw potato", x:16, y:58, drag:true, target:true, show:s=>!s.patates, look:"Unpeeled, with soil on it."},
      {id:"bicak", em:"🔪", lb:"Knife", x:44, y:62, drag:true, look:"For peeling and chopping."},
      {id:"su", em:"💧", lb:"A glass of water", x:78, y:58, drag:true, show:s=>!s.su, look:"Tap water."},
      {id:"kasik", em:"🥄", lb:"Tasting spoon", x:30, y:86, drag:true, look:"For tasting."},
      {id:"dede", em:"👨‍🍳", lb:"Old chef", x:82, y:28, target:true, look:"\"Too much salt? There's a way to fix it. Think!\""}
    ],
    decoys:[{em:"🍬",lb:"Sugar",look:"Granulated sugar.",no:"You put sugar in the salty stew. Sweet and salty disaster! 🤢"},{em:"🧂",lb:"More salt",look:"A salt shaker.",no:"More salt?! 😱"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="bicak>patates"){ if(s.soyuldu) return {type:"info", msg:"It's already chopped."}; s.soyuldu=true; return {type:"progress", msg:"You peeled the potato and chopped it into big pieces 🥔", flash:"patates"}; }
      if(k==="patates>tencere"){ if(!s.soyuldu) return {msg:"You threw in an unpeeled, dirty potato! 😱 Luckily you got it out quickly."}; s.patates=true; return {type:"progress", msg:"The potatoes are in the pot, soaking up the salt 🥔", flash:"tencere"}; }
      if(k==="su>tencere"){ s.su=true; return {type:"progress", msg:"You added a glass of water and stirred 💧", flash:"tencere"}; }
      if(k==="kasik>tencere"){
        if(s.patates && s.su) return {type:"win", msg:"You taste it: just right! The guests can come 🍲😋"};
        return {msg:"You taste it... still terribly salty! 🤢"};
      }
      if(t==="dede") return {msg:"Chef: \"Don't bring it to me, find the fix yourself!\""};
      return null;
    }
  },
  {
    title: "The cork fell into the bottle! 🍾",
    story: "You tried to open grandma's bottle of pomegranate sauce and pushed the cork inside! It's floating in there and nothing comes out of the bottle.",
    bg: "linear-gradient(180deg,#fbe9ea 0%,#e6a6ad 100%)",
    hint: "Push the plastic bag into the bottle but keep its opening outside. Get the cork on top of the bag, then blow the bag up inside. It wraps around the cork, and you pull!",
    win: "The bag puffed up inside and wrapped around the cork, you pulled slowly... POP! The cork is out. Grandma: \"Are you a magician?\"",
    items: [
      {id:"sise", em:"cz-siseM", lb:s=> s.sisti ? "Bottle (bag blown up around the cork)" : s.poset ? "Bottle (bag inside)" : "Bottle (cork inside)", x:50, y:30, target:true, look:"The cork is floating just below the neck."},
      {id:"poset", em:"cz-poset", lb:"Thin plastic bag", x:18, y:62, drag:true, show:s=>!s.poset, look:"A long, thin bag."},
      {id:"ufle", em:"😮‍💨", lb:"Blow", x:50, y:66, drag:true, look:"Blow into the opening of the bag."},
      {id:"el", em:"✋", lb:"Your hand (pull)", x:82, y:62, drag:true, look:"For pulling slowly."},
      {id:"nine", em:"👵", lb:"Grandma", x:84, y:26, target:true, look:"\"What's a salad without pomegranate sauce?\""}
    ],
    decoys:[{em:"🍢",lb:"Skewer",look:"A metal skewer.",no:"You poked it with the skewer and the cork fell apart. The bottle is full of crumbs! 😩"},{em:"🔨",lb:"Hammer",look:"A small hammer.",no:"If you break the bottle, the sauce is gone too! 😱"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="poset>sise"){ s.poset=true; return {type:"progress", msg:"You pushed the bag into the bottle with the opening outside, and got the cork on top of it.", flash:"sise"}; }
      if(k==="ufle>sise"){ if(!s.poset) return {msg:"You blew into the bottle and the sauce splashed in your face! 😂"}; if(s.sisti) return {type:"info", msg:"The bag is already blown up."}; s.sisti=true; return {type:"progress", msg:"You blew into the bag. It puffed up like a balloon and wrapped around the cork 🎈", flash:"sise"}; }
      if(k==="el>sise"){
        if(s.sisti) return {type:"win", msg:"You pulled slowly... POP! The cork is out! 🍾"};
        if(s.poset) return {msg:"You pulled the bag, but the cork stayed inside. The bag has to wrap around the cork!"};
        return {msg:"Your finger doesn't fit in the bottle 😅"};
      }
      if(t==="nine") return {msg:"Grandma: \"First get the cork out, dear.\""};
      return null;
    }
  },
  {
    title: "The thread won't go in! 🪡",
    story: "Grandma wants to sew a button on your best shirt, but her eyes are weak and she can't thread the needle. Help her!",
    bg: "linear-gradient(180deg,#fff0f4 0%,#f5c0cf 100%)",
    hint: "A frayed thread won't go through. Cut the tip at an ANGLE with scissors and wet it a little so the fibers stick together. And hold the needle up to the lamp.",
    win: "Angled cut, wet tip, plenty of light... The thread went through the first time! Grandma sewed on your button.",
    items: [
      {id:"iplik", em:"🧵", lb:s=> (s.kesik&&s.islak) ? "Thread (sharp, wet tip)" : s.kesik ? "Thread (cut at an angle)" : s.islak ? "Thread (wet, frayed)" : "Thread (frayed tip)", x:20, y:28, drag:true, target:true, look:"The tip looks like a brush."},
      {id:"igne", em:"🪡", lb:s=> s.isik ? "Needle (in the light)" : "Needle (in the shade)", x:52, y:30, drag:true, target:true, look:"The eye of the needle is tiny."},
      {id:"lamba", em:"💡", lb:"Desk lamp", x:84, y:28, target:true, look:"A bright light."},
      {id:"makas", em:"✂️", lb:"Scissors", x:20, y:66, drag:true, look:"Sharp scissors."},
      {id:"su", em:"💧", lb:"A drop of water", x:50, y:70, drag:true, look:"Water in a glass."},
      {id:"babaanne", em:"👵", lb:"Grandma", x:82, y:66, target:true, look:"\"I can't see it even with my glasses, dear.\""}
    ],
    decoys:[{em:"🧴",lb:"Glue",look:"Super glue.",no:"The tip got hard as a rock with the glue and stuck to the needle! 😩"},{em:"🔍",lb:"Magnifying glass",look:"A magnifying glass.",no:"With the magnifying glass you had no free hand and the thread slipped again!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="makas>iplik"){ s.kesik=true; return {type:"progress", msg:"You cut the tip of the thread at an angle, nice and sharp ✂️", flash:"iplik"}; }
      if(k==="su>iplik"){ s.islak=true; return {type:"progress", msg:"You wet the tip a little and the fibers stuck together 💧", flash:"iplik"}; }
      if(k==="igne>lamba"){ s.isik=true; return {type:"progress", msg:"You held the needle up to the lamp and the eye lit up 💡", flash:"igne"}; }
      if(k==="iplik>igne"){
        if(s.kesik && s.islak && s.isik) return {type:"win", msg:"Through on the first try! 🪡✨"};
        return {msg:"The thread touched the eye, frayed and didn't go through! "+(!s.kesik?"The tip is frayed. ":"")+(!s.islak?"The fibers don't stick together. ":"")+(!s.isik?"And you can't see the eye.":"")};
      }
      if(k==="igne>iplik") return {msg:"Putting the needle through the thread? 😄 Other way around!"};
      if(t==="babaanne") return {msg:"Grandma: \"You thread the needle, I'll do the sewing.\""};
      return null;
    }
  },
  {
    title: "The chickens won't go in! 🐔",
    story: "It's getting dark in the village. The chickens are all over the yard and must get into the coop before the fox comes. The more you chase them, the more they run!",
    bg: "linear-gradient(180deg,#ffd9a8 0%,#c9895c 100%)",
    hint: "In the dark, chickens go towards the light. Turn on the lamp in the coop, scatter some grain inside and wait. When they're all in, close the door.",
    win: "Light on, grain inside, and one by one the chickens went in. You closed the door and the fox went home hungry!",
    items: [
      {id:"tavuk", em:"🐔", lb:"Chickens (all over the place)", x:22, y:26, target:true, show:s=>!s.girdi, look:"Cluck cluck cluck... scratching around."},
      {id:"kumes", em:"🛖", lb:s=> s.girdi ? "Coop (chickens inside)" : "Coop", x:72, y:30, target:true, look:s=> s.lamba ? "There's a light on inside." : "Pitch dark inside."},
      {id:"lamba", em:s=> s.lamba ? "cz-avize1" : "cz-avize0", lb:s=> s.lamba ? "Coop lamp (on)" : "Coop lamp (off)", x:46, y:46, target:true, look:"The bulb inside the coop."},
      {id:"el", em:"✋", lb:"Your hand", x:16, y:62, drag:true, look:"For pressing the switch and closing the door."},
      {id:"yem", em:"🌾", lb:"A handful of grain", x:50, y:68, drag:true, show:s=>!s.yem, look:"Corn and wheat."},
      {id:"bekle", em:"⏳", lb:"Wait 5 minutes", x:24, y:88, drag:true, look:"Drag it to wait."}
    ],
    decoys:[{em:"cz-sopa",lb:"Stick",look:"A long stick.",no:"You chased them with the stick and the chickens ran in all directions! 🐔💨"},{em:"📯",lb:"Whistle",look:"A whistle.",no:"The whistle scared the chickens up into a tree! 😩"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>lamba"){ s.lamba=true; return {type:"progress", msg:"You turned on the lamp in the coop 💡", flash:"kumes"}; }
      if(k==="yem>kumes"){ s.yem=true; return {type:"progress", msg:"You scattered the grain inside the coop 🌾", flash:"kumes"}; }
      if(k==="yem>tavuk") return {msg:"You scattered the grain in the yard and the chickens spread out even more to eat it!"};
      if(k==="bekle>tavuk" || k==="bekle>kumes"){
        if(s.girdi) return {type:"info", msg:"The chickens are already inside."};
        if(s.lamba && s.yem){ s.girdi=true; return {type:"progress", msg:"One by one, the chickens went into the coop, towards the light and the grain! 🐔🐔🐔", flash:"kumes"}; }
        return {msg:"While you waited it got dark and the chickens were still in the yard. You can hear a fox! 🦊"};
      }
      if(k==="el>kumes"){
        if(s.girdi){ s.kapali=true; return {type:"win", msg:"You closed the door and slid the bolt. The chickens are safe! 🔒🐔"}; }
        return {msg:"You closed the door, but the chickens are outside! 😅"};
      }
      if(k==="el>tavuk") return {msg:"You tried to grab a chicken, but it flapped its wings and got away!"};
      return null;
    }
  },
  {
    il: "Ardahan",
    title: "The doorstep is an ice rink! 🧊",
    story: "It's -25 °C in Ardahan and the steps outside are frozen. Grandpa wants to walk to the mosque, but if he slips, he'll fall!",
    bg: "linear-gradient(180deg,#f0f8ff 0%,#bcd6ee 100%)",
    hint: "Pouring hot water only makes the ice thicker! Shovel the snow first, then sprinkle ash from the stove or salt. And take grandpa by the arm.",
    win: "You shoveled the snow, sprinkled ash from the stove and took grandpa's arm. He got there safely and blessed you!",
    items: [
      {id:"merdiven", em:s=> s.temiz ? "cz-basamak" : "cz-basamakK", lb:s=> s.kul ? "Steps (with ash)" : s.temiz ? "Steps (shiny ice)" : "Steps (snow + ice)", x:50, y:30, target:true, look:"Underneath, the ice is like glass."},
      {id:"kurek", em:"cz-kurek", lb:"Snow shovel", x:16, y:60, drag:true, look:"A sturdy shovel."},
      {id:"kul", em:"cz-kul", lb:"Stove ash", x:44, y:64, drag:true, look:"A bucket of ash from the bottom of the stove."},
      {id:"sicak", em:"cz-kaynar", lb:"Boiling water", x:76, y:62, drag:true, look:"Boiled water in the kettle."},
      {id:"dede", em:"👴", lb:"Grandpa", x:84, y:28, target:true, look:"\"Come on, dear, it's almost time for prayer.\""},
      {id:"kol", em:"🤝", lb:"Take his arm", x:26, y:86, drag:true, look:"Support grandpa."}
    ],
    decoys:[{em:"🧹",lb:"Broom",look:"A straw broom.",no:"A broom can't sweep ice, and the snow is stuck too! 😅"},{em:"🛷",lb:"Sled",look:"A wooden sled.",no:"Taking grandpa there on a sled?! 😂"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kurek>merdiven"){ if(s.temiz) return {type:"info", msg:"The snow is already cleared."}; s.temiz=true; return {type:"progress", msg:"You shoveled the snow aside ⛏️ There's ice underneath!", flash:"merdiven"}; }
      if(k==="kul>merdiven"){ if(!s.temiz) return {msg:"You sprinkled the ash on the snow and it just vanished. Clear the snow first!"}; s.kul=true; return {type:"progress", msg:"You sprinkled ash on the ice. Now it's rough and not slippery 🪨", flash:"merdiven"}; }
      if(k==="sicak>merdiven") return {msg:"You poured the boiling water... two minutes later the ice is even thicker! 🧊😱"};
      if(k==="kol>dede"){
        if(s.temiz && s.kul) return {type:"win", msg:"You took grandpa's arm and went down step by step. No slipping at all! 🤝🕌"};
        return {msg:"You took his arm, but you both slipped! Luckily you landed in soft snow 😅"};
      }
      if(t==="dede") return {msg:"You're giving this to grandpa? 😄"};
      return null;
    }
  },
  {
    title: "Your brother is lost at the mall! 🛍️",
    story: "In the crowded mall you suddenly can't see your little brother! If you run around in panic, you'll get lost too and you won't find him.",
    bg: "linear-gradient(180deg,#f4f0ff 0%,#cdc0f2 100%)",
    hint: "Don't run! Go to the info desk and show the photo on your phone so they can make an announcement. Then WAIT next to the desk. They will bring him there.",
    win: "The info desk made an announcement, security found him in front of the toy store and brought him to the desk. Big hug!",
    items: [
      {id:"danisma", em:"🛎️", lb:s=> s.anons ? "Info desk (announcement made)" : "Info desk", x:50, y:26, target:true, look:"\"How can I help you?\""},
      {id:"magaza", em:"🏬", lb:"Stores (crowded)", x:84, y:28, target:true, look:"Hundreds of people, 3 floors."},
      {id:"telefon", em:"📱", lb:"Your phone (photo)", x:16, y:60, drag:true, look:"A photo you took this morning: yellow coat, blue hat."},
      {id:"sen", em:"🧍", lb:"You", x:50, y:66, drag:true, look:"Your heart is pounding, but you have to stay calm."},
      {id:"bagir", em:"📢", lb:"Run and shout", x:82, y:62, drag:true, look:"Running around and shouting his name."}
    ],
    decoys:[{em:"🍦",lb:"Ice cream",look:"The ice cream in your hand.",no:"This is not the time for ice cream! 😅"},{em:"🎈",lb:"Balloon",look:"Your brother's balloon.",no:"You let the balloon go and nobody even noticed."}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="telefon>danisma"){ s.anons=true; return {type:"progress", msg:"You showed the photo. The lady made an announcement: \"Yellow coat, blue hat...\" 📢", flash:"danisma"}; }
      if(k==="sen>danisma"){
        if(!s.anons) return {msg:"You're waiting at the desk, but nobody is looking for your brother! Tell them about him."};
        return {type:"win", msg:"You waited without leaving. 5 minutes later, security brought your brother! 🤗"};
      }
      if(k==="sen>magaza") return {msg:"You ran from store to store and now you're lost too! 😰"};
      if(k==="bagir>magaza" || k==="bagir>danisma") return {msg:"You shouted and shouted, but nobody heard you in the crowd. Everyone just stared 😳"};
      if(k==="telefon>magaza") return {msg:"You showed the photo to a stranger: \"I haven't seen him.\" There must be a better way."};
      return null;
    }
  },
  {
    title: "A pool and no pump! 🏊",
    story: "You bought a huge inflatable pool, but there was no pump in the box! Blowing it up by mouth makes you dizzy, and the kids can't wait.",
    bg: "linear-gradient(180deg,#e0f7ff 0%,#8fd8f5 100%)",
    hint: "A vacuum cleaner doesn't only suck: put the hose on the BLOWING hole at the back and it blows air! Then plug it in and hold it to the pool.",
    win: "You put the hose on the blowing hole and the huge pool was full of air in 3 minutes. Let the splashing begin!",
    items: [
      {id:"havuz", em:"cz-havuz", lb:"Flat pool", x:50, y:26, target:true, look:"A heap of plastic on the ground."},
      {id:"supurge", em:"cz-esupurge", lb:s=> (s.ufleme?"Vacuum (blowing)":"Vacuum (sucking)")+(s.fis?" ⚡":""), x:20, y:56, drag:true, target:true, look:s=> s.ufleme ? "The hose is on the back hole and blows air." : "The hose is on the front hole: it sucks. There's another hole at the back..."},
      {id:"hortum", em:"cz-hortumG", lb:"Vacuum hose", x:56, y:60, drag:true, show:s=>!s.ufleme, look:"You can take it off and put it on another hole."},
      {id:"priz", em:"cz-priz", lb:"Garden socket", x:84, y:58, target:true, look:"An extension cord is plugged in."},
      {id:"agiz", em:"😮‍💨", lb:"Blow by mouth", x:84, y:28, drag:true, look:"Are your lungs ready?"}
    ],
    decoys:[{em:"cz-pompa",lb:"Hand pump",look:"The nozzle doesn't fit the pool valve.",no:"The pump's nozzle didn't fit the pool valve and the air escaped!"},{em:"cz-vantilator",lb:"Fan",look:"A table fan.",no:"The wind from a fan doesn't go into the pool 😅"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="hortum>supurge"){ s.ufleme=true; return {type:"progress", msg:"You took off the hose and put it on the blowing hole at the back 💨", flash:"supurge"}; }
      if(k==="supurge>priz"){ if(s.fis) return {type:"info", msg:"It's already plugged in."}; s.fis=true; return {type:"progress", msg:"You plugged in the vacuum cleaner ⚡", flash:"supurge"}; }
      if(k==="supurge>havuz"){
        if(!s.fis) return {msg:"It's not plugged in, the vacuum didn't run!"};
        if(!s.ufleme) return {msg:"The vacuum SUCKED the air out of the pool and the plastic shriveled! 😂 It's doing the opposite."};
        return {type:"win", msg:"Whoooosh! The pool puffed up like a balloon 🛟💦"};
      }
      if(k==="agiz>havuz") return {msg:"You blew for five minutes and got dizzy. The pool is still flat 😵"};
      if(k==="hortum>havuz") return {msg:"A hose doesn't blow air by itself, it has to be on the machine!"};
      return null;
    }
  },
  {
    title: "The ketchup won't come out! 🍟",
    story: "The fries are getting cold. You shake the glass ketchup bottle, you hit it... Not a single drop!",
    bg: "linear-gradient(180deg,#fff3e6 0%,#ffc58f 100%)",
    hint: "First clear the dried ketchup from the opening with a toothpick. Then turn the bottle over and gently tap the '57' on its neck with your finger!",
    win: "You cleared the opening, turned the bottle over and tapped its neck. The ketchup came out! The fries were still hot.",
    items: [
      {id:"sise", em:"cz-ketcap", lb:s=> s.akti ? "The ketchup is flowing!" : s.acik ? "Bottle (open)" : "Bottle (dried up)", x:30, y:28, drag:true, target:true, look:"There's a small '57' on the neck. A plug of dried ketchup blocks the opening."},
      {id:"patates", em:"🍟", lb:"French fries", x:76, y:28, target:true, look:"Eat them before they get cold!"},
      {id:"kurdan", em:"cz-kurdan", lb:"Toothpick", x:16, y:64, drag:true, look:"A wooden toothpick."},
      {id:"parmak", em:"☝️", lb:"Your finger", x:46, y:66, drag:true, look:"For tapping the neck of the bottle."},
      {id:"bicak", em:"🔪", lb:"Knife", x:78, y:64, drag:true, look:"A butter knife."}
    ],
    decoys:[{em:"💧",lb:"Water",look:"A glass of water.",no:"You put water in the ketchup and now it's a watery soup! 🤢"},{em:"🔨",lb:"Meat mallet",look:"A meat mallet.",no:"A mallet on a glass bottle?! You almost broke it 😱"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kurdan>sise"){ if(s.acik) return {type:"info", msg:"The opening is already clear."}; s.acik=true; return {type:"progress", msg:"You cleared the dried ketchup from the opening with the toothpick 🦯", flash:"sise"}; }
      if(k==="parmak>sise"){
        if(!s.acik) return {msg:"You hit it and hit it... the opening was blocked, the pressure built up and it splashed on the cap! 😅"};
        s.akti=true; return {type:"progress", msg:"You turned it over and tapped the '57'. The ketchup starts to slide! 🍅", flash:"sise"};
      }
      if(k==="sise>patates"){
        if(s.akti) return {type:"win", msg:"The ketchup flowed over the fries. Enjoy! 🍟❤️"};
        return {msg:"You shook the bottle over the fries. No ketchup, cold fries 😩"};
      }
      if(k==="bicak>sise") return {msg:"You stuck the knife in the bottle, the ketchup stuck to the knife and the opening got blocked even more!"};
      return null;
    }
  },
  {
    title: "Power cut, pitch dark! 🕯️",
    story: "A storm came up at night and the power went out. The candle and matches are in the kitchen drawer, but you can't see a thing. And your phone is at 3%!",
    bg: "linear-gradient(180deg,#3a3f5c 0%,#1f2236 100%)",
    hint: "Use the phone's flashlight only to find the drawer. Light the candle and fix it on a plate so it won't fall over. Keep it away from curtains and carpets!",
    win: "You found the drawer with the flashlight, lit the candle and fixed it on a plate. A warm light until the storm is over!",
    items: [
      {id:"cekmece", em:"🗄️", lb:s=> s.bulundu ? "Drawer (open)" : "Kitchen drawer (in the dark)", x:22, y:26, target:true, look:"Hard to see in the dark."},
      {id:"telefon", em:"📱", lb:"Phone (3%)", x:62, y:24, drag:true, look:"It has a flashlight."},
      {id:"mum", em:"🕯️", lb:s=> s.yandi ? "Candle (lit)" : "Candle", x:22, y:56, drag:true, show:s=>s.bulundu, look:"A long white candle."},
      {id:"kibrit", em:"cz-kibrit", lb:"Matches", x:50, y:60, drag:true, show:s=>s.bulundu, look:"Dry matches."},
      {id:"tabak", em:"🍽️", lb:"Saucer", x:80, y:56, target:true, look:"For fixing the candle."},
      {id:"perde", em:"cz-perde", lb:"Curtain", x:84, y:26, target:true, look:"A lace curtain."}
    ],
    decoys:[{em:"🎮",lb:"Game console",look:"A wireless controller.",no:"No power, so the console won't work 😅"},{em:"📺",lb:"Tablet",look:"The battery is dead.",no:"The tablet's battery is at zero, the screen is black."}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="telefon>cekmece"){ if(s.bulundu) return {type:"info", msg:"The drawer is open."}; s.bulundu=true; return {type:"progress", msg:"You found the drawer with the flashlight. Candle and matches, there they are! Then the phone died 🔦", flash:"mum"}; }
      if(d==="telefon") return {msg:"You looked around with the flashlight and the battery died! 🪫 Now it's even darker."};
      if(k==="kibrit>mum"){ s.yandi=true; return {type:"progress", msg:"You struck a match and lit the candle 🕯️", flash:"mum"}; }
      if(k==="mum>tabak"){
        if(!s.yandi) return {msg:"You put the unlit candle on the plate... still dark!"};
        return {type:"win", msg:"You dripped some melted wax on the plate and stuck the candle to it. Safe and bright! 🕯️✨"};
      }
      if(k==="mum>perde" || k==="kibrit>perde") return {msg:"A flame near the curtain?! It almost caught fire! 🔥😱"};
      if(k==="kibrit>tabak") return {msg:"You lit the match on the plate and it burned out."};
      return null;
    }
  },
  {
    title: "The cat hates the carrier! 🐈",
    story: "Pamuk needs a vaccination and you have to go to the vet. But as soon as she sees the carrier, she grabs the door with all four paws!",
    bg: "linear-gradient(180deg,#fff2fb 0%,#f2c4e3 100%)",
    hint: "Make the carrier nice for her: put her blanket with her own smell and her favorite food inside. Then stand the carrier UPRIGHT and slowly lower the cat in, back first.",
    win: "Blanket, food, upright carrier... Pamuk slid in purring. You got to the vet on time!",
    items: [
      {id:"kedi", em:"🐈", lb:"Pamuk the cat", x:22, y:28, drag:true, target:true, look:"Puffed-up tail, suspicious look."},
      {id:"canta", em:"cz-tasima", lb:s=> "Cat carrier"+(s.dik?" (upright)":"")+(s.battaniye?" +blanket":"")+(s.mama?" +food":""), x:70, y:30, target:true, look:"A plastic carrier with a door at the front."},
      {id:"battaniye", em:"🧣", lb:"Pamuk's blanket", x:16, y:66, drag:true, show:s=>!s.battaniye, look:"It smells like her."},
      {id:"mama", em:"🐟", lb:"Cat treats", x:50, y:66, drag:true, show:s=>!s.mama, look:"Her favorite tuna treats."},
      {id:"el", em:"✋", lb:"Your hand", x:82, y:66, drag:true, look:"For turning the carrier."}
    ],
    decoys:[{em:"🧹",lb:"Broom",look:"A broom.",no:"You chased her with the broom and Pamuk ran under the bed! 🙀"},{em:"🥛",lb:"Milk",look:"A bowl of cow's milk.",no:"Cow's milk isn't good for cats, it upsets their stomach!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="battaniye>canta"){ s.battaniye=true; return {type:"progress", msg:"You put her blanket in the carrier. Now it smells like home 🧣", flash:"canta"}; }
      if(k==="mama>canta"){ s.mama=true; return {type:"progress", msg:"You put the treats at the very bottom of the carrier 🐟", flash:"canta"}; }
      if(k==="el>canta"){ if(s.dik) return {type:"info", msg:"The carrier is already upright."}; s.dik=true; return {type:"progress", msg:"You stood the carrier upright with the door facing up ⬆️", flash:"canta"}; }
      if(k==="kedi>canta"){
        if(s.dik && s.battaniye && s.mama) return {type:"win", msg:"You lowered Pamuk slowly, she knew the smell and dived for the treats. Door closed! 🐈💜"};
        if(!s.dik) return {msg:"Pamuk grabbed the edge of the door with all four paws and scratched! 😾"};
        return {msg:"She went in and jumped right out again. It feels strange to her in there!"};
      }
      if(k==="el>kedi") return {msg:"You grabbed Pamuk by the neck, she hissed and ran away 😾"};
      if(k==="mama>kedi") return {msg:"She ate the treats right away... and now she has no reason to go into the carrier 😅"};
      return null;
    }
  },
  {
    il: "Aydın",
    title: "Drying figs! 🌿",
    story: "Fig season in Aydın! You're drying fresh figs in the sun. But flies, bees and the evening dew can ruin them all.",
    bg: "linear-gradient(180deg,#fff4d8 0%,#e7c27a 100%)",
    hint: "Put the figs on the tray, take it up to the sunny roof and cover it with muslin. In the evening, bring the tray in before the dew falls!",
    win: "Tray, sun, muslin, and inside at night! A week later the dried figs were sweet as honey. Aydın would be proud!",
    items: [
      {id:"incir", em:"cz-incir", lb:"Fresh figs", x:16, y:28, drag:true, show:s=>!s.dizildi, look:"Sweet and soft."},
      {id:"tepsi", em:s=> s.ortulu ? "cz-hasirO" : s.dizildi ? "cz-hasirI" : "cz-hasir", lb:s=> "Straw tray"+(s.dizildi?" (with figs)":"")+(s.ortulu?" (covered)":"")+(s.damda?" ☀️":""), x:46, y:30, drag:true, target:true, look:"A straw tray that lets air through."},
      {id:"dam", em:"🏠", lb:"Sunny roof", x:84, y:20, target:true, look:"Full sun all day long."},
      {id:"tulbent", em:"cz-tulbent", lb:"Muslin cloth", x:16, y:64, drag:true, show:s=>!s.ortulu, look:"A thin cloth with tiny holes. Air gets through, flies don't."},
      {id:"ay", em:"🌙", lb:"Evening is coming! Dew will fall", x:50, y:62, target:true, show:s=>s.damda && s.ortulu, look:"The sun is setting and the air is getting damp."},
      {id:"ev", em:"🚪", lb:"House (inside)", x:84, y:80, target:true, look:"Dry and cool."}
    ],
    decoys:[{em:"cz-poset",lb:"Plastic cover",look:"Airtight plastic.",no:"The figs sweated under the plastic and went moldy! 🤢"},{em:"🧴",lb:"Fly spray",look:"A spray.",no:"Never spray poison on figs you're going to eat! 😱"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="incir>tepsi"){ s.dizildi=true; return {type:"progress", msg:"You put the figs on the tray one by one, with space in between 🟣", flash:"tepsi"}; }
      if(k==="tulbent>tepsi"){ if(!s.dizildi) return {msg:"Covering an empty tray? 😄"}; s.ortulu=true; return {type:"progress", msg:"You covered them with muslin. No flies can get in 🧕", flash:"tepsi"}; }
      if(k==="tepsi>dam"){
        if(!s.dizildi) return {msg:"You took an empty tray up to the roof 😄"};
        if(s.damda) return {type:"info", msg:"The tray is already on the roof."};
        s.damda=true;
        if(!s.ortulu){ s.dizildi=false; s.damda=false; return {msg:"You left it uncovered and the bees and flies went for the figs! You picked new ones, start again."}; }
        return {type:"progress", msg:"You took the tray up to the sunny roof ☀️ They dried all day... and evening is coming!", flash:"ay"};
      }
      if(k==="tepsi>ev"){
        if(s.damda && s.ortulu) return {type:"win", msg:"You brought it in before the dew fell! A week of this: dried figs, sweet as honey 🌿🟣"};
        return {msg:"Bringing them in before they've seen the sun? The figs are still juicy!"};
      }
      if(k==="tepsi>ay") return {msg:"They stayed outside overnight, the dew made them wet and they started to go moldy! 😩"};
      return null;
    }
  },
  {
    title: "The rice burned! 🍚",
    story: "The guests are at the table and the bottom of the rice is burned! There's a burnt smell from the kitchen. Save the rice before it all smells!",
    bg: "linear-gradient(180deg,#fffaf0 0%,#f0dcb9 100%)",
    hint: "Turn off the stove first. Set the pot in cold water to stop the burning. Put a slice of bread on top to soak up the smell. And never stir it!",
    win: "Stove off, pot in cold water, bread on top. Nobody noticed a thing, and the rice was perfect!",
    items: [
      {id:"tencere", em:"🍲", lb:s=> s.sogudu ? "Rice (in cold water)" : "Rice (bottom burning!)", x:50, y:28, drag:true, target:true, look:"Nice on top, charcoal at the bottom."},
      {id:"ocak", em:s=> s.kapali ? "cz-ocak" : "cz-ocakY", lb:s=> s.kapali ? "Stove (off)" : "Stove (on)", x:16, y:28, target:true, look:"There's still a flame underneath."},
      {id:"legen", em:"cz-legen", lb:"Tub of cold water", x:84, y:28, target:true, look:"Cold water in the sink."},
      {id:"el", em:"✋", lb:"Your hand", x:16, y:66, drag:true, look:"For turning off the stove."},
      {id:"ekmek", em:"🍞", lb:"A slice of bread", x:48, y:66, drag:true, look:"A stale slice."},
      {id:"kepce", em:"🥄", lb:"Ladle", x:82, y:66, drag:true, look:"A rice ladle."}
    ],
    decoys:[{em:"🧴",lb:"Air freshener",look:"Lavender scent.",no:"Burnt rice with lavender?! Even worse 🤢"},{em:"🧂",lb:"Spice",look:"Cumin.",no:"Cumin didn't hide the burnt smell. Now it's cumin rice too 😅"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>ocak"){ if(s.kapali) return {type:"info", msg:"The stove is off."}; s.kapali=true; return {type:"progress", msg:"You turned off the stove right away 🔥❌", flash:"ocak"}; }
      if(k==="tencere>legen"){ if(!s.kapali) return {msg:"You took the pot, but the stove was still on! Turn it off first, before something catches fire."}; if(s.sogudu) return {type:"info", msg:"The pot is already in the water."}; s.sogudu=true; return {type:"progress", msg:"You set the bottom of the pot in cold water. Tssss... the burning stopped 💦", flash:"tencere"}; }
      if(k==="ekmek>tencere"){
        if(s.sogudu) return {type:"win", msg:"The bread soaked up the burnt smell. Fluffy rice from the top, and the guests loved it! 🍚"};
        return {msg:"You put the bread on top, but the bottom is still burning and the smell is getting worse!"};
      }
      if(k==="kepce>tencere") return {msg:"You stirred it and the burnt layer mixed into all the rice! Now everything smells 😩"};
      if(k==="tencere>ocak") return {msg:"The pot is already burning on the stove! 😱"};
      return null;
    }
  },
  {
    title: "Your sister has a splinter! 🪵",
    story: "Your little sister got a splinter in her finger while playing on a wooden bench. She's crying and won't let anyone touch it. And mom is at work!",
    bg: "linear-gradient(180deg,#fff6ef 0%,#f7cdb0 100%)",
    hint: "Squeezing pushes the splinter in deeper! Clean the tweezers with cologne first, check with the magnifying glass which way it went in, then pull it out THE SAME way. Band-aid last.",
    win: "Clean tweezers, magnifying glass, one pull in the right direction! The splinter came out and you put on a band-aid. Your sister: \"It didn't hurt at all!\"",
    items: [
      {id:"parmak", em:"☝️", lb:s=> s.cikti ? "Finger (splinter out)" : s.gordu ? "Finger (splinter at an angle)" : "Your sister's finger", x:50, y:28, target:true, look:"A small brown line."},
      {id:"cimbiz", em:"cz-cimbiz", lb:s=> s.temiz ? "Tweezers (clean)" : "Tweezers", x:16, y:58, drag:true, target:true, look:"Tweezers with a fine tip."},
      {id:"kolonya", em:"🍋", lb:"Cologne", x:42, y:62, drag:true, look:"Lemon cologne."},
      {id:"buyutec", em:"🔍", lb:"Magnifying glass", x:70, y:58, drag:true, look:"Grandpa's magnifying glass."},
      {id:"bant", em:"🩹", lb:"Band-aid", x:84, y:28, drag:true, look:"A colorful one for kids."},
      {id:"kardes", em:"😢", lb:"Your sister", x:16, y:26, target:true, look:"\"It hurts so much!\""}
    ],
    decoys:[{em:"🪡",lb:"Pin",look:"A dirty pin.",no:"Poking around with a dirty pin causes an infection! 😱"},{em:"🦷",lb:"Your teeth",look:"...",no:"Pulling out a splinter with your teeth?! Not very clean 🤢"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kolonya>cimbiz"){ s.temiz=true; return {type:"progress", msg:"You wiped the tips of the tweezers with cologne 🍋", flash:"cimbiz"}; }
      if(k==="buyutec>parmak"){ s.gordu=true; return {type:"progress", msg:"You took a look: the splinter went in at an angle, from left to right 🔍", flash:"parmak"}; }
      if(k==="cimbiz>parmak"){
        if(!s.temiz) return {msg:"The tweezers are dirty! You'd infect the wound, clean them first."};
        if(!s.gordu) return {msg:"You pulled without looking, the splinter broke and half of it is still inside! 😣"};
        if(s.cikti) return {type:"info", msg:"The splinter is already out."};
        s.cikti=true; return {type:"progress", msg:"One pull, the same way it went in. It's out! ✔", flash:"parmak"};
      }
      if(k==="bant>parmak"){
        if(s.cikti) return {type:"win", msg:"You put on the band-aid. Your sister smiled: \"It didn't hurt at all!\" 🩹😊"};
        return {msg:"You put a band-aid on top and the splinter is still inside! 😩"};
      }
      if(k==="kolonya>parmak") return {msg:"You poured cologne on the open wound and your sister jumped with pain! 😭"};
      if(t==="kardes") return {msg:"Your sister hides her hand: \"First tell me what you're going to do!\""};
      return null;
    }
  },
  {
    title: "The cookies are burning! 🍪",
    story: "The first tray of holiday cookies came out black at the bottom! The oven is too hot from below. You have to save the second tray.",
    bg: "linear-gradient(180deg,#fff4e6 0%,#f2c89b 100%)",
    hint: "Line the tray with baking paper, put it on the MIDDLE rack instead of the bottom one, and turn the oven down to 170.",
    win: "Baking paper, middle rack, 170 degrees... golden cookies! They were the star of the holiday table.",
    items: [
      {id:"tepsi", em:"🍪", lb:s=> s.kagit ? "Cookie tray (baking paper)" : "Cookie tray", x:20, y:26, drag:true, target:true, look:"Rows of raw cookies."},
      {id:"alt", em:"cz-rafA", lb:"Bottom rack", x:62, y:62, target:true, look:"Too close to the heating element."},
      {id:"orta", em:"cz-rafO", lb:"Middle rack", x:62, y:38, target:true, look:"Even heat from all sides."},
      {id:"derece", em:"🌡️", lb:s=> s.derece ? "Oven: 170°" : "Oven: 220° (too hot)", x:84, y:16, target:true, look:"Set with the knob."},
      {id:"kagit", em:"📜", lb:"Baking paper", x:16, y:62, drag:true, show:s=>!s.kagit, look:"Paper for baking."},
      {id:"el", em:"✋", lb:"Your hand", x:30, y:86, drag:true, look:"For turning the knob."}
    ],
    decoys:[{em:"🧈",lb:"Butter",look:"A stick of butter.",no:"You put more butter on the tray and the bottoms fried even more!"},{em:"⏱️",lb:"Timer",look:"A kitchen timer.",no:"You set a shorter time. The bottoms burned again and the tops are raw! 😩"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="kagit>tepsi"){ s.kagit=true; return {type:"progress", msg:"You lined the tray with baking paper and put the cookies on it 📜", flash:"tepsi"}; }
      if(k==="el>derece"){ if(s.derece) return {type:"info", msg:"It's already at 170°."}; s.derece=true; return {type:"progress", msg:"You turned the oven down to 170 degrees 🌡️", flash:"derece"}; }
      if(k==="tepsi>alt") return {msg:"The bottom rack is too close to the heating element! The second tray burned too 😩"};
      if(k==="tepsi>orta"){
        if(s.kagit && s.derece) return {type:"win", msg:"15 minutes later: golden cookies, and they smell amazing! 🍪✨"};
        return {msg:"The middle rack is good, but there's a problem. "+(!s.derece?"The oven is still at 220° and the edges burned! ":"")+(!s.kagit?"The cookies stuck to the tray and broke!":"")};
      }
      return null;
    }
  },
  {
    title: "The fire alarm is ringing! 🚨",
    story: "The fire alarm is ringing in your building! There's a faint smell of smoke in the hallway. You're home alone on the 5th floor.",
    bg: "linear-gradient(180deg,#ffe8e3 0%,#f39b8b 100%)",
    hint: "Before you open the door, touch it with the BACK of your hand: if it's hot, don't open it! Cover your mouth with a wet cloth and go down the stairs bent low. NEVER use the elevator in a fire.",
    win: "You checked the door, covered your mouth with a wet towel and went down the stairs bent low. \"Well done!\" said the firefighters outside.",
    items: [
      {id:"kapi", em:"🚪", lb:s=> s.kontrol ? "Door (cool, safe)" : "Front door", x:50, y:24, target:true, look:"It leads to the hallway."},
      {id:"asansor", em:"🛗", lb:"Elevator", x:84, y:26, target:true, look:"Its door is open, waiting."},
      {id:"merdiven", em:"cz-basamak", lb:"Fire stairs", x:16, y:26, target:true, look:"They lead down."},
      {id:"el", em:"🤚", lb:"Back of your hand", x:20, y:62, drag:true, look:"For checking if the door is hot."},
      {id:"havlu", em:"cz-havlu", lb:"Wet towel", x:50, y:66, drag:true, show:s=>!s.havlu, look:"You wet it under the tap."},
      {id:"sen", em:"🧍", lb:s=> s.havlu ? "You (mouth covered)" : "You", x:80, y:62, drag:true, target:true, look:"Stay calm and think!"}
    ],
    decoys:[{em:"🎒",lb:"Your stuff",look:"Tablet, game console...",no:"Don't waste time packing your things! Your life comes first. 🚫"},{em:"💧",lb:"Bucket of water",look:"A bucket full of water.",no:"Don't try to put out the fire yourself. Get out and wait for the firefighters!"}],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="el>kapi"){ s.kontrol=true; return {type:"progress", msg:"You touched it with the back of your hand: the door is cool. The hallway is safe, so you opened the door 🤚", flash:"kapi"}; }
      if(k==="havlu>sen"){ s.havlu=true; return {type:"progress", msg:"You covered your mouth and nose with the wet towel 🧻", flash:"sen"}; }
      if(k==="sen>asansor") return {msg:"NEVER USE THE ELEVATOR IN A FIRE! If the power goes out, you're trapped 😱"};
      if(k==="sen>merdiven"){
        if(!s.kontrol) return {msg:"You rushed out without checking the door! What if the hallway had been on fire? 😱"};
        if(!s.havlu) return {msg:"There's smoke in the stairway and you started to cough! Cover your mouth with something 😷"};
        return {type:"win", msg:"You went down bent low, holding the handrail. You're outside and safe! 🚒✔"};
      }
      if(k==="sen>kapi") return {msg:"Stop! Check if the door is hot before you open it!"};
      if(k==="havlu>kapi") return {msg:"You wrapped the towel around the door? Your mouth needs it!"};
      return null;
    }
  },
  {
    title: "GRAND FINALE: Grandpa's chest! 🗝️",
    story: "Grandpa's old chest is locked with a 3-digit code. Grandpa smiles: \"The code is hidden in this room. First the day on the calendar, then the clock that STOPPED, then the number of my grandchildren.\"",
    bg: "linear-gradient(180deg,#f7e7c9 0%,#c99e63 100%)",
    hint: "Look at the calendar with the magnifying glass. A clock in a mirror is REVERSED, so move the armchair to see the real one. Turn the photo OVER. Then take the code note to the chest.",
    win: "7-4-3! The chest creaked open. Inside: grandpa's childhood toys and a note: \"You've got brains, well done!\" 🏆",
    items: [
      {id:"sandik", em:"cz-sandik", lb:"Locked chest (_ _ _)", x:50, y:22, target:true, look:"A brass lock with 3 digits."},
      {id:"takvim", em:"📅", lb:"Wall calendar", x:14, y:22, target:true, look:"One day is circled in red, but the writing is tiny."},
      {id:"ayna", em:"🪞", lb:"Mirror", x:86, y:22, target:true, look:"In the mirror you can see the wall clock behind you."},
      {id:"koltuk", em:"🛋️", lb:s=> s.cekildi ? "Armchair (moved)" : "Couch", x:84, y:46, target:true, look:"There seems to be something on the wall behind it."},
      {id:"saat", em:"🕓", lb:"Wall clock (stopped)", x:50, y:64, target:true, show:s=>s.cekildi, look:"The battery is dead and the hands have stopped."},
      {id:"foto", em:"🖼️", lb:s=> s.cevrildi ? "Photo (turned over)" : "Family photo", x:16, y:46, target:true, look:"Grandpa, grandma and the grandchildren under a tree."},
      {id:"buyutec", em:"🔍", lb:"Magnifying glass", x:16, y:86, drag:true, look:"For reading small writing."},
      {id:"el", em:"✋", lb:"Your hand", x:48, y:86, drag:true, look:"For pulling and turning things."},
      {id:"kagit", em:"📝", lb:s=> "Code: "+(s.h1||"_")+" "+(s.h2||"_")+" "+(s.h3||"_"), x:80, y:86, drag:true, look:"This is where you write the digits you find."},
      {id:"dede", em:"👴", lb:"Grandpa", x:50, y:44, target:true, look:"\"First the day, then the clock that STOPPED, then my grandchildren. Don't always trust your eyes!\""}
    ],
    combine(d,t,s){
      const k=d+">"+t;
      if(k==="buyutec>takvim"){ s.h1="7"; return {type:"progress", msg:"You read it with the magnifying glass: March 7 is circled! The first digit is 7 📅", flash:"kagit"}; }
      if(k==="buyutec>ayna" || k==="el>ayna"){ s.h2="8"; return {type:"progress", msg:"The clock in the mirror says 8:00... You wrote 8 as the second digit. (But isn't everything reversed in a mirror? 🤔)", flash:"kagit"}; }
      if(k==="el>koltuk"){ if(s.cekildi) return {type:"info", msg:"The armchair has already been moved."}; s.cekildi=true; return {type:"progress", msg:"You moved the armchair and found the wall clock behind it! 🕓", flash:"saat"}; }
      if(k==="buyutec>saat" || k==="el>saat"){ s.h2="4"; return {type:"progress", msg:"You looked at the real clock: it stopped at 4:00! The second digit is 4 🕓", flash:"kagit"}; }
      if(k==="el>foto"){ s.cevrildi=true; s.h3="3"; return {type:"progress", msg:"You turned the photo over. On the back: \"With my three grandchildren, 2009\". The third digit is 3 🖼️", flash:"kagit"}; }
      if(k==="buyutec>foto") return {type:"info", msg:"A tree and smiling faces on the front... no number. How about the back?"};
      if(k==="kagit>sandik"){
        const sifre=(s.h1||"_")+(s.h2||"_")+(s.h3||"_");
        if(sifre==="743") return {type:"win", msg:"Click! 7-4-3 is right! The chest is open 🧰✨"};
        if(sifre.includes("_")) return {msg:"The code isn't complete! The lock didn't open. Find all the digits."};
        s.h2=s.h2==="8"?null:s.h2; return {msg:"The lock didn't open! "+sifre+" is wrong. Grandpa: \"I told you not to always trust your eyes!\" 😉"};
      }
      if(k==="kagit>dede") return {msg:"Grandpa: \"Don't tell me the code, tell the chest!\""};
      if(k==="buyutec>sandik") return {type:"info", msg:"The lock has three number dials."};
      return null;
    }
  },
];

