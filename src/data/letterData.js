/**
 * ============================================================================
 * AŞK & TEŞEKKÜR MEKTUBU — MERKEZİ İÇERİK VE AYAR DOSYASI (letterData.js)
 * ============================================================================
 *
 * Web sitesindeki tüm metinleri, fotoğrafları, videoları ve arka plan müziklerini
 * tek bir yerden kolayca değiştirebilmeniz için tüm içerik burada toplanmıştır.
 *
 * NASIL DÜZENLENİR?
 * 1. Müzik Değiştirme:
 *    - İlk MP3 dosyanızı `public/audio/sarkimiz.mp3`, ikinci bölüm müziğinizi ise
 *      `public/audio/sarkimiz2.mp3` olarak `public/audio/` klasörüne atabilirsiniz.
 *
 * 2. Fotoğraf ve Video Değiştirme:
 *    - Fotoğraflarınızı `public/photos/` klasörüne, videolarınızı `public/videos/`
 *      klasörüne atıp aşağıdaki `url` alanlarından değiştirebilirsiniz.
 */

export const letterData = {
  // --------------------------------------------------------------------------
  // 1. ARKA PLAN MÜZİĞİ AYARLARI (İLK BÖLÜM)
  // --------------------------------------------------------------------------
  musicUrl: '/audio/sarkimiz.mp3',
  music: {
    title: 'İyi Geceler Öpücüğü',
    artist: 'No.1',
    coverUrl:
      '/photos/no1.jpg',
    targetVolume: 0.75, // Başlangıçta ulaşacağı ses seviyesi (0.0 - 1.0 arası)
    fadeInSeconds: 2.8, // "Mektubu Aç" butonuna basıldığında sesin yükselme süresi (saniye)
  },

  // --------------------------------------------------------------------------
  // 2. GİRİŞ / KARŞILAMA EKRANI (SPLASH SCREEN)
  // --------------------------------------------------------------------------
  intro: {
    editionTag: 'Canım İstedi Yaptım • BEBİSİME ÖZEL',
    message: 'sey bişeyler denedim de eheehehhehe..',
    subtext: 'Müzik çalcaakkk dikkat ett.',
    buttonText: 'Tıkla Tıkla Tıklaaa',
  },

  // --------------------------------------------------------------------------
  // 3. MEKTUP BAŞLIĞI & ÜST BİLGİLER
  // --------------------------------------------------------------------------
  edition: 'Bir mayıs günüydü... — BOŞ YAPCAM HEHEE',
  date: '6 Mayıs 2026',
  location: 'instagram',
  title: 'Lol oynayak mı',
  subtitle:
    'Tanıştık.. Bugünün benim için bu kadar özel bir güne dönüşeceğini asla tahmin edemezdim, ve erkek değilmişsin... (yes be)',

  // --------------------------------------------------------------------------
  // 4. MEKTUP PARAGRAFLARI
  // (Paragraflar arasına aşağıdaki `photos` dizisindeki fotoğraflar otomatik serpiştirilir)
  // --------------------------------------------------------------------------
  paragraphs: [
    'O günlerde hiç senin gibi güzel, mükemmel biriyle tanışmayı beklemiyodum. İlk tanıştığımda erkek sanıyodum, kızım dediğinde hiç inanasım gelmemişti asgrasfahf. Gerçi erkek olsan da senin için gay olurdum yüksek ihtimalle.',

    'Ama daha ilk günde hissetmiştim yakınlaşacağımızı, sende hissetmiştin gerçi belli ki. İlk günlerde hep gruplarda konuşuyoduk, hani derler ya, ilk görüşte aşk.. Ha işte ben ilk görüşte aşık olmadım çünkü pp ne mi aşık olıyım dimi? Ama ilk görüntülü konuştuğumuz da var ya... Yine ilk görüşte aşık olmadım, çünkü görünüşe aşık olan dallllamalardan değilim. Tabii şu harika güzelliğine de tutuldum, Hayatımda gördüğüm en güzel insansın ne de olsa. Ama olaylar bu kadar hızlı ilerlemedi tabii.',

    'Hani dm den konuşmak sıkıcı falan ya hani hani.. Gruptan konuşuyoduk başta, sonra grup baydı gibi dimi. Dm den konuşmaya başladık gruplar sıkınca, iyiki başlamışız. Başta mesajlaşıyoduk sadece, sonra sesli konuşmaya başladık, sonrada görüntülü. Çok hızlı ilerledi gerçi la. O kadar hızlı yakınlaştık ki ben bile noldunu anlamadım. Nasılsa daha seni tanımıyoken her şeyim haline geldin, ki daha o zamanlar aşık bile sayılmazdım (ya da öyle sanıyodum).',

    'Şimdi ilk kez burda söylicem bunu. Mayısta tanıştık ve ben haziran sonlarına doğru sana aşık oldum. Farkında değildim gerçi. Ara sıra aklıma geliyodu senle olsak nasıl olurdu diye düşünceler, ama malum o sıra pek de "single" sayılmazdın. Sonra aylar boyunca içimde tuttum duygularımı, deli gibide kıskanıyodum seni bu arada. Farkına vardın bunun da, ne kadar çok olduğunu fark ettiğin sanmıyorum eheeheheehe. Sonra inanılmaz bişey yaşandı.. TEK KALDIN, tamam buna sevinmem pek hoş değildi ama istiyodum seni napabilirim. Sende garip bi şekilde bana umut veriyo gibiydin böyle görüntülüde dudağımdan öpüp falan hani. Ya da evlenelim diyerek. Ama hemen sonrasında bana kanka falan diyodun tüm umudum kayboluyodu. Ondan hiç ümitli değildim sana açılırken ya. Çevremdeki arkadaşlarım ne zaman açılcan falan diye soruyolardı (seni arkadaşım olarak tanıtmama rağmen). Galiba biraz belli oluyodu sana aşık olduğum. Bende artık kafamda netleştirmiştim açılcam diye ama ne zaman yapıcağımı bilmiyodum. 2 hafta falan bekledim kafamda bu düşünceyle ve sonunda 13 eylül pazar gününde okul açılmadan 1 gün önce o sözleri söyledim.. "sey ben sana asık oldum"... Sonra telefonu fırlatmıştım ama senin geri gel diye ısrarların sonucu geri gelip cevabını aldım. Olm evet dedin la, bildiğin evet dedin. O kadar garip hissettim ki, o kadar harika hissettim ki.. Çok aşıktım sana çünkü ve sende bana aşık olduğunu söyledin, inanılmaz.. Hiç beklemiyodum kabul etmeni ama ettin. Şimdiyse ilişkimizin 33.günü, ve ilk ayımıza özel sana böyle ufak bişey yapmak istedim. Çok seviyorum seni, hayatımın aşkısın, bebeğimsin, her şeyimsin. Muah.',
  ],

  // --------------------------------------------------------------------------
  // 5. FOTOĞRAF AKIŞI (Paragraflar Arasında Gösterilir)
  // --------------------------------------------------------------------------
  photos: [
    {
      url: '/photos/image1.png',
      caption: 'Görüntülü konuşurken çektiğim ilk ifşan (inanılmaz)...',
      date: '10 Haziran • Saat bilmiyorum..',
      alt: 'Napıyoruz bilmiyorum asfgeatrh',
    },
    {
      url: '/photos/image2.jpg',
      caption: 'Gözlük sana o kadar yakışıyo ki ilk gözlüklü halini gördüğümde en baştan aşık olmuştum sana..',
      date: 'Sözünü verdiğin gözlüklü fotoğrafff',
      alt: 'Seni yiyesim geliyo',
    },
    {
      url: '/photos/image3.jpg',
      caption: 'En son attığın fotoğraf, yine çok tatlısınnn. Kilo mu verdin ne?',
      date: 'Dudakların çookkk tatlıı',
      alt: 'yapisimmi dudaklarına heheehe',
    },
  ],

  // --------------------------------------------------------------------------
  // 6. EDİTORYAL ARA ALINTI (PULL QUOTE)
  // --------------------------------------------------------------------------
  pullQuote: {
    text: '“İlk görüşte aşk yalanlarının arasından çekip çıkarılandır gerçek aşk, başlangıcı zaman almalı ki sonsuza erişsin sevgin gibi.”',
    note: 'Tolstoyun sözü (ben yazdım)',
  },

  // --------------------------------------------------------------------------
  // 7. KAPANIŞ, İMZA & ORTAK TARİH
  // --------------------------------------------------------------------------
  closing: {
    gratitudeTitle: 'Her Şey İçin Teşekkür Ederim',
    compliment: 'Dünüm, bugünüm ve tüm geleceğimsin. Seni çok seviyorum.',
    signOff: 'Bitanem, bebeğim,',
    signature: 'Sana çok aşığım..',
    sharedDateLabel: 'Hikayemizin Başlangıcı & Sonsuzluk',
    sharedDate: 'Her Günümüz İlk Gün Gibi ♥',
    postScript:
      'Not: Bu şarkı ikimizin de favorisi olsada, asıl favorim senin ağızından çıkan her kelime~',
  },

  // --------------------------------------------------------------------------
  // 8. İKİNCİ BÖLÜM: "BİRAZ FAZLA MI KLİŞE OLDU DİYOSUN?" SÜRPRİZ ALANI
  // (Tuşa tıklandığında çalacak müzik, 2 video, 5 fotoğraf ve Atatürk Köşesi)
  // --------------------------------------------------------------------------
  secondPart: {
    promptText: 'biraz fazla mı klişe oldu diyosun?',
    buttonText: 'Tıkla Lan',

    // Tuşa basılınca çalacak 2. müzik (public/audio/ klasörüne atıp adını yazabilirsin)
    musicUrl: '/audio/sarkimiz2.mp3',
    fallbackMusicUrl: '/audio/sarkimiz.mp3', // sarkimiz2.mp3 henüz yoksa kesintisiz devam etmesi için
    music: {
      title: 'Böyle İyi',
      artist: 'No.1 • Tekrar...',
      coverUrl: '/photos/no12.jpg',
      targetVolume: 0.8,
      fadeInSeconds: 2.0,
    },

    sectionBadge: 'SENİ GÖRMEYE DOYAMADIM',
    sectionTitle: 'Çok Boş Yaptım, Biraz da Seni İzleyeliimmm',
    sectionSubtitle:
      'En beğendim fotoğrafların ve bi kaç video, hepsinde çok tatlısın tabii..',

    // 2 ADET VİDEO (Videolarını public/videos/ klasörüne video1.mp4 ve video2.mp4 olarak atabilirsin)
    videos: [
      {
        url: '/videos/video1.mp4',
        poster: '/photos/image4.png',
        caption: 'ALLAHIM BU VİDEONA HAYRANIM, O KADAR GÜZELSİN Kİ ♥',
        date: 'En beğendiğim videonn',
      },
      {
        url: '/videos/video2.mp4',
        poster: '/photos/image5.png',
        caption: 'BAAKKK YAPTIĞIMIZ İLK DUBLAJLARDAANNNN',
        date: 'İlk dublaj yaptığımız günn',
      },
    ],

    // 5 ADET FOTOĞRAF (Fotoğraflarını public/photos/ klasörüne atıp buradan yollarını değiştirebilirsin)
    photos: [
      {
        url: '/photos/image6.jpg',
        caption: 'YANAKLARIN ÇOK TATLIIII...',
        date: 'Yatarken de aşırı tatlısıınn',
        alt: 'Isırimmi',
      },
      {
        url: '/photos/image7.jpg',
        caption: 'En beğendim fotoğraflarından FAZLA GÜZELSİN ABİ YAA.',
        date: 'Ayyy bi şey oldum.. bilirsin hani...',
        alt: 'Öhöm',
      },
      {
        url: '/photos/image8.png',
        caption: 'BENİ SİKCEK GİBİ BAKION ÇOK İYİ AERDGAEDFSH...',
        date: 'keşke yapsan..',
        alt: 'AMAN ELİM KAYMIS',
      },
      {
        url: '/photos/image9.png',
        fallbackUrl: '/photos/image1.png',
        caption: 'Benide yesene öylee heehehehehe',
        date: 'Bide kırıntı kalmıs dudaklarında şapşalım yaaa',
        alt: 'YAPİSİMMİ DUDAGINA SİMDİ',
      },
      {
        url: '/photos/image10.png',
        fallbackUrl: '/photos/image2.jpg',
        caption: 'Bu tatlılık ne ya ne???',
        date: 'bayılıp kalıyım mı burda?',
        alt: 'heheehee',
      },
    ],

    // EN ALTTAKİ ATATÜRK KÖŞESİ
    ataturkCorner: {
      badge: 'SANA, BANA, BİZE BİRLİKTE BİR HAYAT VERDİN TEŞEKKÜRLER',
      name: 'Mustafa Kemal Atatürk',
      imageUrl: '/photos/ataturk.jpg',
      quote: 'geleceğimi, yani seni bana veren adam',
      years: '1881 — 193∞',
    },
  },
};

export default letterData;
