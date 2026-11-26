import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran Bahasa Inggris
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Bahasa Inggris Kelas 5 Kurikulum Merdeka
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat menggunakan ungkapan menanyakan harga dan bertransaksi dalam percakapan jual beli sederhana dalam bahasa Inggris.',
    indikatorSoal:
      'Disajikan gambar kios pasar buah dan dialog rumpang antara pembeli dan penjual, peserta didik dapat memilih kalimat tanya harga yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi kosakata buah, sayur, dan bahan makanan sehari-hari dalam bahasa Inggris.',
    indikatorSoal:
      'Disajikan gambar bahan makanan di atas meja dan daftar belanja membuat kue, peserta didik dapat menentukan bahan yang tidak tercantum dalam daftar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengelompokkan kosakata buah-buahan dan sayuran dalam bahasa Inggris secara tepat.',
    indikatorSoal:
      'Disajikan daftar lima nama buah dan sayuran dalam bahasa Inggris, peserta didik dapat mengidentifikasi kelompok sayuran (vegetables).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami informasi tersurat dari teks bacaan pendek tentang manfaat buah dan sayuran.',
    indikatorSoal:
      'Disajikan teks bacaan pendek tentang kandungan vitamin pada buah dan sayur, peserta didik dapat menentukan alasan mengonsumsi wortel berdasarkan teks.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat memahami dan mengomunikasikan pengalaman jual beli dalam bentuk cerita pendek sederhana.',
    indikatorSoal:
      'Disajikan teks cerita pengalaman belanja di pasar beserta nominal pembayaran dan uang kembalian, peserta didik dapat menyimpulkan total harga belanjaan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat mendeskripsikan aktivitas kegiatan rumah dan langkah memasak dalam percakapan bahasa Inggris.',
    indikatorSoal:
      'Disajikan gambar dua anak sedang memasak di dapur dan dialog pendek, peserta didik dapat melengkapi kalimat yang menggambarkan kegiatan anak di kompor.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat merespons dan menggunakan ungkapan meminta bantuan dalam kegiatan memasak di rumah.',
    indikatorSoal:
      'Disajikan dialog rumpang antara ibu dan anak saat menyiapkan makan siang, peserta didik dapat memilih kalimat permintaan tolong yang sesuai dengan respons.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami makna kata kerja instruksi (imperative verbs) dalam petunjuk memasak.',
    indikatorSoal:
      'Disajikan petunjuk singkat memasak yang memuat kata kerja instruksi "Pour", peserta didik dapat menentukan arti kata tersebut dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi alat dan bahan yang disebutkan dalam teks prosedur memasak sederhana.',
    indikatorSoal:
      'Disajikan teks prosedur "How to Make Banana Milkshake", peserta didik dapat menentukan alat dapur yang digunakan untuk mencampur bahan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis urutan langkah logis menggunakan kata penghubung (sequence connectors) pada teks prosedur memasak.',
    indikatorSoal:
      'Disajikan empat langkah acak teks prosedur membuat nasi goreng, peserta didik dapat menyusun urutan langkah yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat mengomunikasikan ide dan pengalaman memasak makanan sehat dalam kalimat bahasa Inggris.',
    indikatorSoal:
      'Disajikan konteks presentasi kelas tentang camilan sehat, peserta didik dapat memilih kalimat yang paling tepat untuk menyampaikan ide memasak.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat memahami percakapan tentang letak benda di lingkungan rumah menggunakan preposisi tempat.',
    indikatorSoal:
      'Disajikan gambar kamar tidur dan dialog menanyakan letak tas sekolah merah, peserta didik dapat menentukan preposisi lokasi yang sesuai gambar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat mengubah unsur kalimat deskriptif (singular ke plural) dengan struktur tata bahasa yang tepat.',
    indikatorSoal:
      'Disajikan kalimat deskriptif tunggal ("There is a small lamp..."), peserta didik dapat mengubahnya ke bentuk jamak ("two") secara benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami letak tempat pada peta lingkungan menggunakan kosakata posisi dan arah mata angin.',
    indikatorSoal:
      'Disajikan gambar peta lingkungan sekitar dilengkapi kompas arah mata angin, peserta didik dapat menentukan letak Park terhadap School dan Library.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat memahami petunjuk arah menuju suatu tempat dalam percakapan bahasa Inggris.',
    indikatorSoal:
      'Disajikan dialog pemberian arah dari halte bus ke perpustakaan umum, peserta didik dapat menganalisis belokan yang harus diambil setelah melewati taman.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun kata acak menjadi kalimat deskriptif yang padu tentang lingkungan rumah.',
    indikatorSoal:
      'Disajikan delapan kata acak bertema lingkungan rumah, peserta didik dapat menyusunnya menjadi kalimat deskriptif berpola "There is..." yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat mengubah unsur kata sifat (antonim) pada kalimat deskriptif tentang ruangan rumah.',
    indikatorSoal:
      'Disajikan kalimat deskriptif "The kitchen is very messy and dark", peserta didik dapat mengubah kedua kata sifat menjadi lawan katanya dengan tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat membuat keterangan teks bergambar sederhana yang sesuai dengan ilustrasi lingkungan rumah.',
    indikatorSoal:
      'Disajikan gambar sudut ruang belajar kamar tidur, peserta didik dapat memilih keterangan teks bergambar (caption) yang sesuai dengan benda di atas meja.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan dan memilih kosakata sayuran dari ilustrasi kios pasar buah dan sayur.',
    indikatorSoal:
      'Disajikan gambar kios Fresh Market dan tiga pilihan bahan makanan, peserta didik dapat memilih semua item yang termasuk sayuran (lebih dari satu jawaban).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi kegiatan memasak dan peralatan dapur berdasarkan ilustrasi visual.',
    indikatorSoal:
      'Disajikan gambar dua anak memasak di dapur dan tiga pernyataan, peserta didik dapat memilih semua pernyataan yang sesuai dengan aktivitas dan alat pada gambar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan ungkapan sopan dan tidak sopan dalam percakapan jual beli berbahasa Inggris.',
    indikatorSoal:
      'Disajikan tiga pilihan kalimat pembeli di toko buah dan bahan makanan, peserta didik dapat memilih semua ungkapan permintaan dan tanya harga yang sopan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis rincian barang, harga, dan uang kembalian dalam percakapan jual beli.',
    indikatorSoal:
      'Disajikan dialog jual beli tomat dan bayam, peserta didik dapat menentukan kebenaran (Benar/Salah) dari 3 pernyataan mengenai jumlah barang, total harga, dan kembalian.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi informasi deskriptif dari teks bacaan tentang buah-buahan tropis.',
    indikatorSoal:
      'Disajikan teks bacaan tentang buah mangga, pisang, dan pepaya, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) pada 3 pernyataan isi bacaan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi rincian waktu, barang belanjaan, dan transaksi dalam teks pengalaman jual beli.',
    indikatorSoal:
      'Disajikan teks recount pengalaman berbelanja di mini market, peserta didik dapat menentukan kebenaran (Benar/Salah) pada 3 pernyataan rincian cerita.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis bahan, langkah urutan, dan ketentuan memasak dalam teks prosedur berbahasa Inggris.',
    indikatorSoal:
      'Disajikan teks prosedur membuat telur orak-arik (Scrambled Eggs), peserta didik dapat menilai kebenaran (Benar/Salah) pada 3 pernyataan terkait bahan dan langkah memasak.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Membaca - Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis letak bangunan berdasarkan arah mata angin pada peta lingkungan.',
    indikatorSoal:
      'Disajikan peta lingkungan lengkap dengan kompas arah mata angin, peserta didik dapat menentukan kebenaran (Benar/Salah) dari 3 pernyataan posisi bangunan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pembagian tugas dan ide memasak dalam percakapan pengalaman memasak.',
    indikatorSoal:
      'Disajikan dialog pengalaman membuat sup sayur dan rencana memasak berikutnya, peserta didik dapat menentukan kebenaran (Benar/Salah) pada 3 pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Menyimak - Berbicara',
    tujuanPembelajaran:
      'Peserta didik dapat memahami jumlah ruangan dan ciri lingkungan rumah dalam teks percakapan.',
    indikatorSoal:
      'Disajikan dialog deskripsi rumah Nia, peserta didik dapat menentukan kebenaran (Benar/Salah) dari 3 pernyataan tentang jumlah kamar, tempat favorit, dan taman bunga.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat menyunting ketepatan tata bahasa dan urutan kata sifat pada kalimat deskriptif tentang lingkungan rumah.',
    indikatorSoal:
      'Disajikan 3 kalimat tulis tentang lingkungan rumah, peserta didik dapat menilai ketepatan struktur bahasa Inggrisnya (Benar/Salah).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Menulis - Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi kesesuaian keterangan teks bergambar (caption) dengan ilustrasi lingkungan rumah.',
    indikatorSoal:
      'Disajikan gambar kamar tidur beserta 3 keterangan teks bergambar, peserta didik dapat menentukan kesesuaiannya (Benar/Salah) dengan objek pada gambar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} dalam konteks Bahasa Inggris sehari-hari.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus teks atau gambar tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('percakapan')) {
    return 'Menyimak - Berbicara';
  }
  if (t.includes('menulis') || t.includes('mengubah') || t.includes('mengomunikasikan') || t.includes('bergambar')) {
    return 'Menulis - Mempresentasikan';
  }
  return 'Membaca - Memirsa';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
