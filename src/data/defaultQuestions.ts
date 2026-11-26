import { Question } from '../types';
import fruitMarketImg from '../assets/images/fruit_vegetable_market_1795708379241.jpg';
import kidsCookingImg from '../assets/images/kids_cooking_kitchen_1795708380334.jpg';
import bedroomStudyImg from '../assets/images/bedroom_study_room_1795708381467.jpg';
import townMapImg from '../assets/images/neighborhood_town_map_1795708381762.jpg';
import groceryTableImg from '../assets/images/grocery_ingredients_table_1795708381313.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (18 SOAL: ID 1 - 18)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Percakapan Jual Beli dalam Bahasa Inggris',
    difficulty: 'Mudah',
    imageUrl: fruitMarketImg,
    imageCaption: 'Ilustrasi suasana jual beli buah dan sayur di Fresh Market',
    text: 'Look at the picture and read the dialogue below!\n\nRina : "Good morning, Madam. ___________________________?"\nSeller : "Good morning! The red apples are Rp30,000 per kilogram."\nRina : "I would like one kilogram of apples, please."\n\nWhat is the most suitable sentence to complete Rina\'s question?',
    options: [
      { id: 'A', text: 'Where do you live' },
      { id: 'B', text: 'How much are the red apples' },
      { id: 'C', text: 'Do you like eating carrots' },
      { id: 'D', text: 'What time do you go to school' },
    ],
    correctAnswer: 'B',
    explanation:
      'Penjual menjawab dengan menyebutkan harga apel ("Rp30,000 per kilogram"). Oleh karena itu, kalimat tanya yang paling tepat untuk menanyakan harga barang jamak (red apples) dalam percakapan jual beli adalah "How much are the red apples?".',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Kosakata Buah, Sayur, dan Bahan Makanan',
    difficulty: 'Mudah',
    imageUrl: groceryTableImg,
    imageCaption: 'Berbagai bahan makanan di atas meja dapur',
    text: 'Look at the grocery ingredients on the table! Mother wants to bake a cake. She needs a carton of 1L fresh milk, a jar of white sugar, a bowl of flour, 250g butter, and six eggs. Which item on the table is NOT needed in Mother\'s list?',
    options: [
      { id: 'A', text: 'A bowl of flour' },
      { id: 'B', text: 'A block of butter' },
      { id: 'C', text: 'A loaf of bread' },
      { id: 'D', text: 'A carton of fresh milk' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pada daftar belanja ibu terdapat fresh milk (susu segar), white sugar (gula putih), flour (tepung), butter (mentega), dan eggs (telur). Roti (a loaf of bread) ada di gambar meja, tetapi tidak tercantum dalam daftar bahan yang dibutuhkan ibu.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Kosakata Buah, Sayur, dan Bahan Makanan',
    difficulty: 'Mudah',
    text: 'Read the vocabulary list below carefully:\n1. Spinach\n2. Watermelon\n3. Carrot\n4. Papaya\n5. Broccoli\n\nWhich numbers belong to the "Vegetables" (sayuran) group?',
    options: [
      { id: 'A', text: '1, 3, and 5' },
      { id: 'B', text: '1, 2, and 4' },
      { id: 'C', text: '2, 3, and 4' },
      { id: 'D', text: '2, 4, and 5' },
    ],
    correctAnswer: 'A',
    explanation:
      'Spinach (bayam = 1), Carrot (wortel = 3), dan Broccoli (brokoli = 5) adalah jenis sayuran (vegetables). Sementara Watermelon (semangka = 2) dan Papaya (pepaya = 4) adalah buah-buahan (fruits).',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Membaca Teks tentang Buah dan Sayuran',
    difficulty: 'Sedang',
    text: 'Read the short text below!\n\n"Fruits and vegetables are very important for our body. Carrots contain Vitamin A which is good for our eyes. Oranges and guavas are rich in Vitamin C to keep us from getting sick easily. Green vegetables like spinach give us iron and fiber so we stay energetic at school."\n\nBased on the text, why should students eat carrots regularly?',
    options: [
      { id: 'A', text: 'Because carrots taste very sweet like candy' },
      { id: 'B', text: 'Because carrots contain Vitamin A for healthy eyes' },
      { id: 'C', text: 'Because carrots give us iron instead of vitamins' },
      { id: 'D', text: 'Because carrots only grow in big supermarkets' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada kalimat kedua teks tertulis jelas: "Carrots contain Vitamin A which is good for our eyes" (Wortel mengandung Vitamin A yang baik untuk mata kita).',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Mengomunikasikan Pengalaman Jual Beli',
    difficulty: 'Sedang',
    text: 'Read Edo\'s story about his shopping experience:\n\n"Last Saturday morning, I went to the traditional market with my mother. We bought two kilograms of bananas and a bunch of spinach. The seller was very friendly. My mother paid Rp35,000, and the seller gave us Rp5,000 in change. I felt happy because the fruits were fresh and cheap."\n\nHow much was the total price of the bananas and spinach that Edo and his mother bought?',
    options: [
      { id: 'A', text: 'Rp40,000' },
      { id: 'B', text: 'Rp35,000' },
      { id: 'C', text: 'Rp30,000' },
      { id: 'D', text: 'Rp5,000' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ibu Edo membayar Rp35,000 ("paid Rp35,000") dan penjual memberikan uang kembalian sebesar Rp5,000 ("Rp5,000 in change"). Jadi total harga belanjaan adalah Rp35,000 - Rp5,000 = Rp30,000.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Percakapan Kegiatan Rumah dan Langkah Memasak',
    difficulty: 'Mudah',
    imageUrl: kidsCookingImg,
    imageCaption: 'Dua siswa sedang bekerja sama memasak di dapur',
    text: 'Look at the picture carefully!\n\nAyu : "What are the children doing in the kitchen?"\nBeni : "The girl is cracking an egg into a bowl, and the boy in the green apron is ___________________."',
    options: [
      { id: 'A', text: 'washing the dirty dishes in the sink' },
      { id: 'B', text: 'stirring vegetables in a frying pan' },
      { id: 'C', text: 'sweeping the kitchen floor with a broom' },
      { id: 'D', text: 'drinking a glass of cold orange juice' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada gambar tampak anak laki-laki bercelemek hijau (green apron) sedang mengaduk irisan sayuran di dalam wajan penggorengan menggunakan sendok kayu ("stirring vegetables in a frying pan").',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Percakapan Kegiatan Rumah dan Langkah Memasak',
    difficulty: 'Sedang',
    text: 'Complete the dialogue between Mother and Dayu at home:\n\nMother : "Dayu, I am preparing lunch for our family. ___________________________"\nDayu : "Sure, Mom! I will wash the tomatoes and slice the carrots right now."\nMother : "Thank you, dear. You are very helpful."',
    options: [
      { id: 'A', text: 'Could you help me wash and cut the vegetables, please?' },
      { id: 'B', text: 'Where did you buy your new blue backpack yesterday?' },
      { id: 'C', text: 'How far is the library from our elementary school?' },
      { id: 'D', text: 'Do not enter the kitchen when I am sleeping!' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dayu merespons dengan "Sure, Mom! I will wash the tomatoes and slice the carrots right now." Maka permintaan tolong yang sesuai dari Ibu adalah "Could you help me wash and cut the vegetables, please?".',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Memahami Permintaan dan Petunjuk Memasak',
    difficulty: 'Mudah',
    text: 'Read this cooking instruction:\n\n"Pour a little cooking oil into the pan and heat it for one minute. Then, put the sliced garlic and onions into the hot pan."\n\nWhat is the meaning of the underlined action word "Pour" in the instruction above?',
    options: [
      { id: 'A', text: 'Potonglah' },
      { id: 'B', text: 'Tuangkan' },
      { id: 'C', text: 'Rebuslah' },
      { id: 'D', text: 'Kupaslah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kata kerja instruksi memasak "Pour" berarti "Tuangkan" (misalnya menuangkan minyak goreng atau air). "Potonglah" = Cut/Slice, "Rebuslah" = Boil, "Kupaslah" = Peel.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Membaca Teks Prosedur Memasak',
    difficulty: 'Sedang',
    text: 'Read the procedure text below!\n\n"How to Make Banana Milkshake"\nIngredients:\n- 2 ripe bananas\n- 1 glass of cold milk\n- 1 tablespoon of honey\n- Ice cubes\nSteps:\n1. Peel the bananas and slice them into small pieces.\n2. Put the banana slices, cold milk, honey, and ice cubes into a blender.\n3. Turn on the blender and mix for 30 seconds until smooth.\n4. Pour the milkshake into a tall glass and serve immediately.\n\nWhat kitchen tool do we need to mix all the ingredients smoothly?',
    options: [
      { id: 'A', text: 'A frying pan' },
      { id: 'B', text: 'A rice cooker' },
      { id: 'C', text: 'A blender' },
      { id: 'D', text: 'A grater' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pada langkah ke-2 dan ke-3 tertulis "into a blender" dan "Turn on the blender and mix for 30 seconds until smooth". Jadi alat dapur yang dibutuhkan adalah blender.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Membaca Teks Prosedur Memasak',
    difficulty: 'Sukar',
    text: 'Read the scrambled steps of making Fried Rice:\n\n1. Finally, serve the warm fried rice on a plate with sliced cucumber.\n2. Next, add a plate of cooked rice and two tablespoons of sweet soy sauce.\n3. First, heat two tablespoons of cooking oil and fry the garlic until fragrant.\n4. Then, stir everything together for three minutes until well-mixed.\n\nWhich order is the CORRECT sequence to make fried rice?',
    options: [
      { id: 'A', text: '3 - 2 - 4 - 1' },
      { id: 'B', text: '3 - 4 - 2 - 1' },
      { id: 'C', text: '2 - 3 - 4 - 1' },
      { id: 'D', text: '1 - 3 - 2 - 4' },
    ],
    correctAnswer: 'A',
    explanation:
      'Urutan kata penghubung prosedur yang logis adalah: First (3: panaskan minyak & goreng bawang putih) -> Next (2: masukkan nasi & kecap manis) -> Then (4: aduk merata selama 3 menit) -> Finally (1: sajikan nasi goreng di piring). Urutannya adalah 3 - 2 - 4 - 1.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Mengomunikasikan Ide dan Pengalaman Memasak',
    difficulty: 'Sedang',
    text: 'Sinta wants to share her idea about cooking healthy snacks with her classmates during an English presentation. Which sentence best expresses her cooking idea?',
    options: [
      { id: 'A', text: 'Let\'s make a fresh fruit salad with yogurt and honey because it is healthy and delicious.' },
      { id: 'B', text: 'I forgot to bring my math ruler and eraser to school this morning.' },
      { id: 'C', text: 'Turn left at the traffic light and walk past the red post office.' },
      { id: 'D', text: 'My bedroom has two blue pillows and a wooden study desk.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kalimat A mengajak dan menyampaikan ide memasak camilan sehat ("make a fresh fruit salad with yogurt and honey") lengkap dengan alasannya ("because it is healthy and delicious").',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Percakapan dan Deskripsi Lingkungan Rumah',
    difficulty: 'Mudah',
    imageUrl: bedroomStudyImg,
    imageCaption: 'Suasana kamar tidur dan ruang belajar yang rapi',
    text: 'Look at the picture of the bedroom!\n\nMother : "Putu, have you seen your red school backpack?"\nPutu : "Yes, Mom. Look! It is _______________."',
    options: [
      { id: 'A', text: 'on top of the wooden bookshelf' },
      { id: 'B', text: 'under the wooden study desk' },
      { id: 'C', text: 'hanging on the wall above the bed' },
      { id: 'D', text: 'inside the toy box near the window' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada gambar kamar tidur terlihat jelas tas sekolah berwarna merah (red school backpack) diletakkan di bawah meja belajar kayu ("under the wooden study desk").',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Mengubah Unsur Kalimat Deskriptif',
    difficulty: 'Sedang',
    text: 'Read the descriptive sentence below:\n\n"There is a small lamp on the study desk."\n\nIf you want to change the sentence because there are TWO lamps on the desk, what is the correct sentence?',
    options: [
      { id: 'A', text: 'There is two small lamp on the study desk.' },
      { id: 'B', text: 'There are two small lamps on the study desk.' },
      { id: 'C', text: 'There are a two small lamps on the study desk.' },
      { id: 'D', text: 'There is two small lamps on the study desk.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Jika benda berjumlah lebih dari satu (jamak/plural = two), unsur kalimat harus diubah dari "There is a ... lamp" menjadi "There are two small lamps ...". Kata benda jamak mendapat akhiran -s (lamps) dan to-be menjadi "are".',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Memahami Arah dan Letak Tempat',
    difficulty: 'Sedang',
    imageUrl: townMapImg,
    imageCaption: 'Peta lingkungan sekitar sekolah dan permukiman (perhatikan arah mata angin N/S/E/W)',
    text: 'Look at the neighborhood map carefully! Note the compass rose (N = North/Utara, S = South/Selatan, E = East/Timur, W = West/Barat).\n\nWhere is the **PARK** located?',
    options: [
      { id: 'A', text: 'Between the School and the Library' },
      { id: 'B', text: 'South of the Hospital' },
      { id: 'C', text: 'Behind the Bakery on Maple Avenue' },
      { id: 'D', text: 'West of the School building' },
    ],
    correctAnswer: 'A',
    explanation:
      'Berdasarkan peta, taman hijau (PARK) berada tepat di tengah antara gedung sekolah (SCHOOL) di sebelah barat dan perpustakaan (LIBRARY) di sebelah timur ("Between the School and the Library").',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Memahami Arah dan Letak Tempat',
    difficulty: 'Sukar',
    text: 'Read the direction dialogue carefully!\n\nTourist : "Excuse me, how can I get to the Public Library from the Bus Stop?"\nStudent : "Go straight along Melati Street for 200 meters. When you see the City Park on your left, turn right into Anggrek Street. The Public Library is on your right, right next to the Post Office."\n\nWhat should the tourist do after seeing the City Park on the left?',
    options: [
      { id: 'A', text: 'Turn left into Melati Street' },
      { id: 'B', text: 'Go back to the Bus Stop' },
      { id: 'C', text: 'Turn right into Anggrek Street' },
      { id: 'D', text: 'Cross the river behind the school' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dalam petunjuk arah tertulis: "When you see the City Park on your left, turn right into Anggrek Street." Jadi setelah melihat City Park di sebelah kiri, wisatawan harus belok kanan ke Jalan Anggrek.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Menulis tentang Lingkungan Rumah',
    difficulty: 'Sedang',
    text: 'Arrange these jumbled words into a good descriptive sentence about a home environment!\n\n(1) garden  -  (2) beautiful  -  (3) is  -  (4) behind  -  (5) a  -  (6) house  -  (7) my  -  (8) There\n\nWhich arrangement is grammatically correct?',
    options: [
      { id: 'A', text: '8 - 3 - 5 - 2 - 1 - 4 - 7 - 6' },
      { id: 'B', text: '8 - 3 - 2 - 5 - 6 - 4 - 7 - 1' },
      { id: 'C', text: '7 - 6 - 3 - 4 - 8 - 5 - 2 - 1' },
      { id: 'D', text: '8 - 4 - 7 - 6 - 3 - 5 - 2 - 1' },
    ],
    correctAnswer: 'A',
    explanation:
      'Susunan kata yang tepat adalah: "There (8) is (3) a (5) beautiful (2) garden (1) behind (4) my (7) house (6)." (Ada sebuah taman yang indah di belakang rumah saya).',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Mengubah Unsur Kalimat Deskriptif',
    difficulty: 'Sukar',
    text: 'Read the sentence below:\n\n"The kitchen is very messy and dark."\n\nYour teacher asks you to change the adjectives into their OPPOSITE meanings (antonyms) to describe a comfortable kitchen. Which sentence is the best result?',
    options: [
      { id: 'A', text: 'The kitchen is very dirty and narrow.' },
      { id: 'B', text: 'The kitchen is very neat and bright.' },
      { id: 'C', text: 'The kitchen is very small and noisy.' },
      { id: 'D', text: 'The kitchen is very old and crowded.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lawan kata (antonym) dari "messy" (berantakan) adalah "neat" (rapi), dan lawan kata dari "dark" (gelap) adalah "bright" (terang). Jadi kalimat ubahannya menjadi "The kitchen is very neat and bright."',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Membuat Teks Bergambar tentang Lingkungan Rumah',
    difficulty: 'Sedang',
    imageUrl: bedroomStudyImg,
    imageCaption: 'Ilustrasi untuk tugas membuat teks bergambar (picture story)',
    text: 'Made is creating an illustrated text (teks bergambar) about his study room using this picture. Which caption best matches the items shown on the study desk?',
    options: [
      { id: 'A', text: 'My study desk has a yellow desk lamp, an open book, a cup of colorful pencils, and a glass of water.' },
      { id: 'B', text: 'My study desk is in the garden with three cats sleeping on the green grass.' },
      { id: 'C', text: 'There is a big refrigerator and a gas stove on top of my wooden study desk.' },
      { id: 'D', text: 'The wall clock is sitting on the green chair in front of the window.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada gambar meja belajar tampak jelas lampu meja kuning (yellow desk lamp), buku terbuka (open book), tempat pensil warna (cup of colorful pencils), dan segelas air (glass of water). Opsi A paling tepat menggambarkan teks bergambar tersebut.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS (3 SOAL: ID 19 - 21) -> MASING-MASING 3 OPSI
  // =========================================================================
  {
    id: 19,
    type: 'pgk',
    topic: 'Kosakata Buah, Sayur, dan Bahan Makanan',
    difficulty: 'Mudah',
    imageUrl: fruitMarketImg,
    imageCaption: 'Kios buah dan sayur di Fresh Market',
    text: 'Look closely at the wooden crates in the Fresh Market picture! Choose ALL items below that are **VEGETABLES** (sayuran) sold at the market stall! (You may choose more than one answer)',
    options: [
      { id: 'A', text: 'Carrots (orange vegetables in the middle crate)' },
      { id: 'B', text: 'Spinach (green leafy vegetables in the front-left crate)' },
      { id: 'C', text: 'Watermelons (big green fruits on the right crate)' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Pada gambar Fresh Market, Carrots (wortel = A) dan Spinach (bayam = B) adalah sayuran (vegetables), sedangkan Watermelons (semangka = C) adalah buah-buahan (fruits). Jawaban benar adalah A dan B.',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Memahami Permintaan dan Petunjuk Memasak',
    difficulty: 'Sedang',
    imageUrl: kidsCookingImg,
    imageCaption: 'Aktivitas memasak dan peralatan dapur',
    text: 'Observe the kitchen illustration! Which statements are **TRUE** about the cooking activities and utensils in the picture? (Choose more than one correct answer)',
    options: [
      { id: 'A', text: 'The girl is cracking an egg into a blue mixing bowl.' },
      { id: 'B', text: 'There is a whisk, a cutting board, and an egg carton on the table.' },
      { id: 'C', text: 'The boy is baking a birthday cake inside an oven.' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Berdasarkan gambar: (A) Benar, anak perempuan memecahkan telur ke mangkuk biru; (B) Benar, terdapat pengocok telur (whisk), talenan (cutting board), dan kotak telur di meja; (C) Salah, anak laki-laki sedang menumis sayuran di wajan di atas kompor, bukan memanggang kue di oven.',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Percakapan Jual Beli dalam Bahasa Inggris',
    difficulty: 'Sedang',
    text: 'When buying fruits and groceries in English, a buyer should use polite expressions. Choose ALL **POLITE** sentences a buyer can say to a seller! (Choose more than one correct answer)',
    options: [
      { id: 'A', text: '"Excuse me, how much does a kilogram of bananas cost?"' },
      { id: 'B', text: '"Can I have two cartons of fresh milk, please?"' },
      { id: 'C', text: '"Give me the sugar quickly and don\'t talk to me!"' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Ungkapan sopan (polite expressions) dalam transaksi jual beli ditandai dengan kata "Excuse me", "please", atau kalimat tanya sopan "Can I have...?" (A dan B). Opsi C merupakan kalimat perintah yang kasar dan tidak sopan.',
  },

  // =========================================================================
  // PGK KATEGORI BENAR/SALAH (9 SOAL: ID 22 - 30) -> 3 PERNYATAAN PER SOAL
  // =========================================================================
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Percakapan Jual Beli dalam Bahasa Inggris',
    difficulty: 'Mudah',
    text: 'Read the shopping conversation carefully!\n\nSeller : "Hello! What can I do for you today?"\nDina : "Hi! I need one kilogram of tomatoes and two bunches of spinach, please."\nSeller : "Sure. One kilogram of tomatoes is Rp15,000, and two bunches of spinach are Rp10,000."\nDina : "Here is Rp50,000."\nSeller : "Thank you. Here are your vegetables and your Rp25,000 change."\n\nDetermine whether each statement below is TRUE (Benar) or FALSE (Salah):',
    statements: [
      {
        id: 's1',
        text: 'Dina buys one kilogram of tomatoes and two bunches of spinach.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'The total price of Dina\'s vegetables is Rp30,000.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'The seller gives Dina Rp25,000 as change.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Dina membeli 1 kg tomat dan 2 ikat bayam.\n2. Salah: Total harga adalah Rp15,000 + Rp10,000 = Rp25,000 (bukan Rp30,000).\n3. Benar: Penjual memberikan uang kembalian Rp25,000 dari uang Rp50,000.',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Membaca Teks tentang Buah dan Sayuran',
    difficulty: 'Sedang',
    text: 'Read the reading passage below!\n\n"Indonesia has many delicious tropical fruits. Mangoes are sweet and juicy when they are ripe. Bananas are yellow, soft, and easy to peel. Papayas have orange flesh with many small black seeds inside. Eating fresh fruits every day helps our digestion and keeps our skin healthy."\n\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah):',
    statements: [
      {
        id: 's1',
        text: 'Ripe mangoes are described as sweet and juicy.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Papayas have green flesh and only one big seed inside.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Eating fresh fruits regularly is good for digestion and skin health.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Mangga matang manis dan berair ("sweet and juicy").\n2. Salah: Pepaya berdaging oranye dengan banyak biji kecil berwarna hitam ("orange flesh with many small black seeds"), bukan satu biji besar.\n3. Benar: Makan buah segar membantu pencernaan dan menjaga kesehatan kulit.',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Mengomunikasikan Pengalaman Jual Beli',
    difficulty: 'Sedang',
    text: 'Read Komang\'s recount text about his shopping experience:\n\n"Yesterday afternoon, I went to a mini market near my house to buy ingredients for breakfast. I picked a loaf of bread, a block of butter, and a small jar of strawberry jam. At the cashier, I greeted the cashier politely and paid using Rp50,000. Everything cost Rp42,000, so I got Rp8,000 back."\n\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah):',
    statements: [
      {
        id: 's1',
        text: 'Komang bought bread, butter, and strawberry jam for breakfast.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Komang went shopping in the morning before going to school.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Komang received Rp8,000 in change from the cashier.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Komang membeli roti, mentega, dan selai stroberi untuk sarapan.\n2. Salah: Komang pergi berbelanja kemarin sore ("Yesterday afternoon"), bukan pagi hari.\n3. Benar: Harga Rp42,000 dibayar Rp50,000 sehingga kembaliannya Rp8,000.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Membaca Teks Prosedur Memasak',
    difficulty: 'Sukar',
    text: 'Read the recipe procedure carefully!\n\n"How to Make Simple Scrambled Eggs"\nIngredients: 2 eggs, 1 tablespoon of butter, a pinch of salt, and 2 tablespoons of milk.\nSteps:\n1. Crack the eggs into a bowl, add milk and salt, then beat them with a fork.\n2. Melt the butter in a small frying pan over low heat.\n3. Pour the egg mixture into the pan and stir gently with a spatula.\n4. Turn off the stove when the eggs are soft and cooked. Serve warm.\n\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah):',
    statements: [
      {
        id: 's1',
        text: 'We need butter, milk, salt, and two eggs to make this dish.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'The recipe tells us to cook the eggs over high heat from the start.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Before pouring the eggs into the pan, we should melt the butter first.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Bahan yang dibutuhkan adalah 2 telur, 1 sdm mentega, sejumput garam, dan 2 sdm susu.\n2. Salah: Resep meminta menggunakan api kecil ("over low heat"), bukan api besar ("high heat").\n3. Benar: Langkah 2 adalah melelehkan mentega sebelum menuangkan kocokan telur pada langkah 3.',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Memahami Arah dan Letak Tempat',
    difficulty: 'Sukar',
    imageUrl: townMapImg,
    imageCaption: 'Gunakan arah mata angin (N=Utara, S=Selatan, E=Timur, W=Barat) pada peta',
    text: 'Look carefully at the Neighborhood Town Map and its compass rose (N = North, S = South, E = East, W = West)!\n\nDetermine whether each statement about the building positions is TRUE (Benar) or FALSE (Salah):',
    statements: [
      {
        id: 's1',
        text: 'The School is located west of the Park.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'The Hospital is located north of the Library.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'The Bakery is located south of the Park, between Oak Street and Maple Avenue.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Gedung School berada di sebelah kiri (Barat / West) dari Park.\n2. Salah: Gedung Hospital berada di bawah (Selatan / South) dari Library, bukan di utaranya.\n3. Benar: Toko roti (Bakery) berada di bawah (Selatan / South) taman, di antara Oak Street dan Maple Avenue.',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Mengomunikasikan Ide dan Pengalaman Memasak',
    difficulty: 'Sedang',
    text: 'Read the dialogue about cooking experience!\n\nLina : "What did you cook last weekend, Arya?"\nArya : "I made vegetable soup with my sister. I washed the carrots and potatoes, while my sister chopped the onions and boiled the water."\nLina : "How did it taste?"\nArya : "It tasted savory and warm! Next week, I want to try making banana pancakes."\n\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah):',
    statements: [
      {
        id: 's1',
        text: 'Arya cooked vegetable soup with his sister last weekend.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Arya chopped the onions while his sister washed the carrots.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Arya has an idea to make banana pancakes next week.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Arya membuat sup sayur bersama kakak/adik perempuannya akhir pekan lalu.\n2. Salah: Arya yang mencuci wortel dan kentang ("I washed the carrots and potatoes"), sedangkan saudaranya yang memotong bawang ("my sister chopped the onions").\n3. Benar: Arya berencana mencoba membuat pancake pisang minggu depan.',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Percakapan dan Deskripsi Lingkungan Rumah',
    difficulty: 'Mudah',
    text: 'Read the dialogue describing a home environment!\n\nDewi : "Your house looks very cozy, Nia! How many rooms are there?"\nNia : "Thank you, Dewi. There is a bright living room, a clean kitchen, a dining room, two bathrooms, and three bedrooms. My favorite place is the small garden in front of the house because my mother plants colorful roses there."\n\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah):',
    statements: [
      {
        id: 's1',
        text: 'Nia\'s house has three bedrooms and two bathrooms.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Nia\'s favorite place is the garage behind the kitchen.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'There are colorful roses in the small garden in front of the house.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Di rumah Nia terdapat tiga kamar tidur dan dua kamar mandi.\n2. Salah: Tempat favorit Nia adalah taman kecil di depan rumah ("the small garden in front of the house"), bukan garasi.\n3. Benar: Ibu Nia menanam bunga mawar berwarna-warni di taman depan rumah.',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Menulis tentang Lingkungan Rumah',
    difficulty: 'Sukar',
    text: 'Read the three student sentences written to describe a house environment. Check whether the English grammar and word order in each sentence are CORRECT (Benar) or INCORRECT (Salah):',
    statements: [
      {
        id: 's1',
        text: '"There are four wooden chairs around the dining table."',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: '"My family have a garden green behind the kitchen."',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: '"The bathroom is always clean and smells fresh."',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: "There are" tepat digunakan untuk jamak "four wooden chairs".\n2. Salah: Urutan kata sifat bahasa Inggris harus adjective sebelum noun ("a green garden", bukan "a garden green"), serta subjek tunggal "My family" menggunakan "has".\n3. Benar: Subjek tunggal "The bathroom" cocok dengan "is" dan kata kerja "smells".',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Membuat Teks Bergambar tentang Lingkungan Rumah',
    difficulty: 'Sedang',
    imageUrl: bedroomStudyImg,
    imageCaption: 'Gambar kamar tidur untuk teks bergambar deskriptif',
    text: 'Look at the illustrated bedroom picture carefully! A student wrote three picture captions below. Determine whether each caption is TRUE (Benar) or FALSE (Salah) based on the picture:',
    statements: [
      {
        id: 's1',
        text: 'A round wall clock is hanging above the blue bed.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'The brown teddy bear is sitting under the desk next to the red backpack.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'There is a green chair in front of the wooden study desk.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Jam dinding bulat menggantung di dinding di atas tempat tidur biru.\n2. Salah: Boneka beruang cokelat (teddy bear) duduk di atas tempat tidur biru, bukan di bawah meja belajar.\n3. Benar: Ada kursi berwarna hijau tepat di depan meja belajar kayu.',
  },
];
