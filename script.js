window.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const hasGSAP = typeof window.gsap !== 'undefined';
  if (hasGSAP && typeof window.ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ----------------------------------------------------------
     1. MUSIC PLAYER WITH SMOOTH FADE-IN
     ---------------------------------------------------------- */
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  let isPlaying = false;
  let userPausedManually = false;
  let bookOpened = false;
  let fadeRaf = null;

  function stopAudio() {
    cancelAnimationFrame(fadeRaf);
    if (audio) {
      audio.pause();
    }
    isPlaying = false;
    musicBtn.classList.remove('playing');
  }

  function fadeAudioIn(targetVol = 0.45, durationMs = 2000) {
    if (!audio || document.hidden) return;
    cancelAnimationFrame(fadeRaf);
    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        if (document.hidden) {
          stopAudio();
          return;
        }
        isPlaying = true;
        musicBtn.classList.add('playing');
        const start = performance.now();
        function step(now) {
          if (document.hidden) {
            stopAudio();
            return;
          }
          const progress = Math.min((now - start) / durationMs, 1);
          audio.volume = progress * targetVol;
          if (progress < 1) fadeRaf = requestAnimationFrame(step);
        }
        fadeRaf = requestAnimationFrame(step);
      }).catch(() => {
        isPlaying = false;
        musicBtn.classList.remove('playing');
        /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
    }
  }

  musicBtn.addEventListener('click', () => {
    if (!audio) return;
    if (isPlaying) {
      userPausedManually = true;
      stopAudio();
    } else {
      userPausedManually = false;
      fadeAudioIn(0.45, 900);
    }
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAudio();
    } else if (bookOpened && !userPausedManually && !isPlaying) {
      fadeAudioIn(0.45, 900);
    }
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  window.addEventListener('pagehide', stopAudio);
  window.addEventListener('beforeunload', stopAudio);

  /* ----------------------------------------------------------
     2. GPU-ACCELERATED FALLING PETALS & CELEBRATION CONFETTI
     ---------------------------------------------------------- */
  const petalsCanvas = document.getElementById('petals-canvas');
  const pCtx = petalsCanvas.getContext('2d');
  let petals = [];
  let petalRaf = null;

  function resizePetalsCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    petalsCanvas.width = window.innerWidth * dpr;
    petalsCanvas.height = window.innerHeight * dpr;
    pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizePetalsCanvas();
  window.addEventListener('resize', resizePetalsCanvas);

  const PETAL_COLORS = ['#9E2A3B', '#D94F6D', '#F59E0B', '#FBBF24', '#F8E8EC', '#D4AF37'];

  function spawnPetals(count, burst = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
      petals.push({
        x: burst ? w * 0.5 + (Math.random() - 0.5) * w * 0.55 : Math.random() * w,
        y: burst ? h * 0.35 + (Math.random() - 0.5) * 80 : -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * (burst ? 5.5 : 1.4),
        vy: burst ? (Math.random() * -4.5 + 1.5) : (1.5 + Math.random() * 2.2),
        size: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        alpha: 0.9,
        gravity: burst ? 0.08 : 0.015
        /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
    }
    if (!petalRaf) animatePetals();
  }

  function animatePetals() {
    pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const h = window.innerHeight;
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.vy += p.gravity;
      p.x += p.vx + Math.sin(p.y * 0.02) * 0.45;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > h - 80) p.alpha -= 0.025;
      if (p.y > h + 30 || p.alpha <= 0) {
        petals.splice(i, 1);
        continue;
      }
      pCtx.save();
      pCtx.globalAlpha = Math.max(0, p.alpha);
      pCtx.translate(p.x, p.y);
      pCtx.rotate(p.rot);
      pCtx.fillStyle = p.color;
      pCtx.beginPath();
      pCtx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.restore();
    }
    if (petals.length > 0) {
      petalRaf = requestAnimationFrame(animatePetals);
    } else {
      petalRaf = null;
      pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ----------------------------------------------------------
     3. PAGE 1: 3D BOOK OPENING (GSAP-ENHANCED)
     ---------------------------------------------------------- */
  const pageBook = document.getElementById('page-book');
  const bookStage = document.getElementById('book-stage');
  const bookWrapper = document.getElementById('book-wrapper');
  const bookCover = document.getElementById('book-cover');
  const floatingNav = document.getElementById('floating-nav');

  // Gentle idle float on closed book
  let idleTween = null;
  if (hasGSAP) {
    idleTween = gsap.to(bookWrapper, {
      y: -7,
      rotateX: 2,
      duration: 2.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
      /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  }

  function revealInvitationCard() {
    if (hasGSAP) {
      gsap.fromTo('.invite-stagger',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: 'power3.out', clearProps: 'transform' }
      );
    }
  }

  function openBook() {
    if (bookOpened) return;
    bookOpened = true;
    if (idleTween) idleTween.kill();

    spawnPetals(52, false);
    fadeAudioIn(0.45, 2200);
    musicBtn.classList.add('visible');
    if (floatingNav) floatingNav.classList.add('visible');

    if (hasGSAP) {
      const tl = gsap.timeline({
        onComplete: () => {
          pageBook.classList.add('dismissed');
          document.body.classList.remove('book-locked');
          if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
          revealInvitationCard();
        }
        /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
      tl.to(bookWrapper, { y: 0, rotateX: 0, duration: 0.25, ease: 'power2.out' })
        .to(bookCover, { rotateY: -158, duration: 1.15, ease: 'power3.inOut' }, 0.05)
        .to(pageBook, { opacity: 0, scale: 1.05, duration: 0.75, ease: 'power2.inOut' }, 0.95);
    } else {
      bookCover.style.transition = 'transform 1.15s ease';
      bookCover.style.transform = 'rotateY(-158deg)';
      setTimeout(() => {
        pageBook.classList.add('dismissed');
        document.body.classList.remove('book-locked');
      }, 1200);
    }
  }

  bookStage.addEventListener('click', openBook);
  bookStage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openBook();
    }
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  // Active Floating Nav Link Highlighting on Scroll
  if (floatingNav && 'IntersectionObserver' in window) {
    const navLinks = Array.from(floatingNav.querySelectorAll('.nav-link'));
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('data-section') === id);
            /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
        }
        /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
    }, { rootMargin: '-35% 0px -50% 0px', threshold: 0.01   /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

    ['page-invitation', 'page-scroll', 'page-functions', 'page-gallery', 'page-venue'].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObserver.observe(sec);
      /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  }

  /* ----------------------------------------------------------
     4. GSAP SCROLLTRIGGER REVEALS (PAGES 3 - 8)
     ---------------------------------------------------------- */
  if (hasGSAP && typeof ScrollTrigger !== 'undefined') {
    gsap.utils.toArray('.gsap-reveal').forEach((el) => {
      gsap.fromTo(el,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true
          }
        }
      );
      /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  }

  /* ----------------------------------------------------------
     5. PAGE 3: INTERACTIVE SAVE THE DATE SCROLL + COUNTDOWN + ICS
     ---------------------------------------------------------- */
  const royalScroll = document.getElementById('royal-scroll');
  const scrollParchment = document.getElementById('scroll-parchment');
  const scrollRevealed = document.getElementById('scroll-revealed');
  const tasselTrigger = document.getElementById('tassel-trigger');
  let scrollUnrolled = false;
  let dragStartY = null;

  function unrollScroll() {
    if (scrollUnrolled) return;
    scrollUnrolled = true;
    royalScroll.classList.add('unrolled');
    spawnPetals(46, true);

    if (hasGSAP) {
      const tl = gsap.timeline();
      tl.to(scrollParchment, {
        maxHeight: 920,
        paddingTop: 32,
        paddingBottom: 32,
        duration: 1.05,
        ease: 'power3.out'
      })
      .to(scrollRevealed, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out'
      }, 0.35);
    } else {
      scrollParchment.style.maxHeight = '920px';
      scrollParchment.style.padding = '32px 20px';
      scrollRevealed.style.opacity = '1';
      scrollRevealed.style.transform = 'translateY(0)';
    }
  }

  tasselTrigger.addEventListener('click', unrollScroll);
  tasselTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      unrollScroll();
    }
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  tasselTrigger.addEventListener('pointerdown', (e) => { dragStartY = e.clientY;   /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  window.addEventListener('pointermove', (e) => {
    if (dragStartY === null || scrollUnrolled) return;
    if (e.clientY - dragStartY > 18) {
      unrollScroll();
      dragStartY = null;
    }
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  window.addEventListener('pointerup', () => { dragStartY = null;   /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  // Countdown to Jan 27, 2027 12:34:00 IST (+05:30)
  const targetTime = new Date('2027-01-27T12:34:00+05:30').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const ringDays = document.getElementById('cd-ring-days');
  const ringHours = document.getElementById('cd-ring-hours');
  const ringMins = document.getElementById('cd-ring-mins');
  const ringSecs = document.getElementById('cd-ring-secs');
  const RING_CIRC = 2 * Math.PI * 42; // 263.8937

  function setRingProgress(el, value, max) {
    if (!el) return;
    const ratio = Math.min(1, Math.max(0, value / max));
    el.style.strokeDashoffset = (RING_CIRC * (1 - ratio)).toFixed(2);
  }

  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    cdDays.textContent = String(d).padStart(2, '0');
    cdHours.textContent = String(h).padStart(2, '0');
    cdMins.textContent = String(m).padStart(2, '0');
    cdSecs.textContent = String(s).padStart(2, '0');

    setRingProgress(ringDays, d, 365);
    setRingProgress(ringHours, h, 24);
    setRingProgress(ringMins, m, 60);
    setRingProgress(ringSecs, s, 60);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  document.getElementById('btn-download-ics').addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Shubham and Mrunal Wedding//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:shubham-mrunal-20270127@wedding',
      'DTSTAMP:20261216T120000Z',
      'DTSTART:20270127T070400Z',
      'DTEND:20270127T113000Z',
      'SUMMARY:Shubham & Mrunal Wedding (Shubh Vivah)',
      'DESCRIPTION:Shubh Vivah of Shubham Avadhut Kulkarni & Mrunal Mahesh Kumbhojkar. Shubh Muhurat at 12:34 PM IST.',
      'LOCATION:Shubhankaroti Mangal Karyalaya\\, Gat No. 5\\, Tilawani\\, Ichalkaranji Road\\, Dist. Kolhapur\\, Maharashtra',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8'   /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Shubham-Mrunal-Wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Calendar invite downloaded!');
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  /* ----------------------------------------------------------
     6. PAGE 4: 3D SWIPEABLE FUNCTIONS CAROUSEL (GSAP + POINTER)
     ---------------------------------------------------------- */
  const fnCards = Array.from(document.querySelectorAll('#fn-stage .fn-card'));
  const fnDotsWrap = document.getElementById('fn-dots');
  const fnTabBtns = Array.from(document.querySelectorAll('#fn-tabs .fn-tab-btn'));
  let fnIndex = 0;

  fnTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-fn-index'));
      if (!Number.isNaN(idx)) setFnIndex(idx);
      /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  fnCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to function ' + (i + 1));
    dot.addEventListener('click', () => setFnIndex(i));
    fnDotsWrap.appendChild(dot);
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  function layoutFnCards(immediate = false) {
    const total = fnCards.length;
    const prevIdx = (fnIndex - 1 + total) % total;
    const nextIdx = (fnIndex + 1) % total;
    const spread = window.innerWidth >= 1200 ? 48 : window.innerWidth >= 768 ? 28 : 13;

    fnCards.forEach((card, i) => {
      card.classList.toggle('active', i === fnIndex);
      let props;
      if (i === fnIndex) {
        props = { xPercent: 0, z: 0, scale: 1, rotateY: 0, opacity: 1, zIndex: 3 };
      } else if (i === prevIdx) {
        props = { xPercent: -spread, z: -90, scale: 0.88, rotateY: 10, opacity: 0.48, zIndex: 2 };
      } else if (i === nextIdx) {
        props = { xPercent: spread, z: -90, scale: 0.88, rotateY: -10, opacity: 0.48, zIndex: 2 };
      } else {
        props = { xPercent: 0, z: -180, scale: 0.76, rotateY: 0, opacity: 0, zIndex: 1 };
      }

      if (hasGSAP) {
        gsap.to(card, { ...props, duration: immediate ? 0 : 0.55, ease: 'power3.out'   /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
      } else {
        card.style.opacity = props.opacity;
        card.style.zIndex = props.zIndex;
        card.style.transform = `translate3d(${props.xPercent}%, 0, ${props.z}px) scale(${props.scale}) rotateY(${props.rotateY}deg)`;
      }
      /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

    Array.from(fnDotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle('active', i === fnIndex);
      /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

    fnTabBtns.forEach((btn, i) => {
      const isActive = i === fnIndex;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  }

  function setFnIndex(nextIdx) {
    fnIndex = (nextIdx + fnCards.length) % fnCards.length;
    layoutFnCards(false);
  }

  layoutFnCards(true);
  window.addEventListener('resize', () => layoutFnCards(true));
  document.getElementById('fn-prev').addEventListener('click', () => setFnIndex(fnIndex - 1));
  document.getElementById('fn-next').addEventListener('click', () => setFnIndex(fnIndex + 1));

  // Unified Pointer/Touch swipe for Functions
  let fnPointerX = null;
  const fnCarousel = document.getElementById('fn-carousel');
  fnCarousel.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    fnPointerX = e.clientX;
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  fnCarousel.addEventListener('pointerup', (e) => {
    if (fnPointerX === null) return;
    const dx = e.clientX - fnPointerX;
    if (Math.abs(dx) > 36) setFnIndex(dx < 0 ? fnIndex + 1 : fnIndex - 1);
    fnPointerX = null;
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  fnCarousel.addEventListener('pointercancel', () => { fnPointerX = null;   /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  /* ----------------------------------------------------------
     7. PAGE 5: OUR STORY PHOTO GALLERY (GSAP + POINTER)
     ---------------------------------------------------------- */
  const galTrack = document.getElementById('gallery-track');
  const galSlides = Array.from(galTrack.children);
  const galDotsWrap = document.getElementById('gal-dots');
  let galIndex = 0;

  galSlides.forEach((slide) => {
    const img = slide.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        slide.classList.add('img-missing');
        /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
    }
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  galSlides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'View photo ' + (i + 1));
    dot.addEventListener('click', () => setGalIndex(i));
    galDotsWrap.appendChild(dot);
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});

  function setGalIndex(nextIdx) {
    galIndex = (nextIdx + galSlides.length) % galSlides.length;
    if (hasGSAP) {
      gsap.to(galTrack, { xPercent: -(galIndex * 100), duration: 0.6, ease: 'power3.out'   /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
    } else {
      galTrack.style.transition = 'transform 0.55s ease';
      galTrack.style.transform = `translate3d(-${galIndex * 100}%, 0, 0)`;
    }
    Array.from(galDotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle('active', i === galIndex);
      /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}
});
  }
  /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
      closing_headline: 'WE CAN’T WAIT TO CELEBRATE WITH YOU!',
      closing_thankyou: 'With heartfelt gratitude for your love, laughter, and blessings as we begin our forever together.',
      closing_couple: 'Shubham & Mrunal',
      closing_families: 'Kulkarni & Kumbhojkar Families',
      closing_date: '27th January 2027 • Tilawani, Kolhapur'
    },
    mr: {
      nav_invite: 'निमंत्रण',
      nav_date: 'मुहूर्त',
      nav_functions: 'सोहळे',
      nav_story: 'आठवणी',
      nav_venue: 'स्थळ',
      nav_directions: 'दिशा',
      book_inner_shubh: 'शुभ विवाह',
      book_inner_names: 'शुभम्<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">आणि</span><br />मृणाल',
      book_inner_date: 'बुधवार, २७ जानेवारी २०२७',
      book_subtitle: 'शाही विवाह निमंत्रण',
      book_names: 'शुभम्<span class="amp">आणि</span>मृणाल',
      book_date: '२७ • ०१ • २०२७',
      book_place: 'कोल्हापूर • महाराष्ट्र',
      book_tap: 'निमंत्रण उघडण्यासाठी पुस्तकावर टॅप करा',
      ch_1: '१ · शुभ निमंत्रण',
      together: 'सहकुटुंब सहपरिवार स्नेहपूर्वक निमंत्रण',
      groom_name: 'चि. शुभम् अवधूत कुलकर्णी',
      groom_parents: '<strong>सौ. श्रद्धा आणि श्री. अवधूत बापूराव कुलकर्णी</strong> यांचे चिरंजीव<br />(कै. श्री. बापू हरी कुलकर्णी आणि श्रीमती वंदना बापूराव कुलकर्णी, कोल्हापूर यांचे नातू)',
      bride_name: 'चि. सौ. कां. मृणाल महेश कुंभोजकर',
      bride_parents: '<strong>सौ. उमा आणि श्री. महेश रामेश्वर कुंभोजकर</strong> (इचलकरंजी) यांची कन्या',
      scroll_explore: 'पुढे पाहण्यासाठी स्क्रोल करा',
      ch_2: '२ · शुभ मुहूर्त',
      kicker_date: 'तारीख जतन करा',
      title_date: 'मंगलमय विवाह मुहूर्त',
      scroll_closed: 'आत एक मंगलमय निमंत्रण आहे…',
      save_date_main: 'बुधवार, २७ जानेवारी २०२७',
      save_date_panchang: 'मिती पौष कृष्ण ६, शके १९४८',
      muhurat_pill: 'शुभ मुहूर्त: दुपारी १२ वा. ३४ मि.',
      cd_days: 'दिवस',
      cd_hours: 'तास',
      cd_mins: 'मिनिटे',
      cd_secs: 'सेकंद',
      btn_ics: 'कॅलेंडरमध्ये जतन करा (.ics)',
      btn_gcal: 'गुगल कॅलेंडर',
      tassel_cue: 'गोंडा ओढा किंवा टॅप करा',
      ch_3: '३ · विवाह सोहळे',
      kicker_fn: 'मंगल सोहळे',
      title_fn: 'विवाह कार्यक्रम',
      tab_sangeet: 'संगीत',
      tab_vidhi: 'विधी',
      tab_muhurt: 'मुहूर्त',
      lbl_date: 'वार आणि दिनांक',
      lbl_time: 'वेळ',
      lbl_venue: 'स्थळ',
      lbl_dress: 'पेहराव',
      fn1_title: 'संगीत',
      fn1_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn1_time: 'सायंकाळी ७:०० वाजल्यापासून',
      fn1_venue: 'शुभंकरोती मंगल कार्यालय, तिळवणी',
      fn1_dress: 'पारंपरिक एथनिक / इंडो-वेस्टर्न',
      fn1_theme: 'थीम: पाचू हिरवा आणि सोनेरी',
      fn2_title: 'विधी',
      fn2_date: 'मंगळवार, २६ जानेवारी २०२७',
      fn2_time: 'सकाळी १०:३० वाजल्यापासून',
      fn2_venue: 'शुभंकरोती लॉन्स, तिळवणी',
      fn2_dress: 'पारंपरिक पिवळा आणि झेंडू केशरी',
      fn2_theme: 'थीम: पिवळा आणि केशरी',
      fn3_title: 'मुहूर्त',
      fn3_date: 'बुधवार, २७ जानेवारी २०२७',
      fn3_time: 'वरात सकाळी ११:०० वा. • शुभ मुहूर्त दुपारी १२:३४ वा.',
      fn3_venue: 'शुभंकरोती मंगल कार्यालय, मल्टीपर्पज हॉल',
      fn3_dress: 'पारंपरिक महाराष्ट्रीयन (फेटा आणि पैठणी)',
      fn3_theme: 'थीम: राजेशाही मरून, आयव्हरी आणि सोनेरी',
      ch_4: '४ · आमची गोष्ट',
      kicker_story: 'अनमोल क्षण',
      title_story: 'आमचा प्रवास',
      cap_1: '“दोन मने, एक वचन आणि आयुष्यभराची साथ.”',
      cap_2: '“प्रत्येक हास्यात आम्हाला आमचे कायमचे सुख सापडले.”',
      cap_3: '“आशीर्वादांनी भरलेल्या नव्या प्रवासाकडे हातात हात घालून वाटचाल.”',
      cap_4: '“नशिबाने जुळलेली गाठ आणि कुटुंबीयांच्या आशीर्वादाची साक्ष.”',
      cap_5: '“शुभ विवाहाच्या मंगल क्षणाची आतुरतेने प्रतीक्षा — २७.०१.२०२७.”',
      ch_5: '५ · शुभाशीर्वाद',
      kicker_blessings: 'स्नेहपूर्ण निमंत्रण',
      blessings_en: '“आपली स्नेहपूर्ण उपस्थिती हाच आमच्यासाठी मोलाचा आशीर्वाद आहे.”',
      family_closing: 'आपले स्नेही,<br /><strong>सौ. श्रद्धा अवधूत कुलकर्णी</strong>, <strong>श्री. अवधूत बापूराव कुलकर्णी</strong>, <strong>श्रीमती वंदना बापूराव कुलकर्णी</strong>,<br />आणि समस्त <strong>कुलकर्णी, जामदार, पाध्ये, दीक्षित व कोतेकर</strong> परिवार.',
      ch_6: '६ · विवाह स्थळ',
      kicker_venue: 'स्थळ आणि दिशा',
      title_venue: 'मंगल कार्यालय',
      venue_name: 'शुभंकरोती मंगल कार्यालय',
      venue_hall: 'मल्टीपर्पज हॉल (दांडगे बंधू)',
      venue_addr: 'गट क्र. ५, ऑटो असेंब्लीज जवळ, लक्ष्मी इंडस्ट्रियल इस्टेट रोड, तिळवणी, इचलकरंजी रोड, जि. कोल्हापूर, महाराष्ट्र',
      map_badge: 'गुगल मॅप्स उघडण्यासाठी टॅप करा',
      btn_directions: 'दिशा पहा',
      btn_copy: 'पत्ता कॉपी करा',
      closing_headline: 'तुमच्यासोबत हा आनंदोत्सव साजरा करण्याची आम्ही आतुरतेने वाट पाहत आहोत!',
      closing_thankyou: 'आमच्या नवजीवनाच्या सुरुवातीस आपले प्रेम, सदिच्छा आणि आशीर्वाद दिल्याबद्दल मनःपूर्वक धन्यवाद.',
      closing_couple: 'शुभम् आणि मृणाल',
      closing_families: 'कुलकर्णी आणि कुंभोजकर परिवार',
      closing_date: '२७ जानेवारी २०२७ • तिळवणी, कोल्हापूर'
    }
  };

  const langBtns = Array.from(document.querySelectorAll('#lang-toggle .lang-btn'));

  function setLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (e) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
      showToast(lang === 'mr' ? 'भाषा: मराठी' : 'Language: English');
    });
  });

  try {
    const savedLang = localStorage.getItem('wedding_lang');
    if (savedLang && I18N[savedLang]) {
      setLanguage(savedLang);
    }
  } catch (e) {}

  document.getElementById('gal-prev').addEventListener('click', () => setGalIndex(galIndex - 1));
  document.getElementById('gal-next').addEventListener('click', () => setGalIndex(galIndex + 1));

  let galPointerX = null;
  const galShell = document.getElementById('gallery-shell');
  galShell.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    galPointerX = e.clientX;
    /* ----------------------------------------------------------
     10. BILINGUAL SUPPORT (ENGLISH & MARATHI)
     ---------------------------------------------------------- */
  const I18N = {
    en: {
      nav_invite: 'Invitation',
      nav_date: 'Date',
      nav_functions: 'Functions',
      nav_story: 'Story',
      nav_venue: 'Venue',
      nav_directions: 'Directions',
      book_inner_shubh: 'Shubh Vivah',
      book_inner_names: 'Shubham<br /><span style="font-style: italic; font-size: 1.15rem; color: var(--gold-dark);">&amp;</span><br />Mrunal',
      book_inner_date: 'Wednesday, 27th January 2027',
      book_subtitle: 'Royal Wedding Invitation',
      book_names: 'Shubham<span class="amp">&amp;</span>Mrunal',
      book_date: '27 • 01 • 2027',
      book_place: 'Kolhapur • Maharashtra',
      book_tap: 'Tap the Book to Open',
      ch_1: 'I · The Invitation',
      together: 'Together with Their Families',
      groom_name: 'Shubham Avadhut Kulkarni',
      groom_parents: 'Son of <strong>Sau. Shraddha &amp; Shri. Avadhut Bapurao Kulkarni</strong><br />(Grandson of Late Shri. Bapu Hari Kulkarni &amp; Smt. Vandana Bapurao Kulkarni, Kolhapur)',
      bride_name: 'Mrunal Mahesh Kumbhojkar',
      bride_parents: 'Daughter of <strong>Sau. Uma &amp; Shri. Mahesh Rameshwar Kumbhojkar</strong> (Ichalkaranji)',
      scroll_explore: 'Scroll to Explore',
      ch_2: 'II · Save The Date',
      kicker_date: 'Save The Date',
      title_date: 'The Auspicious Muhurat',
      scroll_closed: 'A Royal Announcement Awaits Inside…',
      save_date_main: 'Wednesday, 27th January 2027',
      save_date_panchang: 'Miti Paush Krishna 6, Shake 1948',
      muhurat_pill: 'Muhurat: 12:34 PM (दुपारी १२ वा. ३४ मि.)',
      cd_days: 'Days',
      cd_hours: 'Hours',
      cd_mins: 'Minutes',
      cd_secs: 'Seconds',
      btn_ics: 'Add to Calendar (.ics)',
      btn_gcal: 'Google Calendar',
      tassel_cue: 'Pull or Tap the Tassel',
      ch_3: 'III · Celebrations',
      kicker_fn: 'Celebrations',
      title_fn: 'Wedding Functions',
      tab_sangeet: 'Sangeet',
      tab_vidhi: 'Vidhi',
      tab_muhurt: 'Muhurt',
      lbl_date: 'Day & Date',
      lbl_time: 'Time',
      lbl_venue: 'Venue',
      lbl_dress: 'Dress Code',
      fn1_title: 'Sangeet',
      fn1_date: 'Tuesday, 26th January 2027',
      fn1_time: '7:00 PM onwards',
      fn1_venue: 'Shubhankaroti Mangal Karyalaya, Tilawani',
      fn1_dress: 'Festive Ethnic / Indo-Western',
      fn1_theme: 'Theme: Emerald Green & Gold',
      fn2_title: 'Vidhi',
      fn2_date: 'Tuesday, 26th January 2027',
      fn2_time: '10:30 AM onwards',
      fn2_venue: 'Shubhankaroti Lawns, Tilawani',
      fn2_dress: 'Traditional Yellow & Marigold',
      fn2_theme: 'Theme: Yellow & Orange',
      fn3_title: 'Muhurt',
      fn3_date: 'Wednesday, 27th January 2027',
      fn3_time: 'Baraat at 11:00 AM • Muhurat at 12:34 PM',
      fn3_venue: 'Shubhankaroti Mangal Karyalaya, Multipurpose Hall',
      fn3_dress: 'Traditional Maharashtrian (Pheta & Paithani)',
      fn3_theme: 'Theme: Royal Maroon, Ivory & Gold',
      ch_4: 'IV · Our Story',
      kicker_story: 'Cherished Moments',
      title_story: 'Our Story',
      cap_1: '“Two hearts, one promise, and a lifetime of togetherness.”',
      cap_2: '“In every smile, we found our forever.”',
      cap_3: '“Walking hand in hand towards a blessed new beginning.”',
      cap_4: '“Written in the stars, sealed with our families’ blessings.”',
      cap_5: '“Counting down the days until we say I do — 27.01.2027.”',
      ch_5: 'V · Blessings',
      kicker_blessings: 'Heartfelt Blessings',
      blessings_en: '“Your presence is our greatest gift; kindly no gifts or bouquets.”',
      family_closing: 'With love and warm regards,<br /><strong>Sau. Shraddha Avadhut Kulkarni</strong>, <strong>Shri. Avadhut Bapurao Kulkarni</strong>, <strong>Smt. Vandana Bapurao Kulkarni</strong>,<br />and the entire <strong>Kulkarni, Jamdar, Padhye, Dixit, and Kotekar</strong> families.',
      ch_6: 'VI · The Venue',
      kicker_venue: 'Venue & Directions',
      title_venue: 'The Royal Venue',
      venue_name: 'Shubhankaroti Mangal Karyalaya',
      venue_hall: 'Multipurpose Hall (Dandage Bandhu)',
      venue_addr: 'Gat No. 5, Near Auto Assemblies, Laxmi Industrial Estate Road, Tilawani, Ichalkaranji Road, Dist. Kolhapur, Maharashtra',
      map_badge: 'Tap to Open Google Maps',
      btn_directions: 'Get Directions',
      btn_copy: 'Copy Address',
... [truncated for diff preview]