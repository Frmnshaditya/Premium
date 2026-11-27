export interface CouplePerson {
  roleLabel: string;
  shortName: string;
  fullName: string;
  parentsLine: string;
  childOrder: string;
  instagram: string;
  instagramUrl: string;
  photo: string;
  photoAlt: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  dayName: string;
  dateFormatted: string;
  timeRange: string;
  venueName: string;
  address: string;
  mapsUrl: string;
}

export interface DressCodeSwatch {
  name: string;
  hex: string;
}

export interface LoveStoryMilestone {
  date: string;
  title: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tall?: boolean;
}

export interface GiftAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface GuestWish {
  id: string;
  initials: string;
  name: string;
  attendance: 'Hadir' | 'Tidak Hadir';
  message: string;
  createdAt: string;
}

/**
 * KONFIGURASI UTAMA UNDANGAN (Section 16)
 * Ubah data mempelai, orang tua, tanggal, lokasi, rekening, foto, cerita cinta, dan musik di sini.
 */
export const WEDDING_CONFIG = {
  groomName: 'PUTRA SETIAWAN',
  groomShortName: 'Putra',
  groomParents: 'Bpk Fulan & Ibu Fulanah',
  groomInstagram: 'putra123',
  groomPhoto: '/src/assets/images/prewedding_groom_blue_1795768405117.jpg',

  brideName: 'PUTRI PRATIWI',
  brideShortName: 'Putri',
  brideParents: 'Bpk Fulan & Ibu Fulanah',
  brideInstagram: 'putriii123',
  bridePhoto: '/src/assets/images/prewedding_bride_blue_1795768405871.jpg',

  weddingDateISO: '2026-12-19T10:00:00+08:00',
  weddingDateDots: '19 . 12 . 26',
  weddingDayName: 'SABTU',
  weddingDateFormatted: '19 DESEMBER 2026',

  akadTime: 'Pukul : 10.00 WITA - Selesai',
  resepsiTime: 'Pukul : 12.30 - Selesai',
  venueName: 'KEDIAMAN MEMPELAI PEREMPUAN',
  venueAddress: 'Lingk. Taduang Kel. Lalampanua, Kec. Pamboang',
  googleMapsUrl: 'https://maps.google.com/?q=Pamboang+Majene+Sulawesi+Barat',
  whatsappNumber: '6281234567890',
  musicUrl: '/assets/aistudio/Bruno_Mars_-_Risk_It_All__Official_Music_Video__76e66e9b.mp3',
  musicStartSeconds: 48.3,
};

export const WEDDING_DATA = {
  coupleDisplay: `${WEDDING_CONFIG.groomShortName} & ${WEDDING_CONFIG.brideShortName}`,
  monogram: {
    first: WEDDING_CONFIG.groomShortName[0],
    second: WEDDING_CONFIG.brideShortName[0],
  },
  dateISO: WEDDING_CONFIG.weddingDateISO,
  dateDots: WEDDING_CONFIG.weddingDateDots,
  dateFull: `${WEDDING_CONFIG.weddingDayName}, ${WEDDING_CONFIG.weddingDateFormatted}`,
  whatsappNumber: WEDDING_CONFIG.whatsappNumber,
  audioUrl: WEDDING_CONFIG.musicUrl,
  audioStartTime: WEDDING_CONFIG.musicStartSeconds,

  // Heritage illustrations & prewedding assets
  forestBackdrop: '/src/assets/images/minang_forest_backdrop_1795768403639.jpg',
  rumahGadangScene: '/src/assets/images/minang_rumah_gadang_scene_1795768404238.jpg',
  heroPreweddingPhoto: '/src/assets/images/prewedding_blue_curtain_1795768404079.jpg',
  heroPreweddingAlt: 'Potret prewedding Putra dan Putri di depan tirai putih',

  quote: {
    text: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.',
    source: '(Q.S. Ar-Rum: 21)',
  },

  groom: {
    roleLabel: 'Mempelai Pria',
    shortName: WEDDING_CONFIG.groomShortName,
    fullName: WEDDING_CONFIG.groomName,
    childOrder: 'Putra dari',
    parentsLine: WEDDING_CONFIG.groomParents,
    instagram: WEDDING_CONFIG.groomInstagram,
    instagramUrl: `https://instagram.com/${WEDDING_CONFIG.groomInstagram}`,
    photo: WEDDING_CONFIG.groomPhoto,
    photoAlt: `Potret mempelai pria ${WEDDING_CONFIG.groomName}`,
  } satisfies CouplePerson,

  bride: {
    roleLabel: 'Mempelai Wanita',
    shortName: WEDDING_CONFIG.brideShortName,
    fullName: WEDDING_CONFIG.brideName,
    childOrder: 'Putri dari',
    parentsLine: WEDDING_CONFIG.brideParents,
    instagram: WEDDING_CONFIG.brideInstagram,
    instagramUrl: `https://instagram.com/${WEDDING_CONFIG.brideInstagram}`,
    photo: WEDDING_CONFIG.bridePhoto,
    photoAlt: `Potret mempelai wanita ${WEDDING_CONFIG.brideName}`,
  } satisfies CouplePerson,

  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      dayName: WEDDING_CONFIG.weddingDayName,
      dateFormatted: WEDDING_CONFIG.weddingDateFormatted,
      timeRange: WEDDING_CONFIG.akadTime,
      venueName: WEDDING_CONFIG.venueName,
      address: WEDDING_CONFIG.venueAddress,
      mapsUrl: WEDDING_CONFIG.googleMapsUrl,
    },
    {
      id: 'resepsi',
      title: 'Resepsi',
      dayName: WEDDING_CONFIG.weddingDayName,
      dateFormatted: WEDDING_CONFIG.weddingDateFormatted,
      timeRange: WEDDING_CONFIG.resepsiTime,
      venueName: WEDDING_CONFIG.venueName,
      address: WEDDING_CONFIG.venueAddress,
      mapsUrl: WEDDING_CONFIG.googleMapsUrl,
    },
  ] satisfies WeddingEvent[],

  dressCode: {
    title: 'Colorful Pastel',
    swatches: [
      { name: 'Lilac', hex: '#D4C2D8' },
      { name: 'Baby Blue', hex: '#B4D3E6' },
      { name: 'Peach', hex: '#F2C9B4' },
      { name: 'Blush Pink', hex: '#E8B6C1' },
    ] satisfies DressCodeSwatch[],
    description:
      'Tanpa mengurangi rasa hormat, harap gunakan salah satu warna dari Dress Code di atas. Kombinasi warna diperbolehkan selama masih dalam tone yang senada.',
    avoidNote: 'Mohon hindari dress code putih, hitam penuh & merah mencolok',
  },

  calendarEvent: {
    title: 'The Wedding of Putra & Putri',
    description:
      'Akad Nikah (10.00 WITA) & Resepsi Pernikahan (12.30 WITA - Selesai) di Kediaman Mempelai Perempuan.',
    location: 'Lingk. Taduang Kel. Lalampanua, Kec. Pamboang',
    googleUrl:
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=The+Wedding+of+Putra+%26+Putri&dates=20261219T020000Z/20261219T090000Z&details=Akad+Nikah+dan+Resepsi+Pernikahan+Putra+%26+Putri&location=Lingk.+Taduang+Kel.+Lalampanua,+Kec.+Pamboang',
  },

  gallery: [
    {
      id: 'gal-1',
      src: '/src/assets/images/prewedding_gallery_sunlight_1795768405892.jpg',
      alt: 'Putra dan Putri di taman bermandikan cahaya pagi',
      caption: 'Cahaya Pagi',
      tall: true,
    },
    {
      id: 'gal-2',
      src: '/src/assets/images/prewedding_blue_curtain_1795768404079.jpg',
      alt: 'Putra dan Putri berpegangan tangan di depan tirai putih',
      caption: 'Senyum Kebahagiaan',
      tall: false,
    },
    {
      id: 'gal-3',
      src: '/src/assets/images/prewedding_bride_blue_1795768405871.jpg',
      alt: 'Potret Putri dengan buket bunga putih',
      caption: 'Putri Pratiwi',
      tall: true,
    },
    {
      id: 'gal-4',
      src: '/src/assets/images/prewedding_groom_blue_1795768405117.jpg',
      alt: 'Potret Putra dengan senyum hangat',
      caption: 'Putra Setiawan',
      tall: false,
    },
  ] satisfies GalleryPhoto[],

  loveStory: [
    {
      title: 'Pertemuan Pertama',
      date: '12 April 2019',
      description:
        'Berawal dari pertemuan sederhana di lingkungan kampus, percakapan singkat sore itu perlahan menjadi awal mula kisah yang tidak pernah kami duga sebelumnya.',
    },
    {
      title: 'Menjalin Kasih & Lamaran',
      date: '05 Mei 2024',
      description:
        'Setelah melewati berbagai perjalanan dan saling menguatkan dalam doa, kedua keluarga dipertemukan dalam suasana hangat untuk mengikat niat suci menuju pernikahan.',
    },
    {
      title: 'Menikah',
      date: '19 Desember 2026',
      description:
        'Dengan memohon rahmat dan ridho Allah SWT, kami siap melangkah bersama menuju babak baru kehidupan untuk membangun keluarga yang sakinah, mawaddah, dan warahmah.',
    },
  ] satisfies LoveStoryMilestone[],

  giftAccounts: [
    {
      id: 'bca',
      bankName: 'Bank Central Asia (BCA)',
      accountNumber: '5420881920',
      accountHolder: 'Putra Setiawan',
    },
    {
      id: 'mandiri',
      bankName: 'Bank Mandiri',
      accountNumber: '1260009481203',
      accountHolder: 'Putri Pratiwi',
    },
  ] satisfies GiftAccount[],

  physicalGiftAddress: {
    recipient: 'Putri Pratiwi / Putra Setiawan',
    address: 'Lingk. Taduang Kel. Lalampanua, Kec. Pamboang',
  },

  initialWishes: [
    {
      id: 'wish-1',
      initials: 'JO',
      name: 'Johan',
      attendance: 'Tidak Hadir',
      message: 'Forever in love, Happy wedding !',
      createdAt: '10 bulan, 3 minggu yang lalu',
    },
    {
      id: 'wish-2',
      initials: 'KO',
      name: 'kondanganmu12',
      attendance: 'Hadir',
      message:
        'Warmest congratulations on your marriage. May your union be blessed with harmony, mutual respect, and unwavering love.',
      createdAt: '10 bulan, 3 minggu yang lalu',
    },
  ] satisfies GuestWish[],

  closing: {
    message:
      'Suatu kebahagiaan & kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i, berkenan hadir dan memberikan do’a restu kepada kami.',
    label: 'Kami Yang Berbahagia,',
  },
};
