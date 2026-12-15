import type { WeddingEventInfo } from '../types/wedding';

export const WEDDING_DETAILS = {
  shortTitle: 'Maulana & Tri',
  coupleDisplayTitle: 'Maulana & Tri Wahyuni',
  eventDateIso: '2026-12-29T08:00:00+07:00',
  eventDateLabel: 'Selasa, 29 Desember 2026',
  regionLabel: 'Kabupaten Kediri, Jawa Timur',
  groom: {
    role: 'Mempelai Pria',
    fullName: 'Maulana Nabhan Arrafi, S.Kom.',
    nickname: 'Maulana',
    lineagePrefix: 'Putra dari',
    parents: 'Bpk. Abdul Malik & Ibu. Hairul Umroh, S.pd.I.',
  },
  bride: {
    role: 'Mempelai Wanita',
    fullName: 'Tri Wahyuni',
    nickname: 'Tri Wahyuni',
    lineagePrefix: 'Putri dari',
    parents: 'Bpk. Samsuri (Alm) & Ibu. Semiatun',
  },
  photos: {
    hero: {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.53.14_5f39be9d.jpeg',
      alt: 'Potret studio Maulana Nabhan Arrafi dan Tri Wahyuni dalam busana bernuansa hitam dan putih',
      caption: 'Maulana & Tri Wahyuni · Potret Studio',
    },
    secondary: {
      src: '/assets/aistudio/IMG_20260111_105859.jpg_8dcc8ff2.jpeg',
      alt: 'Potret Maulana Nabhan Arrafi dan Tri Wahyuni di depan lengkungan bunga putih dan bangunan bernuansa Jawa',
      caption: 'Potret Kebersamaan · 2026',
    },
    third: {
      src: '/assets/aistudio/IMG_20260111_105853.jpg_d5397edf.jpeg',
      alt: 'Maulana Nabhan Arrafi mengenakan kemeja batik hitam putih bersama Tri Wahyuni mengenakan busana putih dan hijab krem',
      caption: 'Menuju Hari Bahagia · Desember 2026',
    },
  },
  events: [
    {
      id: 'akad',
      indexLabel: '01.',
      title: 'Akad Nikah',
      dayDate: 'Selasa, 29 Desember 2026',
      venueName: 'Musholla Baiturrohman',
      address: 'Dsn. Pleringan, Ds. Krenceng, Kec. Kepung, Kab. Kediri',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Musholla+Baiturrohman+Dsn+Pleringan+Ds+Krenceng+Kepung+Kediri',
      notes: 'Prosesi sakral ijab kabul memohon keberkahan dan ridho Allah SWT.',
    },
    {
      id: 'resepsi',
      indexLabel: '02.',
      title: 'Resepsi Pernikahan',
      dayDate: 'Selasa, 29 Desember 2026',
      venueName: 'Lesehan Sribu Asri',
      address: 'Jalan Brantas No. 1, Buluampal, Bendo, Kec. Pare, Kab. Kediri',
      mapsUrl: 'https://maps.app.goo.gl/ymmEvSMXaUmhVT8S7?g_st=aw',
      notes: 'Ramah tamah serta doa restu bersama keluarga, sahabat, dan tamu undangan.',
    },
  ] satisfies WeddingEventInfo[],
  giftAccounts: [
    {
      id: 'bca',
      bankName: 'Bank BCA',
      accountNumber: '2180706154',
      accountHolder: 'MAULANA NABHAN ARRAFI',
    },
    {
      id: 'bri',
      bankName: 'Bank BRI',
      accountNumber: '0007 0108 1268 502',
      accountHolder: 'MAULANA NABHAN ARRAFI',
    },
  ],
  whatsappNumber: '6285156016392',
  music: {
    youtubeId: 's6H6ffS6zJI',
    youtubeUrl: 'https://youtu.be/s6H6ffS6zJI?si=CKrH4SbDCCnaH7Oo',
    title: 'Musik Latar Undangan',
  },
};
