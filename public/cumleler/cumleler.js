// Bisco English Words · bağlam cümleleri (1 Aralık 2026, pilot: bölge 1–5).
// Kullanıcı: "sadece kelime bilmek yeterli olmaz … bağlamı içinde verelim, I love mom, I love dad'ten başlayarak, I have 1 brother, I have 1 sister.
// sonra hep önceki temanın üstüne bina ederek gidelim ve gizli tekrar ile her tema sonunda cümleler verelim pul ödülünden önceki adım olarak."
// Her bölge bir kalıp ekler; cümlelerde yalnızca öğrenilmiş kelimeler ve kalıp sözcükleri (I, my, love, like, have, is, a) olur.
// Bir cümle: id (ses dosyası: SES ARŞİVİ\Bisco English Words cümleleri\Frankie\<id>.m4a; 2 Aralık 2026'ya kadar Heart\), en (söylenen ve yazılı modda görünen metin),
// serit (resimli şerit: 'ben' = BiscoKid / I, 'kalp' = love, 'gulen' = like, öteki her şey kelime anahtarı = kelime resmi),
// h (şeritte sorulan yer: seçme ve boşluk etkinliği burayı değiştirir), c (çekirdek kalıp cümlesi: her derste en az biri gelir).
// Bölge dersinin sonunda 3 cümle seçilir: 1 çekirdek + 2 cümle; önceki bölgelerden zamanı gelmiş ya da yanlış yapılmış kelime taşıyan cümle ağır basar (gizli tekrar).
window.BISCO_CUMLE = {
  1: [ // I love my …
    { id: 'r1-01', en: 'I love my mom.', serit: ['ben', 'kalp', 'mom'], h: 2, c: 1 },
    { id: 'r1-02', en: 'I love my dad.', serit: ['ben', 'kalp', 'dad'], h: 2, c: 1 },
    { id: 'r1-03', en: 'I love my family.', serit: ['ben', 'kalp', 'family'], h: 2 },
    { id: 'r1-04', en: 'I love my grandma.', serit: ['ben', 'kalp', 'grandma'], h: 2 },
    { id: 'r1-05', en: 'I love my grandpa.', serit: ['ben', 'kalp', 'grandpa'], h: 2 },
    { id: 'r1-06', en: 'I love my brother.', serit: ['ben', 'kalp', 'brother'], h: 2 },
    { id: 'r1-07', en: 'I love my sister.', serit: ['ben', 'kalp', 'sister'], h: 2 },
    { id: 'r1-08', en: 'I love my uncle.', serit: ['ben', 'kalp', 'uncle'], h: 2 }
  ],
  2: [ // selamlaşma + aile
    { id: 'r2-01', en: 'Hello, Mom!', serit: ['hello', 'mom'], h: 0, c: 1 },
    { id: 'r2-02', en: 'Good morning, Dad!', serit: ['good-morning', 'dad'], h: 0, c: 1 },
    { id: 'r2-03', en: 'Good night, Grandma!', serit: ['good-night', 'grandma'], h: 0 },
    { id: 'r2-04', en: 'Thank you, Grandpa!', serit: ['thank-you', 'grandpa'], h: 0 },
    { id: 'r2-05', en: 'Goodbye, Uncle!', serit: ['goodbye', 'uncle'], h: 0 },
    { id: 'r2-06', en: 'Sorry, Mom!', serit: ['sorry', 'mom'], h: 0 },
    { id: 'r2-07', en: 'Well done, sister!', serit: ['well-done', 'sister'], h: 0 },
    { id: 'r2-08', en: 'Thank you, Aunt!', serit: ['thank-you', 'aunt'], h: 0 }
  ],
  3: [ // I like … / … likes …
    { id: 'r3-01', en: 'I like red.', serit: ['ben', 'gulen', 'red'], h: 2, c: 1 },
    { id: 'r3-02', en: 'I like blue.', serit: ['ben', 'gulen', 'blue'], h: 2, c: 1 },
    { id: 'r3-03', en: 'Mom likes green.', serit: ['mom', 'gulen', 'green'], h: 2 },
    { id: 'r3-04', en: 'Dad likes yellow.', serit: ['dad', 'gulen', 'yellow'], h: 2 },
    { id: 'r3-05', en: 'My sister likes pink.', serit: ['sister', 'gulen', 'pink'], h: 2 },
    { id: 'r3-06', en: 'My brother likes orange.', serit: ['brother', 'gulen', 'orange-7'], h: 2 },
    { id: 'r3-07', en: 'Grandma likes purple.', serit: ['grandma', 'gulen', 'purple'], h: 2 },
    { id: 'r3-08', en: 'Grandpa likes brown.', serit: ['grandpa', 'gulen', 'brown'], h: 2 }
  ],
  // 6 Aralık 2026 sırası: 4 Pets, 5 Fruit, 6 Toys, 7 Numbers, 8 Face. Kullanıcı: "toys, fruit ve petsi sayılardan önce öğretirsek cümle kurmada bu 3 ünite
  // kelimelerini kullanırız". Sayılı cümleler 7. bölgeye (Numbers) toplandı; 4–6'da sayı yok.
  4: [ // I have a … / My … is … (renk) (önce 5. bölge)
    { id: 'r4-01', en: 'I have a dog.', serit: ['ben', 'dog'], h: 1, c: 1 },
    { id: 'r4-02', en: 'I have a cat.', serit: ['ben', 'cat'], h: 1, c: 1 },
    { id: 'r4-03', en: 'My dog is brown.', serit: ['dog', 'brown'], h: 0 },
    { id: 'r4-04', en: 'My bird is yellow.', serit: ['bird', 'yellow'], h: 0 },
    { id: 'r4-05', en: 'My fish is orange.', serit: ['fish', 'orange-7'], h: 0 },
    { id: 'r4-06', en: 'I love my puppy.', serit: ['ben', 'kalp', 'puppy'], h: 2 },
    { id: 'r4-07', en: 'My kitten is white.', serit: ['kitten', 'white'], h: 0 },
    { id: 'r4-08', en: 'My turtle is green.', serit: ['turtle', 'green'], h: 0 },
    { id: 'r4-09', en: 'I like my rabbit.', serit: ['ben', 'gulen', 'rabbit'], h: 2 },
    { id: 'r4-10', en: 'Hello, hamster!', serit: ['hello', 'hamster'], h: 1 }
  ],
  5: [ // I like … / … likes … + meyve; evcil hayvanlar tekrar (önce 7. bölge)
    { id: 'r5-01', en: 'I like apples.', serit: ['ben', 'gulen', 'apple'], h: 2, c: 1 },
    { id: 'r5-02', en: 'I like bananas.', serit: ['ben', 'gulen', 'banana'], h: 2, c: 1 },
    { id: 'r5-03', en: 'My rabbit likes pears.', serit: ['rabbit', 'gulen', 'pear'], h: 2 },
    { id: 'r5-04', en: 'The strawberry is red.', serit: ['strawberry', 'red'], h: 0 },
    { id: 'r5-05', en: 'Grandma likes cherries.', serit: ['grandma', 'gulen', 'cherry'], h: 2 },
    { id: 'r5-06', en: 'I love watermelon.', serit: ['ben', 'kalp', 'watermelon'], h: 2 },
    { id: 'r5-07', en: 'The grapes are green.', serit: ['grapes', 'green'], h: 0 },
    { id: 'r5-08', en: 'Dad likes peaches.', serit: ['dad', 'gulen', 'peach'], h: 2 },
    { id: 'r5-09', en: 'My parrot likes grapes.', serit: ['parrot', 'gulen', 'grapes'], h: 2 }
  ]
};
// 6–50 (1 Aralık 2026, kullanıcı: "6. bölgeden itibaren devam et"). Kısa yazım: [metin, 'şerit parçaları boşlukla', h, çekirdek]; kimlik sıradan üretilir (r6-01 …).
// 5 Aralık 2026 takas: Big and Small 10'a, Nature 13'e, At the Playground 18'e; Drinks 24'e, My Home 26'ya, How Do I Feel? 28'e. Kalıp sırası buna göre: am/is + nitelik (10), I am (10), please (2. bölgeden), This is (26), I am + duygu (28). 6 Aralık 2026: 4–8 yeniden sıralandı (4 Pets, 5 Fruit, 6 Toys, 7 Numbers, 8 Face) ve 51–100 yeni sırada (bolge-sirala.ps1).
// Yeni simge: 'degil' = ✗ (don't / can't), 14. bölgeden başlar. Eski kalıp sırası: has (6), are (7), can (9), … please (10, 2. bölgeden), This is (13),
// don't like (14), renk + isim (15), can't (16), I am (18), a/an (19), am/is + nitelik (24), fiil + nesne (25), yer edatları (41), emir (39), meslek (50).
(function () {
  const C = (b, L) => { window.BISCO_CUMLE[b] = L.map(([en, s, h, c], i) => ({ id: 'r' + b + '-' + String(i + 1).padStart(2, '0'), en, serit: s.split(' '), h, c: c || 0 })); };
  // 6 Aralık 2026 sırası: 6 Toys (önce 8), 7 Numbers (önce 4; sayılı cümlelerin hepsi burada), 8 Face (önce 6). Has burada başlar (6).
  C(6, [['I have a ball.', 'ben ball', 1, 1], ['My kite is red.', 'kite red', 0, 1], ['I like my teddy bear.', 'ben gulen teddy-bear', 2], ['My brother has a robot.', 'brother robot', 1],
    ['My balloon is blue.', 'balloon blue', 0], ['The doll is pink.', 'doll pink', 0], ['My sister loves puzzles.', 'sister kalp puzzle', 2], ['My dog likes the football.', 'dog gulen football', 2]]);
  // Numbers: aile, evcil hayvan, meyve ve oyuncakla sayma (kullanıcı: "toys, fruit ve petsi sayılardan önce öğretirsek cümle kurmada bu 3 ünite kelimelerini kullanırız").
  C(7, [['I have one brother.', 'ben one brother', 1, 1], ['I have two sisters.', 'ben two sister', 1, 1], ['I have two grandmas.', 'ben two grandma', 1], ['I have three uncles.', 'ben three uncle', 1],
    ['I have four aunts.', 'ben four aunt', 1], ['I have two grandpas.', 'ben two grandpa', 1], ['I have five fish.', 'ben five fish', 1], ['I have six balloons.', 'ben six balloon', 1],
    ['I have seven cherries.', 'ben seven cherry', 1], ['I have eight blocks.', 'ben eight blocks', 1], ['I have nine strawberries.', 'ben nine strawberry', 1], ['I have ten toys.', 'ben ten toy', 1]]);
  C(8, [['I have two eyes.', 'ben two eye', 2, 1], ['I have one nose.', 'ben one nose', 2, 1], ['My hair is brown.', 'hair brown', 0], ['I have two ears.', 'ben two ear', 2],
    ['My cat has green eyes.', 'cat green eye', 2], ['Mom has black hair.', 'mom black hair', 2], ['I have white teeth.', 'ben white teeth', 2], ['My dog has a black nose.', 'dog black nose', 2]]);
  C(9, [['I can run.', 'ben run', 1, 1], ['I can jump.', 'ben jump', 1, 1], ['Fish can swim.', 'fish swim', 1], ['Birds can fly.', 'bird fly', 1], ['My cat can climb.', 'cat climb', 1],
    ['My dog can sit.', 'dog sit', 1], ['I can hop.', 'ben hop', 1], ['My dad can swim.', 'dad swim', 1], ['My turtle can walk.', 'turtle walk', 1]]);
  C(10, [['The dog is big.', 'dog big', 1, 1], ['The kitten is small.', 'kitten small', 1, 1], ['Dad is tall.', 'dad tall', 1], ['I am short.', 'ben short', 1], ['I jump in the day.', 'ben jump day', 2],
    ['The robot is strong.', 'robot strong', 1], ['My brother is strong.', 'brother strong', 1], ['I sleep at night.', 'ben sleep night', 2], ['The balloon is big.', 'balloon big', 1]]);   // 5 Aralık 2026: 24. bölgeden buraya taşındı
  C(11, [['Ducks can swim.', 'duck swim', 0, 1], ['The chick is yellow.', 'chick yellow', 0, 1], ['I have two rabbits.', 'ben two rabbit', 2], ['The sheep is white.', 'sheep white', 0],
    ['The goat can climb.', 'goat climb', 0], ['I love the lamb.', 'ben kalp lamb', 2], ['The donkey is brown.', 'donkey brown', 0], ['The goose can fly.', 'goose fly', 0],
    ['I have three chickens.', 'ben three chicken', 2]]);
  C(12, [['I have two hands.', 'ben two hand', 2, 1], ['I have ten fingers.', 'ben ten finger', 2, 1], ['I have ten toes.', 'ben ten toe', 2], ['I have two legs.', 'ben two leg', 2],
    ['I have two arms.', 'ben two arm', 2], ['I have two feet.', 'ben two foot', 2], ['I have two knees.', 'ben two knee', 2], ['Birds have two legs.', 'bird two leg', 2]]);
  C(13, [['The sky is blue.', 'sky blue', 0, 1], ['The grass is green.', 'grass green', 0, 1], ['I like flowers.', 'ben gulen flower', 2], ['The tree is tall.', 'tree tall', 0],
    ['The leaf is yellow.', 'leaf yellow', 0], ['The mountain is big.', 'mountain big', 0], ['I love the moon.', 'ben kalp moon', 2], ['The lake is blue.', 'lake blue', 0]]);   // 5 Aralık 2026: 26. bölgeden buraya taşındı
  C(14, [['I like the sun.', 'ben gulen sun', 2, 1], ["I don't like rain.", 'ben degil gulen rain', 3, 1], ['The snow is white.', 'snow white', 0], ['My umbrella is red.', 'umbrella red', 0],
    ['I love the rainbow.', 'ben kalp rainbow', 2], ['Ducks like rain.', 'duck gulen rain', 2], ["I don't like the wind.", 'ben degil gulen wind', 3], ['I like snow.', 'ben gulen snow', 2]]);
  C(15, [['Mom has a red dress.', 'mom red dress', 2, 1], ['My T-shirt is blue.', 't-shirt blue', 0, 1], ['Dad has a white shirt.', 'dad white shirt', 2], ['I like my green jacket.', 'ben gulen green jacket', 3],
    ['My sister has a pink skirt.', 'sister pink skirt', 2], ['I have blue jeans.', 'ben blue jeans', 2], ['Grandma has a purple sweater.', 'grandma purple sweater', 2], ['My shorts are yellow.', 'shorts yellow', 0]]);
  C(16, [['Monkeys can climb.', 'monkey climb', 0, 1], ['I like elephants.', 'ben gulen elephant', 2, 1], ['The zebra is black and white.', 'zebra black white', 0], ["Snakes can't walk.", 'snake degil walk', 0],
    ['The bear is brown.', 'bear brown', 0], ['Crocodiles can swim.', 'crocodile swim', 0], ['I love tigers.', 'ben kalp tiger', 2], ['Hippos can swim.', 'hippo swim', 0]]);
  C(17, [['I like eggs.', 'ben gulen egg', 2, 1], ['Cheese, please!', 'cheese please', 0, 1], ['I like bread and honey.', 'ben gulen bread honey', 3], ['Dad likes olives.', 'dad gulen olives', 2],
    ['Toast and butter, please!', 'toast butter please', 0], ["I don't like jam.", 'ben degil gulen jam', 3], ['Eggs and cereal, please!', 'egg cereal please', 1], ['I love breakfast.', 'ben kalp breakfast', 2]]);
  C(18, [['I can climb the monkey bars.', 'ben climb monkey-bars', 2, 1], ['I like the slide.', 'ben gulen slide', 2, 1], ['My sister likes the swing.', 'sister gulen swing', 2], ['The park is big.', 'park big', 0],
    ['My brother has a skateboard.', 'brother skateboard', 1], ['I love the seesaw.', 'ben kalp seesaw', 2], ['I can jump rope.', 'ben jump-rope', 1], ['The sandbox is small.', 'sandbox small', 0]]);   // 5 Aralık 2026: 28. bölgeden buraya taşındı
  C(19, [['I have a red circle.', 'ben red circle', 2, 1], ['I like stars.', 'ben gulen star', 2, 1], ['The cheese is a square.', 'cheese square', 1], ['My kite is a diamond.', 'kite diamond', 1],
    ['I have a blue triangle.', 'ben blue triangle', 2], ['The puzzle is a rectangle.', 'puzzle rectangle', 1], ['I have a pink heart.', 'ben pink heart', 2], ['The egg is an oval.', 'egg oval', 1]]);
  C(20, [['The bus is yellow.', 'bus yellow', 0, 1], ['Dad has a blue car.', 'dad blue car', 2, 1], ['I like fire trucks.', 'ben gulen fire-truck', 2], ['The taxi is yellow.', 'taxi yellow', 0],
    ['I like police cars.', 'ben gulen police-car', 2], ['My uncle has a red truck.', 'uncle red truck', 2], ['My brother has a motorbike.', 'brother motorbike', 1], ['The van is white.', 'van white', 0]]);
  // 5 Aralık 2026: People teması iptal, Fairy Tales 87'den buraya taşındı (kullanıcı: "şu anki 21.temayı iptal edip … peri masalı temasını taşıyalım"). Yalnızca 1–21 kelimeleri.
  C(21, [['The king has a crown.', 'king crown', 0, 1], ['The princess is tall.', 'princess tall', 0, 1], ['The dragon can fly.', 'dragon fly', 0], ['The queen sits on the throne.', 'queen sit throne', 2],
    ['I like castles.', 'ben gulen castle', 2], ['The prince is strong.', 'prince strong', 0], ['The giant is big.', 'giant big', 0], ['The castle has two towers.', 'castle two tower', 2]]);
  C(22, [['Bees are yellow and black.', 'bee yellow black', 0, 1], ['I like butterflies.', 'ben gulen butterfly', 2, 1], ['Frogs can jump.', 'frog jump', 0], ['The ladybug is red and black.', 'ladybug red black', 0],
    ["I don't like spiders.", 'ben degil gulen spider', 3], ["Snails can't run.", 'snail degil run', 0], ['The caterpillar is green.', 'caterpillar green', 0], ['Ants can climb.', 'ant climb', 0]]);
  C(23, [['I have red shoes.', 'ben red shoes', 2, 1], ['My hat is blue.', 'hat blue', 0, 1], ['Grandpa has glasses.', 'grandpa glasses', 1], ['I like my yellow boots.', 'ben gulen yellow boots', 3],
    ['Mom has a pink bag.', 'mom pink bag', 2], ['My socks are white.', 'socks white', 0], ['I have a red cap.', 'ben red cap', 2], ['Grandma has a green scarf.', 'grandma green scarf', 2]]);
  C(24, [['Water, please!', 'water please', 0, 1], ['I like milk.', 'ben gulen milk', 2, 1], ['Juice, please!', 'juice please', 0], ['Dad likes coffee.', 'dad gulen coffee', 2],
    ['Grandma likes tea.', 'grandma gulen tea', 2], ['My cup is blue.', 'cup blue', 0], ['I have a glass of water.', 'ben glass water', 1], ['Lemonade, please!', 'lemonade please', 0],
    ['I have a red straw.', 'ben red straw', 2]]);   // 5 Aralık 2026: 10. bölgeden buraya taşındı
  C(25, [['I eat apples.', 'ben eat apple', 1, 1], ['I drink milk.', 'ben drink milk', 1, 1], ['Mom can cook.', 'mom cook-25', 1], ['Dad can bake bread.', 'dad bake bread', 1],
    ['I peel a banana.', 'ben peel banana', 1], ['I share my toys.', 'ben share toy', 1], ['Grandma can pour tea.', 'grandma pour tea', 1], ['Cats drink milk.', 'cat drink milk', 1]]);
  C(26, [['This is my house.', 'ben house', 1, 1], ['The door is red.', 'door red', 0, 1], ['My house has four windows.', 'house four window', 2], ['I love my garden.', 'ben kalp garden', 2],
    ['There is a car in the garage.', 'car garage', 1], ['The kitchen is big.', 'kitchen big', 0], ['My bedroom is blue.', 'bedroom blue', 0], ['The bathroom is white.', 'bathroom white', 0]]);   // 8 Aralık 2026: My House (odalar); key, roof, wall, stairs cümleleri 52'ye   // 5 Aralık 2026: 13. bölgeden buraya taşındı
  C(27, [['I like bubbles.', 'ben gulen bubbles', 2, 1], ['My towel is blue.', 'towel blue', 0, 1], ['My toothbrush is red.', 'toothbrush red', 0], ['I like my bath.', 'ben gulen bath', 2],
    ['The soap is pink.', 'soap pink', 0], ["I don't like the shower.", 'ben degil gulen shower', 3], ['The sink is white.', 'sink white', 0], ['I have a green comb.', 'ben green comb', 2]]);
  C(28, [['I am happy.', 'ben happy', 1, 1], ['I am hungry.', 'ben hungry', 1, 1], ['I am thirsty. Water, please!', 'ben thirsty water please', 1], ['My brother is sad.', 'brother sad', 1],
    ['The baby is tired.', 'baby tired', 1], ['Dad is angry.', 'dad angry', 1], ['My cat is scared.', 'cat scared', 1], ['Grandma is surprised.', 'grandma surprised', 1]]);   // 5 Aralık 2026: 18. bölgeden buraya taşındı
  C(29, [['I like carrots.', 'ben gulen carrot', 2, 1], ['The tomato is red.', 'tomato red', 0, 1], ['I eat peas.', 'ben eat peas', 2], ['Rabbits eat carrots.', 'rabbit eat carrot', 2],
    ['The cucumber is green.', 'cucumber green', 0], ["I don't like onions.", 'ben degil gulen onion', 3], ['Mom can cook potatoes.', 'mom cook-25 potato', 2], ['The corn is yellow.', 'corn yellow', 0]]);
  C(30, [['Planes can fly.', 'plane fly', 0, 1], ['I like trains.', 'ben gulen train', 2, 1], ["Boats can't fly.", 'boat degil fly', 0], ['The helicopter is red.', 'helicopter red', 0],
    ['The ship is big.', 'ship big', 0], ['I love rockets.', 'ben kalp rocket', 2], ['My brother has a race car.', 'brother race-car', 1], ['The digger is yellow.', 'digger yellow', 0]]);
  C(31, [['My bed is blue.', 'bed blue', 0, 1], ['I like my pillow.', 'ben gulen pillow', 2, 1], ['My pajamas are green.', 'pajamas green', 0], ['I have blue slippers.', 'ben blue slippers', 2],
    ['My blanket is yellow.', 'blanket yellow', 0], ['My shelf is white.', 'shelf white', 0], ['The mirror is big.', 'mirror big', 0], ['My alarm clock is red.', 'alarm-clock red', 0]]);
  C(32, [['I have a book.', 'ben book', 1, 1], ['My pencil is yellow.', 'pencil yellow', 0, 1], ['I like my teacher.', 'ben gulen teacher', 2], ['I have three crayons.', 'ben three crayon', 2],
    ['The classroom is big.', 'classroom big', 0], ['My ruler is blue.', 'ruler blue', 0], ['I love school.', 'ben kalp school', 2], ['I have a red pen.', 'ben red pen', 2]]);
  C(33, [['The tea is hot.', 'tea hot', 1, 1], ['The ice is cold.', 'ice cold', 1, 1], ['The snail is slow.', 'snail slow', 1], ['The car is fast.', 'car fast', 1], ['My dog is wet.', 'dog wet', 1],
    ['My hands are dirty.', 'hand dirty', 1], ['The door is open.', 'door open', 1], ['The window is closed.', 'window closed', 1], ['My towel is dry.', 'towel dry', 1]]);
  C(34, [['The sea is blue.', 'sea blue', 0, 1], ['Dolphins can swim.', 'dolphin swim', 0, 1], ['I like the beach.', 'ben gulen beach', 2], ['The sand is hot.', 'sand hot', 0],
    ['The whale is big.', 'whale big', 0], ['I have a shell.', 'ben shell', 1], ['The crab is red.', 'crab red', 0], ['The octopus has eight arms.', 'octopus eight arm', 0]]);
  C(35, [['The sofa is big.', 'sofa big', 0, 1], ['The table is brown.', 'table brown', 0, 1], ['Dad has a phone.', 'dad phone', 1], ['I like the TV.', 'ben gulen tv', 2],
    ['The rug is red.', 'rug red', 0], ['The picture is small.', 'picture small', 0], ['My cat likes the sofa.', 'cat gulen sofa', 2], ['The lamp is yellow.', 'lamp yellow', 0]]);
  C(36, [['I like cake.', 'ben gulen cake', 2, 1], ['Ice cream is cold.', 'ice-cream cold', 0, 1], ['Pizza, please!', 'pizza please', 0], ['I eat a sandwich.', 'ben eat sandwich', 2],
    ['Grandma can bake cookies.', 'grandma bake cookie', 2], ['The pancake is hot.', 'pancake hot', 0], ['I share my chocolate.', 'ben share chocolate', 2], ['Dad likes burgers.', 'dad gulen burger', 2]]);
  C(37, [['I kick the ball.', 'ben kick ball', 1, 1], ['I can catch the ball.', 'ben catch ball', 1, 1], ['Dad can throw the ball.', 'dad throw ball', 1], ['I push the door.', 'ben push door', 1],
    ['I carry my bag.', 'ben carry bag', 1], ['I give Mom a flower.', 'ben give mom flower', 1], ['I hold my teddy bear.', 'ben hold teddy-bear', 1], ['I pick up my toys.', 'ben pick-up toy', 1]]);
  C(38, [['Cows give milk.', 'cow give milk', 0, 1], ['The horse can run fast.', 'horse run fast', 0, 1], ['The farmer has a tractor.', 'farmer tractor', 1], ['The barn is red.', 'barn red', 0],
    ['The mouse is small.', 'mouse small', 0], ['Squirrels can climb.', 'squirrel climb', 0], ['The tractor is green.', 'tractor green', 0], ['I like the farm.', 'ben gulen farm', 2]]);
  C(39, [['I can sing.', 'ben sing', 1, 1], ['I can dance.', 'ben dance', 1, 1], ['I smile. I am happy.', 'ben smile happy', 1], ['My sister can dance.', 'sister dance', 1],
    ['Clap your hands!', 'clap hand', 0], ['Wave goodbye!', 'wave goodbye', 0], ['Look at the bird!', 'look bird', 0], ['Listen to Mom!', 'listen mom', 0]]);
  C(40, [['I have a spoon.', 'ben spoon', 1, 1], ['The plate is white.', 'plate white', 0, 1], ['The fridge is big.', 'fridge big', 0], ['I have a fork and a spoon.', 'ben fork spoon', 1],
    ['The teapot is hot.', 'teapot hot', 0], ['My bowl is blue.', 'bowl blue', 0], ['The pot is hot.', 'pot hot', 0], ['I have a bottle of water.', 'ben bottle water', 1]]);
  C(41, [['The cat is under the table.', 'cat under table', 1, 1], ['The apple is in the bowl.', 'apple in bowl', 1, 1], ['The book is on the table.', 'book on table', 1],
    ['The dog is behind the door.', 'dog behind door', 1], ['The lamp is next to the bed.', 'lamp next-to bed', 1], ['The car is in front of the house.', 'car in-front-of house', 1],
    ['The bird is up in the tree.', 'bird up tree', 1], ['The ball is between the chairs.', 'ball between chair', 1]]);
  C(42, [['I have a present.', 'ben present', 1, 1], ['I like music.', 'ben gulen music', 2, 1], ['My brother has a guitar.', 'brother guitar', 1], ['I love parties.', 'ben kalp party', 2],
    ['The clown is happy.', 'clown happy', 0], ['I have five candles.', 'ben five candle', 2], ['I sing a song.', 'ben sing song', 2], ['The drum is red.', 'drum red', 0]]);
  C(43, [['Pandas are black and white.', 'panda black white', 0, 1], ['Penguins can swim.', 'penguin swim', 0, 1], ['Kangaroos can jump.', 'kangaroo jump', 0], ['The polar bear is white.', 'polar-bear white', 0],
    ['Owls can fly.', 'owl fly', 0], ['The fox has a big tail.', 'fox big tail', 2], ['I like the zoo.', 'ben gulen zoo', 2], ['The camel is tall.', 'camel tall', 0]]);
  C(44, [['I can draw a cat.', 'ben draw cat', 1, 1], ['I read a book.', 'ben read book', 1, 1], ['I play football.', 'ben play football', 1], ['I can count to ten.', 'ben count ten', 1],
    ['I build a house.', 'ben build house', 1], ['The cat can hide.', 'cat hide', 1], ['I paint a flower.', 'ben paint flower', 1], ['I can write with a pencil.', 'ben write pencil', 1]]);
  C(45, [['I like rice.', 'ben gulen rice', 2, 1], ['Soup, please!', 'soup please', 0, 1], ['I eat pasta for lunch.', 'ben eat pasta lunch', 2], ['Mom can cook dinner.', 'mom cook-25 dinner', 2],
    ['The soup is hot.', 'soup hot', 0], ['I like salad.', 'ben gulen salad', 2], ['Dad likes meatballs.', 'dad gulen meatballs', 2], ['Yogurt, please!', 'yogurt please', 0]]);
  C(46, [['I like summer.', 'ben gulen summer', 2, 1], ['Winter is cold.', 'winter cold', 0, 1], ['I can make a snowman.', 'ben make snowman', 2], ['Summer is hot.', 'summer hot', 0],
    ['I have red sunglasses.', 'ben red sunglasses', 2], ['I make a sandcastle.', 'ben make sandcastle', 2], ['I throw a snowball.', 'ben throw snowball', 2], ['I have a yellow raincoat.', 'ben yellow raincoat', 2]]);
  C(47, [['Lemons are yellow.', 'lemon yellow', 0, 1], ['I like mangoes.', 'ben gulen mango', 2, 1], ['I eat a kiwi.', 'ben eat kiwi', 2], ['The melon is big.', 'melon big', 0],
    ['Monkeys like coconuts.', 'monkey gulen coconut', 2], ['The plum is purple.', 'plum purple', 0], ['I share my pineapple.', 'ben share pineapple', 2], ['The apricot is orange.', 'apricot orange-7', 0]]);
  C(48, [['The hospital is big.', 'hospital big', 0, 1], ['The traffic light is red.', 'traffic-light red', 0, 1], ['I like the bakery.', 'ben gulen bakery', 2], ['The bus is at the bus stop.', 'bus bus-stop', 1],
    ['The street is wet.', 'street wet', 0], ['Mom is at the supermarket.', 'mom supermarket', 1], ['I like the restaurant.', 'ben gulen restaurant', 2], ['The store is open.', 'store open', 0]]);
  C(49, [['I wake up.', 'ben wake-up', 1, 1], ['I brush my teeth.', 'ben brush teeth', 1, 1], ['I get dressed.', 'ben get-dressed', 1], ['I wash my hands.', 'ben wash hand', 1],
    ['I go to school.', 'ben go-to-school', 1], ['I take a bath.', 'ben take-a-bath', 1], ['I go to bed at night.', 'ben go-to-bed night', 1], ['I get up.', 'ben get-up', 1]]);
  C(50, [['My mom is a doctor.', 'mom doctor', 1, 1], ['The firefighter has a fire truck.', 'firefighter fire-truck', 0, 1], ['The pilot can fly a plane.', 'pilot fly plane', 0],
    ['My dad is a driver.', 'dad driver', 1], ['The shopkeeper is at the store.', 'shopkeeper store', 0], ['The nurse is at the hospital.', 'nurse hospital', 0],
    ['The police officer has a police car.', 'police-officer police-car', 0], ['My uncle is a vet.', 'uncle vet', 1], ['The chef can cook pasta.', 'chef cook-25 pasta', 0]]);   // 5 Aralık 2026: cook (meslek) yerine chef

  // 51–100 (3 Aralık 2026, kullanıcı: "Tamamlamak için yapılacakları yapalım ama 10 cümle çok değil mi her tema için?"). Tema başına 6 cümle: 2 çekirdek + 4.
  // Derste 3 cümle çıkar; son gösterilenler bir sonraki oyunda önce gelmez (ders\index.html cumleSec), böylece 6'lık havuz iki oyunda tekrarsız döner.
  // Yeni kalıplar (6 Aralık 2026 sırasıyla): yaş "is + sayı" (51), There is / There are (52), zaman "in the morning" (58), What is this? It is … (59),
  // "I have a + rahatsızlık" (60), Let's … (66), play the + çalgı (67), I can see / hear (68), emir + please (72), play + spor (74), Where is …? It is … (80),
  // We … (87), on the left / right (88), A … is a baby … (95), by + taşıt (96), lives in (97), says / ses fiili (99). Önceki numaralar .20261206-sira.eski yedeğinde.
  // Ses: 6 Aralık 2026'da üretildi (Frankie, ElevenLabs; 306 dosya: 51–100 ve 4–8'in yeni cümleleri).
  C(51, [['My brother is twelve.', 'brother twelve', 1, 1], ['I have eleven crayons.', 'ben eleven crayon', 1, 1], ['My sister is fifteen.', 'sister fifteen', 1],
    ['I can count to twenty.', 'ben count twenty', 2], ['I have sixteen books.', 'ben sixteen book', 1], ['The cake has thirteen candles.', 'cake thirteen candle', 1]]);
  C(52, [['The roof is brown.', 'roof brown', 0, 1], ['I have a key.', 'ben key', 1, 1], ['The wall is white.', 'wall white', 0],
    ['My cat can climb the stairs.', 'cat climb stairs', 2], ['My bedroom is upstairs.', 'bedroom upstairs', 1], ['Grandma is on the balcony.', 'grandma balcony', 0]]);   // 8 Aralık 2026: Parts of the House   // 6 Aralık 2026: 53. bölgeden buraya taşındı
  C(53, [['I have two shoulders.', 'ben two shoulder', 2, 1], ['My cheeks are pink.', 'cheek pink', 0, 1], ['I have two elbows.', 'ben two elbow', 2],
    ['Grandpa has big eyebrows.', 'grandpa big eyebrow', 2], ['My lips are red.', 'lips red', 0], ['I have two ankles.', 'ben two ankle', 2]]);   // 6 Aralık 2026: 59. bölgeden buraya taşındı
  C(54, [['My bike is new.', 'bike new', 1, 1], ['Grandpa has an old car.', 'grandpa old car', 1, 1], ['The drum is loud.', 'drum loud', 1],
    ['The mouse is quiet.', 'mouse quiet', 1], ['My pillow is soft.', 'pillow soft', 1], ['The moon is far.', 'moon far', 1]]);   // 6 Aralık 2026: 52. bölgeden buraya taşındı
  C(55, [['There is a knife on the table.', 'knife table', 0, 1], ['Mom has a red apron.', 'mom red apron', 2, 1], ['The pan is hot.', 'pan hot', 0],
    ['There is honey in the jar.', 'honey jar', 1], ['I have a napkin.', 'ben napkin', 1], ['The tablecloth is white.', 'tablecloth white', 0]]);   // 6 Aralık 2026: 54. bölgeden buraya taşındı
  C(56, [['I like popcorn.', 'ben gulen popcorn', 2, 1], ['A cupcake, please!', 'cupcake please', 0, 1], ['Grandma can bake a pie.', 'grandma bake pie', 2],
    ["I don't like raisins.", 'ben degil gulen raisins', 3], ['The lollipop is red.', 'lollipop red', 0], ['I share my donut.', 'ben share donut', 2]]);   // 6 Aralık 2026: 62. bölgeden buraya taşındı
  C(57, [['I cut paper with scissors.', 'ben cut paper scissors', 3, 1], ['I have a red backpack.', 'ben red backpack', 2, 1], ['I write in my notebook.', 'ben write notebook', 2],
    ['The teacher has a whiteboard.', 'teacher whiteboard', 1], ['My lunchbox is blue.', 'lunchbox blue', 0], ['I have a pencil case.', 'ben pencil-case', 1]]);   // 6 Aralık 2026: 64. bölgeden buraya taşındı
  C(58, [['I wake up in the morning.', 'ben wake-up morning', 2, 1], ['I take a nap in the afternoon.', 'ben nap afternoon', 2, 1], ['I like the sunrise.', 'ben gulen sunrise', 2],
    ['Grandma sings a lullaby.', 'grandma sing lullaby', 2], ['I have a flashlight.', 'ben flashlight', 1], ['It is bedtime.', 'bedtime', 0]]);
  C(59, [['What is this? It is a broom.', 'broom', 0, 1], ['What is this? It is a vase.', 'vase', 0, 1], ['The box is big.', 'box big', 0],
    ['There are apples in the basket.', 'apple basket', 1], ['Dad has a ladder.', 'dad ladder', 1], ['The bucket is full.', 'bucket full', 0]]);   // 6 Aralık 2026: 55. bölgeden buraya taşındı
  C(60, [['I have a headache.', 'ben headache', 1, 1], ['I have a toothache.', 'ben toothache', 1, 1], ['I have a cough.', 'ben cough', 1],
    ['Mom has a thermometer.', 'mom thermometer', 1], ['The doctor has medicine.', 'doctor medicine', 1], ['I have a bandage on my knee.', 'ben bandage knee', 1]]);
  C(61, [['I paint with a paintbrush.', 'ben paint paintbrush', 2, 1], ['I draw with chalk.', 'ben draw chalk', 2, 1], ['I like stickers.', 'ben gulen sticker', 2],
    ['Uncle has an easel.', 'uncle easel', 1], ['I make a cat with clay.', 'ben make cat clay', 3], ['I have a coloring book.', 'ben coloring-book', 1]]);   // 6 Aralık 2026: 65. bölgeden buraya taşındı
  C(62, [['I can roll.', 'ben roll', 1, 1], ['I can spin.', 'ben spin', 1, 1], ['I can skate.', 'ben skate', 1],
    ['Babies can crawl.', 'baby crawl', 1], ['I stretch in the morning.', 'ben stretch morning', 1], ['My brother can ski.', 'brother ski', 1]]);   // 6 Aralık 2026: 69. bölgeden buraya taşındı
  C(63, [['I like broccoli.', 'ben gulen broccoli', 2, 1], ['The pumpkin is big.', 'pumpkin big', 0, 1], ["I don't like garlic.", 'ben degil gulen garlic', 3],
    ['The lettuce is green.', 'lettuce green', 0], ['Rabbits eat cabbage.', 'rabbit eat cabbage', 2], ['Mom can cook mushrooms.', 'mom cook-25 mushroom', 2]]);
  C(64, [['I have new sneakers.', 'ben new sneakers', 2, 1], ['Dad has a blue tie.', 'dad blue tie', 2, 1], ['My hoodie is green.', 'hoodie green', 0],
    ['Mom has a necklace.', 'mom necklace', 1], ['My jacket has a zipper.', 'jacket zipper', 1], ['I have red sandals.', 'ben red sandals', 2]]);   // 6 Aralık 2026: 61. bölgeden buraya taşındı
  C(65, [['I have a watering can.', 'ben watering-can', 1, 1], ['There is a nest in the tree.', 'nest tree', 0, 1], ['Grandpa has a shovel.', 'grandpa shovel', 1],
    ['There is a birdhouse in the garden.', 'birdhouse garden', 0], ['The flowerpot is red.', 'flowerpot red', 0], ['Grandma sits on the bench.', 'grandma sit bench', 2]]);   // 6 Aralık 2026: 72. bölgeden buraya taşındı
  C(66, [["Let's tidy up!", 'tidy-up', 0, 1], ["Let's set the table!", 'set-the-table', 0, 1], ['I make the bed.', 'ben make-the-bed', 1],
    ['I feed the dog.', 'ben feed-the-dog', 1], ['I help Mom.', 'ben help mom', 1], ['Dad can wash the dishes.', 'dad wash-the-dishes', 1]]);   // 6 Aralık 2026: 56. bölgeden buraya taşındı
  C(67, [['I play the violin.', 'ben violin', 1, 1], ['My brother plays the flute.', 'brother flute', 1, 1], ['I play the xylophone.', 'ben xylophone', 1],
    ['Grandpa plays the harmonica.', 'grandpa harmonica', 1], ['I sing with a microphone.', 'ben sing microphone', 2], ['The cymbals are loud.', 'cymbals loud', 0]]);   // 6 Aralık 2026: 66. bölgeden buraya taşındı
  C(68, [['I can see a bird.', 'ben see bird', 1, 1], ['I can hear music.', 'ben hear music', 1, 1], ['I can smell the flowers.', 'ben smell flower', 1],
    ['I hug my mom.', 'ben hug mom', 1], ['I can touch my nose.', 'ben touch nose', 1], ['High five!', 'high-five', 0]]);   // 6 Aralık 2026: 70. bölgeden buraya taşındı
  C(69, [['Dad has a computer.', 'dad computer', 1, 1], ['I like my headphones.', 'ben gulen headphones', 2, 1], ['Grandpa has a radio.', 'grandpa radio', 1],
    ['My sister has a camera.', 'sister camera', 1], ['The fan is white.', 'fan white', 0], ['Mom has a tablet.', 'mom tablet', 1]]);   // 6 Aralık 2026: 57. bölgeden buraya taşındı
  C(70, [['I have a toy car.', 'ben toy-car', 1, 1], ['My sister has a dollhouse.', 'sister dollhouse', 1, 1], ['I like my yo-yo.', 'ben gulen yo-yo', 2],
    ['I have ten marbles.', 'ben ten marbles', 2], ['The puppet can dance.', 'puppet dance', 0], ["Let's play a board game!", 'play board-game', 1]]);   // 6 Aralık 2026: 67. bölgeden buraya taşındı
  C(71, [['There is a waterfall on the mountain.', 'waterfall mountain', 0, 1], ['The desert is hot.', 'desert hot', 0, 1], ['There is a bear in the cave.', 'bear cave', 1],
    ['The volcano is big.', 'volcano big', 0], ['I have a seed.', 'ben seed', 1], ['The rock is hard.', 'rock hard', 0]]);   // 6 Aralık 2026: 73. bölgeden buraya taşındı
  C(72, [['Stop, please!', 'stop please', 0, 1], ['Wait, please!', 'wait please', 0, 1], ['Turn off the TV, please!', 'turn-off tv please', 0],
    ['Turn on the lamp, please!', 'turn-on lamp please', 0], ['I find my ball.', 'ben find ball', 1], ['Mom can buy apples.', 'mom buy apple', 1]]);   // 6 Aralık 2026: 71. bölgeden buraya taşındı
  C(73, [['Mom is at the pharmacy.', 'mom pharmacy', 1, 1], ['The museum is big.', 'museum big', 0, 1], ['I like the toy store.', 'ben gulen toy-store', 2],
    ['The fire station is red.', 'fire-station red', 0], ['There is a fountain in the park.', 'fountain park', 0], ['Dad is at the post office.', 'dad post-office', 1]]);   // 6 Aralık 2026: 74. bölgeden buraya taşındı
  C(74, [['I play tennis.', 'ben play tennis', 2, 1], ['My brother plays basketball.', 'brother play basketball', 2, 1], ['I swim in the swimming pool.', 'ben swim swimming-pool', 2],
    ['I have a medal.', 'ben medal', 1], ['I have a red helmet.', 'ben red helmet', 2], ['Dad plays volleyball.', 'dad play volleyball', 2]]);   // 6 Aralık 2026: 68. bölgeden buraya taşındı
  C(75, [['The sunflower is tall.', 'sunflower tall', 0, 1], ['I like roses.', 'ben gulen rose', 2, 1], ['The tulip is red.', 'tulip red', 0],
    ['The daisy is white.', 'daisy white', 0], ['Squirrels like acorns.', 'squirrel gulen acorn', 2], ['The bird is on the branch.', 'bird branch', 1]]);   // 6 Aralık 2026: 89. bölgeden buraya taşındı
  C(76, [['The kite is high.', 'kite high', 1, 1], ['The cat is asleep.', 'cat asleep', 1, 1], ['The baby is awake.', 'baby awake', 1],
    ['The book is thick.', 'book thick', 1], ['The duck is last.', 'duck last', 1], ['The fence is low.', 'fence low', 1]]);
  C(77, [['The painter can paint.', 'painter paint', 0, 1], ['The singer can sing.', 'singer sing', 0, 1], ['The builder can build a house.', 'builder build house', 0],
    ['The photographer has a camera.', 'photographer camera', 0], ['The gardener has a rake.', 'gardener rake', 0], ['My aunt is a scientist.', 'aunt scientist', 1]]);   // 6 Aralık 2026: 75. bölgeden buraya taşındı
  C(78, [['The peacock has big feathers.', 'peacock big feather', 0, 1], ['The flamingo is pink.', 'flamingo pink', 0, 1], ['The eagle can fly high.', 'eagle fly high', 0],
    ['The swan is white.', 'swan white', 0], ["Ostriches can't fly.", 'ostrich degil fly', 0], ['The seagull is at the beach.', 'seagull beach', 0]]);   // 6 Aralık 2026: 91. bölgeden buraya taşındı
  C(79, [['I am excited.', 'ben excited', 1, 1], ['I am proud.', 'ben proud', 1, 1], ['My sister is shy.', 'sister shy', 1],
    ['I am brave.', 'ben brave', 1], ['Grandpa is grumpy.', 'grandpa grumpy', 1], ['My cat is curious.', 'cat curious', 1]]);   // 6 Aralık 2026: 77. bölgeden buraya taşındı
  C(80, [['Where is the key? It is under the doormat.', 'key under doormat', 2, 1], ['Where is the cat? It is in the attic.', 'cat in attic', 2, 1], ['The gate is open.', 'gate open', 0],
    ['The mailbox is red.', 'mailbox red', 0], ['My toys are in the playroom.', 'toy playroom', 1], ['The chimney is tall.', 'chimney tall', 0]]);   // 6 Aralık 2026: 81. bölgeden buraya taşındı
  C(81, [['I like blueberries.', 'ben gulen blueberry', 2, 1], ['Squirrels eat hazelnuts.', 'squirrel eat hazelnut', 2, 1], ['The raspberry is red.', 'raspberry red', 0],
    ['The avocado is green.', 'avocado green', 0], ["I don't like walnuts.", 'ben degil gulen walnut', 3], ['I share my almonds.', 'ben share almond', 2]]);   // 6 Aralık 2026: 84. bölgeden buraya taşındı
  C(82, [['The lemon is sour.', 'lemon sour', 1, 1], ['The cake is sweet.', 'cake sweet', 1, 1], ['The fries are salty.', 'fries salty', 1],
    ['The pepper is spicy.', 'pepper spicy', 1], ['The watermelon is juicy.', 'watermelon juicy', 1], ['The carrot is crunchy.', 'carrot crunchy', 1]]);   // 6 Aralık 2026: 78. bölgeden buraya taşındı
  C(83, [['The cheetah can run fast.', 'cheetah run fast', 0, 1], ['The koala is in the tree.', 'koala tree', 0, 1], ['The gorilla is strong.', 'gorilla strong', 0],
    ['Bats sleep in the day.', 'bat sleep day', 0], ['The sloth is slow.', 'sloth slow', 0], ['The beaver can swim.', 'beaver swim', 0]]);   // 6 Aralık 2026: 92. bölgeden buraya taşındı
  C(84, [['The kitten is fluffy.', 'kitten fluffy', 1, 1], ['The pineapple is prickly.', 'pineapple prickly', 1, 1], ['The honey is sticky.', 'honey sticky', 1],
    ['The ice is slippery.', 'ice slippery', 1], ['The knife is sharp.', 'knife sharp', 1], ['My shoes are shiny.', 'shoes shiny', 1]]);   // 6 Aralık 2026: 79. bölgeden buraya taşındı
  C(85, [['I have a rubber duck.', 'ben rubber-duck', 1, 1], ['I wash my hair with shampoo.', 'ben wash hair shampoo', 3, 1], ['I have a pink hairbrush.', 'ben pink hairbrush', 2],
    ['The baby has a diaper.', 'baby diaper', 1], ['The bath mat is blue.', 'bath-mat blue', 0], ['There is toilet paper in the bathroom.', 'toilet-paper bathroom', 0]]);   // 6 Aralık 2026: 82. bölgeden buraya taşındı
  C(86, [['I drop the cup.', 'ben drop cup', 1, 1], ['Dad can fix the chair.', 'dad fix chair', 1, 1], ['I spill my milk.', 'ben spill milk', 1],
    ['I knock on the door.', 'ben knock door', 1], ['I blow the candles.', 'ben blow candle', 1], ['Mom can wipe the table.', 'mom wipe table', 1]]);   // 6 Aralık 2026: 83. bölgeden buraya taşındı
  C(87, [['We have a tent.', 'family tent', 1, 1], ['We like picnics.', 'family gulen picnic', 2, 1], ['I have a sleeping bag.', 'ben sleeping-bag', 1],
    ['The campfire is hot.', 'campfire hot', 0], ['Dad has a fishing rod.', 'dad fishing-rod', 1], ['I can see a deer with binoculars.', 'ben see deer binoculars', 3]]);   // 6 Aralık 2026: 85. bölgeden buraya taşındı
  C(88, [['The cat is on the left.', 'cat left', 1, 1], ['The dog is on the right.', 'dog right', 1, 1], ['The ball is in the middle.', 'ball middle', 1],
    ['The bird is at the top.', 'bird top', 1], ['The fish is at the bottom.', 'fish bottom', 1], ['The plane flies over the house.', 'plane over house', 1]]);   // 6 Aralık 2026: 80. bölgeden buraya taşındı
  C(89, [['The starfish is orange.', 'starfish orange-7', 0, 1], ['Seals can swim.', 'seal swim', 0, 1], ['The lighthouse is tall.', 'lighthouse tall', 0],
    ['I have a swim ring.', 'ben swim-ring', 1], ['I play with my beach ball.', 'ben play beach-ball', 2], ['The seahorse is small.', 'seahorse small', 0]]);   // 6 Aralık 2026: 93. bölgeden buraya taşındı
  C(90, [['I have a blue vest.', 'ben blue vest', 2, 1], ['My brother has a watch.', 'brother watch', 1, 1], ['The baby has red mittens.', 'baby red mittens', 2],
    ['My uniform is blue.', 'uniform blue', 0], ['Dad has a green tracksuit.', 'dad green tracksuit', 2], ['I like my flip-flops.', 'ben gulen flip-flops', 2]]);   // 5 Aralık 2026: yeni What I Wear teması (kullanıcı: "boşalan 90. tema yerine de yeni bir clothes teması oluştur")
  C(91, [["Let's play hide-and-seek!", 'play hide-and-seek', 1, 1], ["Let's play tag!", 'play tag', 1, 1], ['I like hopscotch.', 'ben gulen hopscotch', 2],
    ['We play musical chairs.', 'family play musical-chairs', 2], ['I play peekaboo with the baby.', 'ben play peekaboo baby', 2], ['My brother likes tug of war.', 'brother gulen tug-of-war', 2]]);   // 5 Aralık 2026: friend listeden çıktı   // 6 Aralık 2026: 86. bölgeden buraya taşındı
  C(92, [['I have a sled.', 'ben sled', 1, 1], ['The snowman can melt.', 'snowman melt', 1, 1], ['The igloo is cold.', 'igloo cold', 0],
    ['I have pink earmuffs.', 'ben pink earmuffs', 2], ['I shiver in the snow.', 'ben shiver snow', 1], ['The fireplace is hot.', 'fireplace hot', 0]]);   // 6 Aralık 2026: 88. bölgeden buraya taşındı
  C(93, [['The hero is brave.', 'hero brave', 0, 1], ['The fairy has a wand.', 'fairy wand', 1, 1], ['The knight has a shield.', 'knight shield', 1],
    ['The mermaid can swim.', 'mermaid swim', 0], ['The magic carpet can fly.', 'magic-carpet fly', 0], ['I can see the treasure.', 'ben see treasure', 2]]);   // 5 Aralık 2026: Hero Tales 90'dan buraya; Fairy Tales bölge 21'e   // 6 Aralık 2026: 87. bölgeden buraya taşındı
  C(94, [['The bulldozer is yellow.', 'bulldozer yellow', 0, 1], ['I like the ice cream truck.', 'ben gulen ice-cream-truck', 2, 1], ['The tow truck is big.', 'tow-truck big', 0],
    ['The baby is in the stroller.', 'baby stroller', 1], ['The subway is fast.', 'subway fast', 0], ['The horse pulls the carriage.', 'horse pull carriage', 2]]);   // 6 Aralık 2026: 97. bölgeden buraya taşındı
  C(95, [['A calf is a baby cow.', 'calf cow', 0, 1], ['A foal is a baby horse.', 'foal horse', 0, 1], ['A duckling is a baby duck.', 'duckling duck', 0],
    ['A tadpole is a baby frog.', 'tadpole frog', 0], ['A joey is a baby kangaroo.', 'joey kangaroo', 0], ['A fawn is a baby deer.', 'fawn deer', 0]]);   // 6 Aralık 2026: 94. bölgeden buraya taşındı
  C(96, [['I go to school by school bus.', 'ben school school-bus', 2, 1], ['We go to the airport by taxi.', 'family airport taxi', 1, 1], ['I have a big suitcase.', 'ben big suitcase', 2],
    ['The sailboat is white.', 'sailboat white', 0], ['Dad has a map.', 'dad map', 1], ['The cable car is red.', 'cable-car red', 0]]);   // 6 Aralık 2026: 98. bölgeden buraya taşındı
  C(97, [['The bee lives in a beehive.', 'bee beehive', 1, 1], ['The dog lives in a doghouse.', 'dog doghouse', 1, 1], ['The fish lives in an aquarium.', 'fish aquarium', 1],
    ['The spider is on the spider web.', 'spider spider-web', 1], ['The ant lives in an anthill.', 'ant anthill', 1], ['The frog lives in the pond.', 'frog pond', 1]]);   // 6 Aralık 2026: 95. bölgeden buraya taşındı
  C(98, [['My aunt is a baker.', 'aunt baker', 1, 1], ['The lifeguard can swim.', 'lifeguard swim', 0, 1], ['The plumber can fix the sink.', 'plumber fix sink', 0],
    ['The carpenter can make a chair.', 'carpenter make chair', 0], ['The zookeeper is at the zoo.', 'zookeeper zoo', 0], ['The fisherman has a boat.', 'fisherman boat', 0]]);   // 6 Aralık 2026: 100. bölgeden buraya taşındı
  C(99, [['The cow says moo.', 'cow moo', 1, 1], ['Dogs bark.', 'dog bark', 1, 1], ['The duck says quack.', 'duck quack', 1],
    ['The sheep says baa.', 'sheep baa', 1], ['The lion can roar.', 'lion roar', 1], ['Bees buzz.', 'bee buzz', 1]]);   // 6 Aralık 2026: 96. bölgeden buraya taşındı
  C(100, [['The astronaut has a spacesuit.', 'astronaut spacesuit', 0, 1], ['I can see the planets with a telescope.', 'ben see planet telescope', 2, 1], ['The Earth is blue.', 'earth blue', 0],
    ['The rocket is in space.', 'rocket space', 1], ['The alien is green.', 'alien green', 0], ['The comet is fast.', 'comet fast', 0]]);   // 6 Aralık 2026: 99. bölgeden buraya taşındı
})();
// 9 Aralık 2026, kullanıcı: "can için de pozitif bir işaret bulabiliriz" → örnek şeritlerden sonra "B: çarpılı kol".
// can → özneden sonra 'kol' (💪 pazu, Flow çizimi gorseller/simge/kol.png; elle çizilen SVG beğenilmedi); can't → 'degil' yerine 'kolDegil' (soluk pazu + küçük kırmızı ✗).
// don't like cümlelerinde ✗ ('degil') aynen kalır. Kol eklenen cümlelerde sorulan yer (h) bir sağa kayar. "watering can" gibi isimler etkilenmez.
// Veri elle değiştirilmedi; yeni yazılan can cümleleri de buradan otomatik simge alır.
Object.values(window.BISCO_CUMLE).forEach(L => L.forEach(c => {
  if (/\bcan't\b/.test(c.en)) c.serit = c.serit.map(t => t === 'degil' ? 'kolDegil' : t);
  else if (/\bcan (?!'t)\w/.test(c.en) && c.serit.indexOf('kol') < 0) { c.serit.splice(1, 0, 'kol'); if (c.h >= 1) c.h++; }
}));
// 9 Aralık 2026, kullanıcı: "have için de bir simge çizdir flowa" → v3 (kutuya sarılan kollar) seçildi, "başsız olmasın çocuğu tam çiz" → "v5 dizden yukarı".
// have / has → özneden sonra 'sahip' (kutuya sarılan çocuk, Flow çizimi gorseller/simge/have.png). Sorulan yer (h) bir sağa kayar.
// Hastalık cümleleri (I have a headache / toothache / cough) sahip olmak değil, simge almaz.
Object.values(window.BISCO_CUMLE).forEach(L => L.forEach(c => {
  if (/\b(have|has)\b/i.test(c.en) && !/\b(headache|toothache|cough)\b/.test(c.en) && c.serit.indexOf('sahip') < 0) { c.serit.splice(1, 0, 'sahip'); if (c.h >= 1) c.h++; }
}));
// 9 Aralık 2026, kullanıcı: "dont like doesnt like like thumb up and thumb down ile göstermeyi deneyelim" → dört seçenek karşılaştırıldı, "B: 👍 ve 👎".
// like / likes → 😊 ('gulen') yerine 'begen' (👍, Flow çizimi gorseller/simge/begen.png).
// don't like / doesn't like → ✗ + 😊 ('degil', 'gulen') yerine tek kart 'begenme' (👎, begenme.png); sorulan yer (h) bir sola kayar. love ❤ aynen kalır.
Object.values(window.BISCO_CUMLE).forEach(L => L.forEach(c => {
  if (!/\blikes?\b/.test(c.en)) return;
  const i = c.serit.indexOf('degil');
  if (/n't like\b/.test(c.en) && i >= 0 && c.serit[i + 1] === 'gulen') { c.serit.splice(i, 2, 'begenme'); if (c.h > i) c.h--; }
  else c.serit = c.serit.map(t => t === 'gulen' ? 'begen' : t);
}));
// Cümle sesi olan son bölge (Frankie\<id>.m4a). Üstündeki bölgelerde cümle bölümü atlanır (sessiz cümle gösterilmez).
window.BISCO_CUMLE_SESLI = 100;   // 6 Aralık 2026: 51–100 cümle sesleri üretildi
