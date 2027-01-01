document.addEventListener('DOMContentLoaded', () => {
  const embeddedData = {
  "soalan": [
    {
      "tahun": 2026,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الأول",
      "tajuk_ar": "الطهارة والخبث",
      "tajuk_ms": "Toharah & Najis",
      "tip": "Bezakan antara الحَدَث (hadas — perkara maknawi pada anggota) dan الخَبَث (najis — kotoran fizikal). Tulis istilah hukum fiqh dengan jelas seperti واجب، مستحب، atau لا تصح صلاته.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- اُذْكُرْ اثْنَيْنِ فَقَطْ مِنْ أَنْوَاعِ الْحَدَثِ مَعَ التَّعْرِيفِ لِكُلٍّ مِنْهُمَا.",
          "soalan_ms": "a) 1- Sebutkan dua sahaja daripada jenis-jenis hadas berserta takrif bagi setiap satunya.",
          "jawapan_ar": "١. الْحَدَثُ الأَصْغَرُ: مَا نَقَضَ الْوُضُوءَ.\n٢. الْحَدَثُ الْمُتَوَسِّطُ: مَا أَوْجَبَ الْغُسْلَ مِنْ جِمَاعٍ أَوْ إِنْزَالٍ. (أَوِ الْحَدَثُ الأَكْبَرُ: مَا أَوْجَبَهُ مِنْ حَيْضٍ أَوْ نِفَاسٍ).",
          "jawapan_ms": "1. Hadas Kecil: Perkara yang membatalkan wuduk.\n2. Hadas Pertengahan: Perkara yang mewajibkan mandi seperti bersetubuh atau keluar air mani. (Atau Hadas Besar: Perkara yang mewajibkan mandi kerana haid atau nifas)."
        },
        {
          "soalan_ar": "أ) ٢- عَرِّفِ الْخَبَثَ شَرْعًا.",
          "soalan_ms": "a) 2- Takrifkan khabath (najis/kotoran) pada istilah syarak.",
          "jawapan_ar": "مُسْتَقْذَرٌ يَمْنَعُ مِنْ صِحَّةِ الصَّلاَةِ حَيْثُ لاَ مُرَخِّصَ.",
          "jawapan_ms": "Kotoran yang menghalang sahnya solat di mana tiada kelonggaran diberikan untuk meninggalkannya."
        },
        {
          "soalan_ar": "ب) هَاتِ مِثَالاً وَاحِدًا لِلْخَبَثِ الْمُخَفَّفِ.",
          "soalan_ms": "b) Berikan satu contoh bagi najis ringan (mukhaffaf).",
          "jawapan_ar": "بَوْلُ الصَّبِيِّ الَّذِي لَمْ يَطْعَمْ غَيْرَ لَبَنٍ (قَبْلَ مُضِيِّ حَوْلَيْنِ).",
          "jawapan_ms": "Air kencing kanak-kanak lelaki yang belum makan makanan lain selain susu ibunya (sebelum umur dua tahun)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- الطَّهَارَةُ عَنِ الْحَدَثِ.\n٢- تَجْدِيدُ الْوُضُوءِ.\n٣- صَلَّى أَحْمَدُ وَفِي ثَوْبِهِ بَوْلُ الْكَلْبِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Bersuci daripada hadas.\n2- Memperbaharui wuduk.\n3- Ahmad menunaikan solat sedangkan pada pakaiannya terdapat air kencing anjing.",
          "jawapan_ar": "١- وَاجِبٌ.\n٢- مُسْتَحَبٌّ / سُنَّةٌ.\n٣- لاَ تَصِحُّ صَلاَتُهُ / بَاطِلَةٌ.",
          "jawapan_ms": "1- Wajib.\n2- Sunat / digalakkan.\n3- Solatnya tidak sah / batal kerana terdapat najis mughallazah pada pakaian tanpa kelonggaran."
        }
      ]
    },
    {
      "tahun": 2026,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الثاني",
      "tajuk_ar": "الوضوء والاستنجاء",
      "tajuk_ms": "Wuduk & Istinjak",
      "tip": "Soalan (أ)(١) hanya meminta takrif شَرْعًا (istilah syarak), maka tidak perlu menulis takrif bahasa (لُغَةً) untuk menjimatkan masa.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الْوُضُوءَ شَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan wuduk pada istilah syarak.",
          "jawapan_ar": "أَفْعَالٌ مَخْصُوصَةٌ مُفْتَتَحَةٌ بِالنِّيَّةِ.",
          "jawapan_ms": "Perbuatan-perbuatan tertentu yang dimulakan dengan niat."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ سِتَّةً فَقَطْ مِنْ سُنَنِ الْوُضُوءِ.",
          "soalan_ms": "a) 2- Sebutkan enam sahaja daripada perkara-perkara sunat wuduk.",
          "jawapan_ar": "١. التَّسْمِيَةُ  ٢. غَسْلُ الْكَفَّيْنِ قَبْلَ إِدْخَالِهِمَا الإِنَاءَ  ٣. الْمَضْمَضَةُ  ٤. الاِسْتِنْشَاقُ  ٥. مَسْحُ جَمِيعِ الرَّأْسِ  ٦. تَقْدِيمُ الْيُمْنَى عَلَى الْيُسْرَى.",
          "jawapan_ms": "1. Membaca Basmalah, 2. Membasuh dua tapak tangan sebelum memasukkannya ke bekas air, 3. Berkumur-kumur, 4. Memasukkan air ke hidung, 5. Menyapu seluruh kepala, 6. Mendahulukan anggota kanan daripada kiri."
        },
        {
          "soalan_ar": "ب) وَضِّحْ أَفْضَلَ كَيْفِيَّةٍ فِي الاِسْتِنْجَاءِ.",
          "soalan_ms": "b) Jelaskan cara yang paling afdal (terbaik) dalam beristinjak.",
          "jawapan_ar": "أَنْ يَسْتَنْجِيَ بِالأَحْجَارِ أَوْ مَا فِي مَعْنَاهَا ثُمَّ يُتْبِعَهَا بِالْمَاءِ.",
          "jawapan_ms": "Beristinjak menggunakan batu atau benda yang seumpamanya terlebih dahulu, kemudian mengikutinya dengan basuhan air."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- النِّيَّةُ لِرَفْعِ الْحَدَثِ فِي الْوُضُوءِ.\n٢- تَوَضَّأَتْ زَيْنَبُ بِدُونِ غَسْلِ جَمِيعِ الرِّجْلَيْنِ مَعَ الْكَعْبَيْنِ.\n٣- يَتَكَلَّمُ الطَّالِبَانِ حَالَ قَضَاءِ الْحَاجَةِ لِغَيْرِ ضَرُورَةٍ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Niat untuk mengangkat hadas ketika wuduk.\n2- Zainab berwuduk tanpa membasuh keseluruhan kedua-dua kaki berserta buku lali.\n3- Dua orang pelajar bercakap-cakap ketika membuang air tanpa darurat.",
          "jawapan_ar": "١- وَاجِبٌ / فَرْضٌ وَيَكْفِي.\n٢- لاَ يَصِحُّ وُضُوؤُهَا / بَاطِلٌ.\n٣- مَكْرُوهٌ.",
          "jawapan_ms": "1- Wajib / rukun wuduk dan memadai niat tersebut.\n2- Wuduknya tidak sah / batal kerana membasuh dua kaki hingga buku lali adalah rukun wuduk.\n3- Makruh."
        }
      ]
    },
    {
      "tahun": 2026,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الثالث",
      "tajuk_ar": "الغسل",
      "tajuk_ms": "Mandi Wajib (Al-Ghusl)",
      "tip": "Kata kunci فَصِّلْ (Perincikan) dalam bahagian (ب) bermaksud jawapan mesti memecahkan dua keadaan (wajib + sunat, dan wajib + wajib) untuk markah penuh 4 markah.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الْغُسْلَ شَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan mandi (al-ghusl) pada istilah syarak.",
          "jawapan_ar": "سَيَلاَنُ الْمَاءِ عَلَى جَمِيعِ الْبَدَنِ مَعَ النِّيَّةِ.",
          "jawapan_ms": "Mengalirkan air ke seluruh badan berserta niat."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ فَرَائِضَ الْغُسْلِ الثَّلاَثَةَ.",
          "soalan_ms": "a) 2- Sebutkan tiga rukun (fardu) mandi wajib.",
          "jawapan_ar": "١. النِّيَّةُ.\n٢. إِزَالَةُ النَّجَاسَةِ إِنْ كَانَتْ عَلَى بَدَنِهِ (عَلَى الضَّعِيفِ).\n٣. إِيصَالُ الْمَاءِ إِلَى جَمِيعِ الشَّعْرِ وَالْبَشَرَةِ.",
          "jawapan_ms": "1. Niat.\n2. Menghilangkan najis sekiranya ada pada badan (pendapat lemah; pendapat asah memadai satu basuhan).\n3. Menyampaikan air ke seluruh rambut/bulu dan kulit."
        },
        {
          "soalan_ar": "ب) فَصِّلْ حُكْمَ مَنِ اجْتَمَعَ عَلَيْهِ أَغْسَالٌ.",
          "soalan_ms": "b) Huraikan (perincikan) hukum bagi orang yang berhimpun ke atasnya beberapa jenis mandi.",
          "jawapan_ar": "١- إِنِ اجْتَمَعَ غُسْلٌ وَاجِبٌ وَمَسْنُونٌ فَنَوَاهُمَا حَصَلاَ جَمِيعًا، وَإِنْ نَوَى أَحَدَهُمَا حَصَلَ مَا نَوَاهُ فَقَطْ.\n٢- إِنِ اجْتَمَعَ غُسْلاَنِ وَاجِبَانِ كَفَى غُسْلٌ وَاحِدٌ بِنِيَّةِ أَحَدِهِمَا.",
          "jawapan_ms": "1- Jika berhimpun mandi wajib dan mandi sunat lalu diniatkan kedua-duanya, terhasil kedua-duanya. Jika diniatkan salah satu sahaja, terhasil apa yang diniatkan sahaja.\n2- Jika berhimpun dua mandi wajib (seperti junub dan haid), memadai satu mandian dengan niat salah satu daripadanya."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- اِغْتَسَلَ الرَّجُلُ بَعْدَ خُرُوجِ الْمَنِيِّ.\n٢- الْوُضُوءُ كَامِلاً قَبْلَ الْغُسْلِ.\n٣- اِغْتَسَلَتْ مَرْيَمُ بِدُونِ الْمُوَالَاةِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Seorang lelaki mandi selepas keluar air mani.\n2- Berwuduk dengan sempurna sebelum mandi wajib.\n3- Maryam mandi wajib tanpa berturut-turut.",
          "jawapan_ar": "١- وَاجِبٌ.\n٢- سُنَّةٌ / مُسْتَحَبٌّ.\n٣- صَحِيحٌ غُسْلُهَا / يَصِحُّ.",
          "jawapan_ms": "1- Wajib (kerana keluar air mani mewajibkan mandi).\n2- Sunat mandi.\n3- Mandinya sah (kerana al-muwalah / berturut-turut adalah sunat mandi, bukan rukun)."
        }
      ]
    },
    {
      "tahun": 2026,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الرابع",
      "tajuk_ar": "التيمم",
      "tajuk_ms": "Tayamum",
      "tip": "Dalam bab صَاحِبُ الْجَبِيرَةِ (orang berbalut), pastikan anda bezakan antara balutan yang dipasang dalam keadaan suci dan balutan yang dipasang dalam keadaan berhadas.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ التَّيَمُّمَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan tayamum pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: الْقَصْدُ.\nشَرْعًا: إِيصَالُ التُّرَابِ إِلَى الْوَجْهِ وَالْيَدَيْنِ بِشَرَائِطَ مَخْصُوصَةٍ.",
          "jawapan_ms": "Bahasa: Menuju.\nSyarak: Menyampaikan debu tanah ke muka dan dua tangan dengan syarat-syarat tertentu."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ اثْنَيْنِ فَقَطْ مِنْ شَرَائِطِ التَّيَمُّمِ.",
          "soalan_ms": "a) 2- Sebutkan dua sahaja daripada syarat-syarat tayamum.",
          "jawapan_ar": "١. وُجُودُ الْعُذْرِ بِسَفَرٍ أَوْ مَرَضٍ.\n٢. دُخُولُ وَقْتِ الصَّلاَةِ. (أَوْ طَلَبُ الْمَاءِ، التُّرَابُ الطَّاهِرُ لَهُ غُبَارٌ).",
          "jawapan_ms": "1. Terdapat keuzuran kerana musafir atau sakit.\n2. Masuk waktu solat. (Atau mencari air, tanah suci yang berdebu)."
        },
        {
          "soalan_ar": "ب) وَضِّحْ حُكْمَ صَاحِبِ الْجَبِيرَةِ.",
          "soalan_ms": "b) Jelaskan hukum bagi orang yang memakai balutan/simen (jabirah).",
          "jawapan_ar": "يَمْسَحُ بِالْمَاءِ عَلَيْهَا وَيَتَيَمَّمُ وَيُصَلِّي، وَلاَ إِعَادَةَ عَلَيْهِ إِنْ وَضَعَهَا عَلَى طُهْرٍ وَلَمْ تَكُنْ عَلَى مَحَلِّ التَّيَمُّمِ، وَإِلاَّ وَجَبَ الْقَضَاءُ.",
          "jawapan_ms": "Wajib menyapu air ke atas balutan, bertayamum, dan menunaikan solat. Tidak wajib mengulangi solat jika balutan dipasang dalam keadaan suci dan bukan pada anggota tayamum; jika dipasang ketika berhadas wajib qada solat fardu."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- مَسْحُ الْيَدَيْنِ مَعَ الْمِرْفَقَيْنِ فِي التَّيَمُّمِ.\n٢- تَيَمَّمَ عَلِيٌّ بِنِيَّةِ اسْتِبَاحَةِ الصَّلاَةِ.\n٣- تَيَمَّمَتْ عَائِشَةُ بَعْدَ رُؤْيَةِ الْمَاءِ الطَّهُورِ فِي غَيْرِ وَقْتِ الصَّلاَةِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Menyapu kedua-dua tangan berserta siku dalam tayamum.\n2- Ali bertayamum dengan niat mengharuskan solat.\n3- Aisyah bertayamum selepas melihat air mutlak di luar waktu solat.",
          "jawapan_ar": "١- فَرْضٌ / رُكْنٌ.\n٢- صَحِيحٌ / يَصِحُّ تَيَمُّمُهُ.\n٣- لاَ يَصِحُّ / بَاطِلٌ.",
          "jawapan_ms": "1- Fardu / rukun tayamum.\n2- Sah tayamumnya.\n3- Tidak sah / batal tayamum kerana melihat air di luar waktu solat membatalkan tayamum."
        }
      ]
    },
    {
      "tahun": 2026,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال الخامس",
      "tajuk_ar": "الصلاة ومواقيتها",
      "tajuk_ms": "Solat & Waktu Solat",
      "tip": "Hafal perbezaan antara وَقْتُ الاِخْتِيَار (waktu pilihan) dan وَقْتُ الْجَوَاز (waktu harus) bagi setiap waktu solat supaya tidak terkeliru dalam soalan tanda (√) atau (X).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الصَّلاَةَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan solat pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: الدُّعَاءُ بِخَيْرٍ.\nشَرْعًا: أَقْوَالٌ وَأَفْعَالٌ مُفْتَتَحَةٌ بِالتَّكْبِيرِ مُخْتَتَمَةٌ بِالتَّسْلِيمِ بِشَرَائِطَ مَخْصُوصَةٍ.",
          "jawapan_ms": "Bahasa: Doa kebaikan.\nSyarak: Ucapan dan perbuatan yang dimulakan dengan takbir dan diakhiri dengan salam dengan syarat-syarat tertentu."
        },
        {
          "soalan_ar": "أ) ٢- هَاتِ دَلِيلاً مِنَ الْقُرْءَانِ الْكَرِيمِ يَدُلُّ عَلَى فَرْضِيَّةِ الصَّلاَةِ.",
          "soalan_ms": "a) 2- Berikan satu dalil daripada al-Quran al-Karim yang menunjukkan kefarduan solat.",
          "jawapan_ar": "قَالَ اللهُ تَعَالَى: ﴿وَأَقِيمُوا الصَّلاَةَ﴾.",
          "jawapan_ms": "Firman Allah SWT: \"Dan dirikanlah solat.\""
        },
        {
          "soalan_ar": "ب) ضَعْ عَلاَمَةَ (√) لِلإِجَابَةِ الصَّحِيحَةِ وَعَلاَمَةَ (X) لِلإِجَابَةِ الْخَاطِئَةِ:\n١- أَوَّلُ وَقْتِ صَلاَةِ الظُّهْرِ إِذَا صَارَ ظِلُّ كُلِّ شَيْءٍ مِثْلَهُ.\n٢- آخِرُ وَقْتِ صَلاَةِ الْعَصْرِ فِي وَقْتِ الاِخْتِيَارِ إِلَى ظِلِّ الْمِثْلَيْنِ.\n٣- أَوَّلُ وَقْتِ صَلاَةِ الْعِشَاءِ إِذَا غَابَ الشَّفَقُ الأَحْمَرُ.\n٤- آخِرُ وَقْتِ صَلاَةِ الصُّبْحِ فِي وَقْتِ الْجَوَازِ إِلَى الإِسْفَارِ.",
          "soalan_ms": "b) Letakkan tanda (√) bagi jawapan betul dan (X) bagi jawapan salah:\n1- Permulaan waktu Zohor apabila bayang setiap benda sama panjang dengannya.\n2- Akhir waktu Asar bagi waktu pilihan ialah hingga bayang dua kali ganda.\n3- Permulaan waktu Isyak apabila hilang mega merah.\n4- Akhir waktu Subuh bagi waktu harus ialah hingga kekuningan langit (Isfar).",
          "jawapan_ar": "١- ( X )   ٢- ( √ )   ٣- ( √ )   ٤- ( X )",
          "jawapan_ms": "1- (X) Itu akhir Zohor; permulaannya ialah gelincir matahari.\n2- (√) Betul.\n3- (√) Betul.\n4- (X) Isfar ialah akhir waktu ikhtiar; waktu harus hingga terbit matahari."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- صَلَّى عَبْدُ اللهِ الْمَغْرِبَ قَبْلَ غُرُوبِ الشَّمْسِ.\n٢- صَلَّى يُونُسُ صَلاَةَ الْعِشَاءِ وَهُوَ صَبِيٌّ.\n٣- صَلَّتِ الْحَائِضُ صَلاَةَ الصُّبْحِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Abdullah menunaikan solat Maghrib sebelum terbenam matahari.\n2- Yunus menunaikan solat Isyak sedangkan dia masih kanak-kanak.\n3- Perempuan yang sedang haid menunaikan solat Subuh.",
          "jawapan_ar": "١- لاَ تَصِحُّ صَلاَتُهُ / بَاطِلَةٌ.\n٢- تَصِحُّ صَلاَتُهُ وَلاَ تَجِبُ عَلَيْهِ.\n٣- حَرَامٌ وَلاَ تَصِحُّ صَلاَتُهَا.",
          "jawapan_ms": "1- Tidak sah solatnya kerana belum masuk waktu.\n2- Sah solatnya dan tidak wajib ke atasnya kerana belum baligh.\n3- Haram dan tidak sah solatnya."
        }
      ]
    },
    {
      "tahun": 2026,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال السادس",
      "tajuk_ar": "صلاة الجماعة والجنازة",
      "tajuk_ms": "Solat Berjemaah & Solat Jenazah",
      "tip": "Perhatikan soalan (أ)(١) mempunyai DUA tanda soal: hukum berjemaah pada solat fardu biasa dan pada solat Jumaat. Pastikan kedua-duanya dijawab.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- مَا حُكْمُ صَلاَةِ الْجَمَاعَةِ فِي الْمَكْتُوبَاتِ غَيْرِ الْجُمُعَةِ؟ وَمَا حُكْمُهَا فِي الْجُمُعَةِ؟",
          "soalan_ms": "a) 1- Apakah hukum solat berjemaah pada solat fardu selain Jumaat? Dan apakah hukumnya pada solat Jumaat?",
          "jawapan_ar": "فِي الْمَكْتُوبَاتِ غَيْرِ الْجُمُعَةِ: سُنَّةٌ مُؤَكَّدَةٌ وَالأَصَحُّ أَنَّهَا فَرْضُ كِفَايَةٍ.\nفِي الْجُمُعَةِ: فَرْضُ عَيْنٍ.",
          "jawapan_ms": "Pada solat fardu selain Jumaat: Sunat muakkad dan menurut pendapat lebih sahih ialah fardu kifayah.\nPada solat Jumaat: Fardu ain."
        },
        {
          "soalan_ar": "أ) ٢- بَيِّنْ ثَلاَثَةً فَقَطْ مِنْ أَرْكَانِ الصَّلاَةِ عَلَى الْمَيِّتِ.",
          "soalan_ms": "a) 2- Nyatakan tiga sahaja daripada rukun-rukun solat jenazah.",
          "jawapan_ar": "١. النِّيَّةُ  ٢. قِيَامُ قَادِرٍ عَلَيْهِ  ٣. أَرْبَعُ تَكْبِيرَاتٍ (أَوْ قِرَاءَةُ الْفَاتِحَةِ بَعْدَ الأُولَى، الصَّلاَةُ عَلَى النَّبِيِّ بَعْدَ الثَّانِيَةِ، الدُّعَاءُ لِلْمَيِّتِ بَعْدَ الثَّالِثَةِ، السَّلاَمُ بَعْدَ الرَّابِعَةِ).",
          "jawapan_ms": "1. Niat, 2. Berdiri bagi yang mampu, 3. Empat kali takbir (atau membaca al-Fatihah selepas takbir pertama, selawat selepas takbir kedua, doa untuk mayat selepas takbir ketiga, salam selepas takbir keempat)."
        },
        {
          "soalan_ar": "ب) اِخْتَرِ الإِجَابَةَ الصَّحِيحَةَ مِمَّا بَيْنَ الْقَوْسَيْنِ:\n[ الاِثْنَانِ لاَ يُغَسَّلاَنِ وَلاَ يُصَلَّى عَلَيْهِمَا (الْكَافِر - الشَّهِيد - الْعَدُوّ) إِذَا مَاتَ فِي مَعْرَكَةِ (الْمُشْرِكِين - الْمُسْلِمِين - الْمُنَافِقِين)، وَالسِّقْطُ الَّذِي لَمْ يَسْتَهِلَّ (صَارِخًا - مَيِّتًا - نَازِلاً) بِأَنْ لَمْ تُعْلَمْ حَيَاتُهُ وَلَمْ (يُسْتَر - يَخْرُج - يَظْهَر) خَلْقُهُ. ]",
          "soalan_ms": "b) Pilih jawapan yang betul di dalam kurungan:\n[ Dua golongan yang tidak dimandikan dan tidak disolatkan ialah _____ apabila mati dalam peperangan melawan _____, dan janin keguguran yang tidak menangis _____ sekiranya tidak diketahui hidupnya dan tidak _____ bentuk kejadiannya. ]",
          "jawapan_ar": "١- الشَّهِيدُ   ٢- الْمُشْرِكِينَ   ٣- صَارِخًا   ٤- يَظْهَرْ",
          "jawapan_ms": "1- الشَّهِيدُ (Orang syahid), 2- الْمُشْرِكِينَ (Orang musyrikin), 3- صَارِخًا (Dengan kuat/nyaring), 4- يَظْهَرْ (Kelihatan bentuknya)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- الْبُكَاءُ عَلَى الْمَيِّتِ قَبْلَ الْمَوْتِ وَبَعْدَهُ مِنْ غَيْرِ نَوْحٍ.\n٢- الْعَزَاءُ لأَهْلِ الْمَيِّتِ.\n٣- دَفْنُ أَكْثَرَ مِنْ مَيِّتٍ فِي قَبْرٍ وَاحِدٍ حَالَةَ الاِخْتِيَارِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Menangisi mayat sebelum kematian dan selepasnya tanpa meratap.\n2- Mengucapkan takziah kepada keluarga si mati.\n3- Mengebumikan lebih daripada seorang mayat dalam satu liang lahad dalam keadaan biasa (bukan darurat).",
          "jawapan_ar": "١- لاَ بَأْسَ / يَجُوزُ.\n٢- نَدْبٌ / سُنَّةٌ.\n٣- حَرَامٌ.",
          "jawapan_ms": "1- Harus / dibolehkan.\n2- Sunat / digalakkan.\n3- Haram (hanya harus ketika darurat)."
        }
      ]
    },
    {
      "tahun": 2026,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال السابع",
      "tajuk_ar": "الزكاة",
      "tajuk_ms": "Zakat",
      "tip": "Kuasai angka-angka nisab asas: Kambing (40 ekor), Emas (20 mithqal), Perak (200 dirham), Tanaman (5 wasaq).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الزَّكَاةَ شَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan zakat pada istilah syarak.",
          "jawapan_ar": "اِسْمٌ لِقَدْرٍ مَخْصُوصٍ مِنْ مَالٍ مَخْصُوصٍ يَجِبُ صَرْفُهُ لأَصْنَافٍ مَخْصُوصَةٍ بِشَرَائِطَ مَخْصُوصَةٍ.",
          "jawapan_ms": "Nama bagi suatu kadar tertentu daripada harta tertentu yang wajib disalurkan kepada golongan tertentu dengan syarat-syarat tertentu."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ شَرَائِطَ زَكَاةِ الأَثْمَانِ الأَرْبَعَةَ.",
          "soalan_ms": "a) 2- Sebutkan syarat-syarat wajib zakat emas dan perak (al-athman).",
          "jawapan_ar": "١. الإِسْلاَمُ  ٢. الْحُرِّيَّةُ  ٣. الْمِلْكُ التَّامُّ  ٤. النِّصَابُ (وَالْحَوْلُ).",
          "jawapan_ms": "1. Islam, 2. Merdeka, 3. Pemilikan sempurna, 4. Mencapai nisab (dan genap haul setahun)."
        },
        {
          "soalan_ar": "ب) اِمْلَأِ الْفَرَاغَاتِ بِالإِجَابَةِ الْمُعَدَّةِ الآتِيَةِ: ( عِشْرُونَ - مِائَتَا - خَمْسَةُ - أَرْبَعُونَ )\n١- أَوَّلُ نِصَابِ الْغَنَمِ _____ شَاةً.\n٢- نِصَابُ الذَّهَبِ الْخَالِصِ وَلَوْ غَيْرَ مَضْرُوبٍ _____ مِثْقَالاً بِالإِجْمَاعِ.\n٣- نِصَابُ الْفِضَّةِ وَلَوْ غَيْرَ مَضْرُوبَةٍ _____ دِرْهَمٍ خَالِصَةً.\n٤- نِصَابُ الزُّرُوعِ وَالثِّمَارِ _____ أَوْسُقٍ.",
          "soalan_ms": "b) Isikan tempat kosong dengan jawapan yang disediakan:\n1- Permulaan nisab kambing ialah _____ ekor.\n2- Nisab emas tulen walaupun tidak ditempa ialah _____ mithqal secara ijmak.\n3- Nisab perak walaupun tidak ditempa ialah _____ dirham tulen.\n4- Nisab tanaman dan buah-buahan ialah _____ wasaq.",
          "jawapan_ar": "١- أَرْبَعُونَ   ٢- عِشْرُونَ   ٣- مِائَتَا   ٤- خَمْسَةُ",
          "jawapan_ms": "1- أَرْبَعُونَ (40), 2- عِشْرُونَ (20), 3- مِائَتَا (200), 4- خَمْسَةُ (5)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- أَخْرَجَ الْكَافِرُ زَكَاةَ الإِبِلِ.\n٢- أَخْرَجَ أَحْمَدُ زَكَاةَ مَا يَمْلِكُهُ مِلْكًا تَامًّا.\n٣- دَفَعَ يُوسُفُ زَكَاتَهُ إِلَى الْمُؤَلَّفَةِ قُلُوبُهُمْ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Orang kafir mengeluarkan zakat unta.\n2- Ahmad mengeluarkan zakat harta yang dimilikinya secara pemilikan sempurna.\n3- Yusuf membayar zakatnya kepada golongan muallaf.",
          "jawapan_ar": "١- لاَ تَصِحُّ زَكَاتُهُ وَلاَ تَجِبُ عَلَيْهِ مُطَالَبَةً فِي الدُّنْيَا.\n٢- وَاجِبٌ / تَصِحُّ زَكَاتُهُ.\n٣- يَجُوزُ / تَصِحُّ زَكَاتُهُ.",
          "jawapan_ms": "1- Tidak sah zakatnya dan tidak wajib dituntut di dunia.\n2- Wajib dan sah zakatnya.\n3- Harus dan sah zakatnya (muallaf termasuk dalam 8 asnaf)."
        }
      ]
    },
    {
      "tahun": 2025,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الأول",
      "tajuk_ar": "أنواع المياه والسواك",
      "tajuk_ms": "Jenis Air & Siwak",
      "tip": "Jangan keliru antara كَيْفِيَّةُ الاِسْتِيَاكِ (cara menggosok: melintang pada gigi luar dan dalam) dengan آلَةُ السِّوَاكِ (alat bersugi seperti kayu arak).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- اُذْكُرْ أَرْبَعَةً فَقَطْ مِنْ أَنْوَاعِ الْمِيَاهِ الَّتِي يَجُوزُ التَّطْهِيرُ بِهَا.",
          "soalan_ms": "a) 1- Sebutkan empat sahaja daripada jenis-jenis air yang harus digunakan untuk bersuci.",
          "jawapan_ar": "١. مَاءُ السَّمَاءِ  ٢. مَاءُ الْبَحْرِ  ٣. مَاءُ النَّهْرِ  ٤. مَاءُ الْبِئْرِ (أَوْ مَاءُ الْعَيْنِ، مَاءُ الثَّلْجِ، مَاءُ الْبَرَدِ).",
          "jawapan_ms": "1. Air hujan, 2. Air laut, 3. Air sungai, 4. Air telaga/perigi (atau air mata air, air salji, air embun)."
        },
        {
          "soalan_ar": "أ) ٢- عَرِّفِ السِّوَاكَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 2- Takrifkan siwak (bersugi) pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: الدَّلْكُ وَآلَتُهُ.\nشَرْعًا: اِسْتِعْمَالُ عُودٍ مِنْ أَرَاكٍ أَوْ نَحْوِهِ كَأُشْنَانٍ فِي الأَسْنَانِ وَمَا حَوْلَهَا لإِذْهَابِ التَّغَيُّرِ وَنَحْوِهِ.",
          "jawapan_ms": "Bahasa: Menggosok dan alatnya.\nSyarak: Menggunakan kayu arak atau seumpamanya pada gigi dan sekelilingnya untuk menghilangkan perubahan bau mulut."
        },
        {
          "soalan_ar": "ب) وَضِّحْ كَيْفِيَّةَ الاِسْتِيَاكِ.",
          "soalan_ms": "b) Jelaskan cara (kaifiat) bersiwak.",
          "jawapan_ar": "يُسَنُّ أَنْ يَكُونَ السِّوَاكُ فِي عَرْضِ الأَسْنَانِ ظَاهِرًا وَبَاطِنًا فِي طُولِ الْفَمِ.",
          "jawapan_ms": "Disunatkan bersiwak secara melintang pada gigi di bahagian luar dan dalam sepanjang kawasan mulut."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- الْوُضُوءُ بِالْمَاءِ الْقَلِيلِ الْمُسْتَعْمَلِ فِي فَرْضِ الطَّهَارَةِ عَنْ حَدَثٍ.\n٢- تَوَضَّأَ عَبْدُ اللهِ بِالْمَاءِ الْكَثِيرِ الَّذِي لاَقَتْهُ نَجَاسَةٌ لَمْ يَتَغَيَّرْ.\n٣- اِسْتَاكَ أَحْمَدُ عِنْدَ الْقِيَامِ إِلَى الصَّلاَةِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Berwuduk dengan air sedikit yang telah digunakan untuk bersuci fardu mengangkat hadas (air musta'mal).\n2- Abdullah berwuduk dengan air banyak (dua kolah atau lebih) yang terkena najis tetapi tidak berubah sifatnya.\n3- Ahmad bersiwak ketika hendak mendirikan solat.",
          "jawapan_ar": "١- لاَ يَصِحُّ / لاَ يَجُوزُ.\n٢- يَصِحُّ وُضُوؤُهُ.\n٣- مُسْتَحَبٌّ / سُنَّةٌ مُؤَكَّدَةٌ.",
          "jawapan_ms": "1- Tidak sah / tidak harus (air musta'mal suci tetapi tidak menyucikan).\n2- Sah wuduknya (air banyak yang tidak berubah kekal suci lagi menyucikan).\n3- Sunat yang sangat dituntut."
        }
      ]
    },
    {
      "tahun": 2025,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الثاني",
      "tajuk_ar": "الاستنجاء وآداب قضاء الحاجة",
      "tajuk_ms": "Istinjak & Adab Qada Hajat",
      "tip": "Perhatikan bahawa bercakap ketika qada hajat hukumnya makruh, tetapi bertukar menjadi harus/tidak makruh apabila terdapat darurat seperti memberi amaran kepada orang buta.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الاِسْتِنْجَاءَ.",
          "soalan_ms": "a) 1- Takrifkan istinjak.",
          "jawapan_ar": "اِسْتِفْعَالٌ مِنْ طَلَبِ النَّجَاءِ وَهُوَ الْخَلاَصُ مِنَ الشَّيْءِ.",
          "jawapan_ms": "Kata terbitan istif'al daripada talab al-naja' iaitu mencari keselamatan/pelepasan daripada kekotoran."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ ثَلاَثَةً فَقَطْ مِنْ آدَابِ قَضَاءِ الْحَاجَةِ.",
          "soalan_ms": "a) 2- Sebutkan tiga sahaja daripada adab-adab membuang air (qada hajat).",
          "jawapan_ar": "١. اِجْتِنَابُ الْبَوْلِ وَالْغَائِطِ فِي الْمَاءِ الرَّاكِدِ.\n٢. اِجْتِنَابُ ذَلِكَ تَحْتَ الشَّجَرَةِ الْمُثْمِرَةِ.\n٣. اِجْتِنَابُ ذَلِكَ فِي الطَّرِيقِ الْمَسْلُوكِ وَفِي الظِّلِّ.",
          "jawapan_ms": "1. Menjauhi membuang air dalam air tenang/bertakung.\n2. Menjauhinya di bawah pokok yang berbuah.\n3. Menjauhinya di jalan laluan orang ramai dan di tempat berteduh."
        },
        {
          "soalan_ar": "ب) وَضِّحْ أَفْضَلَ كَيْفِيَّةٍ فِي الاِسْتِنْجَاءِ.",
          "soalan_ms": "b) Jelaskan cara paling afdal dalam beristinjak.",
          "jawapan_ar": "أَنْ يَسْتَنْجِيَ بِالأَحْجَارِ أَوْ مَا فِي مَعْنَاهَا ثُمَّ يُتْبِعَهَا بِالْمَاءِ.",
          "jawapan_ms": "Beristinjak menggunakan batu atau seumpamanya dahulu, kemudian disusuli dengan air."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- الاِقْتِصَارُ فِي الاِسْتِنْجَاءِ عَلَى الْمَاءِ فَقَطْ.\n٢- بَالَ زَيْدٌ فِي الْمَاءِ الرَّاكِدِ الْقَلِيلِ.\n٣- الْكَلاَمُ عِنْدَ قَضَاءِ الْحَاجَةِ لِضَرُورَةٍ كَإِنْذَارِ أَعْمَى.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Memadai beristinjak dengan menggunakan air sahaja.\n2- Zaid kencing di dalam air bertakung yang sedikit.\n3- Bercakap ketika membuang air kerana darurat seperti memberi amaran kepada orang buta.",
          "jawapan_ar": "١- يَجُوزُ / صَحِيحٌ.\n٢- مَكْرُوهٌ / يُجْتَنَبُ نَدْبًا (وَيَتَنَجَّسُ الْمَاءُ).\n٣- يَجُوزُ / لاَ يُكْرَهُ.",
          "jawapan_ms": "1- Harus dan sah.\n2- Makruh / sunat dijauhi (dan air tersebut menjadi najis).\n3- Harus / tidak makruh kerana darurat."
        }
      ]
    },
    {
      "tahun": 2025,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الثالث",
      "tajuk_ar": "نواقض الوضوء",
      "tajuk_ms": "Perkara Membatalkan Wuduk",
      "tip": "Dalam bahagian (ج)(٢), perhatikan dua syarat: lubang terbuka di bawah pusat DAN saluran asal tersumbat — maka ia menggantikan tempat keluar asal dan membatalkan wuduk.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- اُذْكُرْ ثَلاَثَةً فَقَطْ مِنْ نَوَاقِضِ الْوُضُوءِ.",
          "soalan_ms": "a) 1- Sebutkan tiga sahaja daripada perkara-perkara yang membatalkan wuduk.",
          "jawapan_ar": "١. مَا خَرَجَ مِنَ السَّبِيلَيْنِ.\n٢. النَّوْمُ عَلَى غَيْرِ هَيْئَةِ الْمُتَمَكِّنِ.\n٣. زَوَالُ الْعَقْلِ بِسُكْرٍ أَوْ مَرَضٍ (أَوْ لَمْسُ الرَّجُلِ الْمَرْأَةَ الأَجْنَبِيَّةَ مِنْ غَيْرِ حَائِلٍ).",
          "jawapan_ms": "1. Sesuatu yang keluar daripada dua jalan.\n2. Tidur dalam keadaan tidak tetap papan punggung.\n3. Hilang akal sebab mabuk atau sakit (atau lelaki menyentuh wanita ajnabi tanpa berlapik)."
        },
        {
          "soalan_ar": "أ) ٢- بَيِّنْ شَرْطَ نَقْضِ الْوُضُوءِ بِالْمَسِّ.",
          "soalan_ms": "a) 2- Nyatakan syarat batal wuduk disebabkan sentuhan kemaluan.",
          "jawapan_ar": "مَسُّ شَيْءٍ مِنْ فَرْجِ الآدَمِيِّ مِنْ نَفْسِهِ أَوْ غَيْرِهِ بِبَطْنِ الْكَفِّ مِنْ غَيْرِ حَائِلٍ.",
          "jawapan_ms": "Menyentuh mana-mana bahagian kemaluan manusia sama ada diri sendiri atau orang lain dengan perut/tapak tangan tanpa berlapik."
        },
        {
          "soalan_ar": "ب) وَضِّحْ قَاعِدَةً فِقْهِيَّةً \"اِسْتِصْحَابُ الأَصْلِ\".",
          "soalan_ms": "b) Jelaskan kaedah fiqh \"Istishab al-Asl\" (mengekalkan hukum asal).",
          "jawapan_ar": "طَرْحُ الشَّكِّ وَإِبْقَاءُ مَا كَانَ عَلَى مَا كَانَ، فَلاَ يَرْتَفِعُ يَقِينُ طُهْرٍ أَوْ حَدَثٍ بِظَنِّ ضِدِّهِ.",
          "jawapan_ms": "Membuang keraguan dan mengekalkan sesuatu keadaan mengikut hukum asalnya; maka keyakinan suci atau berhadas tidak terbatal dengan sekadar sangkaan lawannya."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- تَوَضَّأَ يُوسُفُ ثُمَّ نَامَ عَلَى هَيْئَةِ الْمُتَمَكِّنِ مَقْعَدُهُ مِنَ الأَرْضِ.\n٢- خُرُوجُ بَوْلِ الْمُتَوَضِّئِ مِنَ الثُّقْبِ تَحْتَ السُّرَّةِ وَانْسَدَّ مَخْرَجُهُ الأَصْلُ.\n٣- لَمَسَ عَبْدُ اللهِ مَحْرَمًا لَهُ بِمُصَاهَرَةٍ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Yusuf berwuduk kemudian tidur dalam keadaan duduk tetap papan punggungnya di lantai.\n2- Keluar air kencing orang berwuduk dari lubang bawah pusat sedangkan saluran asalnya tersumbat.\n3- Abdullah menyentuh mahramnya melalui perkahwinan (musaharah).",
          "jawapan_ar": "١- لاَ يَنْقُضُ وُضُوءَهُ / صَحِيحٌ.\n٢- يَنْقُضُ الْوُضُوءَ.\n٣- لاَ يَنْقُضُ وُضُوءَهُ.",
          "jawapan_ms": "1- Tidak batal wuduknya.\n2- Batal wuduknya kerana lubang itu menggantikan tempat keluar asal.\n3- Tidak batal wuduknya kerana bukan wanita ajnabiyyah."
        }
      ]
    },
    {
      "tahun": 2025,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الرابع",
      "tajuk_ar": "إزالة النجاسة",
      "tajuk_ms": "Menghilangkan Najis",
      "tip": "Bezakan hukum air kencing bayi lelaki (بَوْلُ الصَّبِيِّ — cukup renjisan air) dengan bayi perempuan (بَوْلُ الصَّبِيَّةِ — wajib dibasuh seperti najis mutawassitah).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ النَّجَاسَةَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan najis pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: كُلُّ مَا يُسْتَقْذَرُ.\nشَرْعًا: مُسْتَقْذَرٌ يَمْنَعُ مِنْ صِحَّةِ الصَّلاَةِ حَيْثُ لاَ مُرَخِّصَ.",
          "jawapan_ms": "Bahasa: Segala sesuatu yang kotor.\nSyarak: Kotoran yang menghalang sahnya solat di mana tiada kelonggaran diberikan."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ أَنْوَاعَ النَّجَاسَاتِ الأَرْبَعِ.",
          "soalan_ms": "a) 2- Sebutkan empat jenis najis.",
          "jawapan_ar": "١. النَّجَاسَةُ الْمُخَفَّفَةُ  ٢. النَّجَاسَةُ الْمُتَوَسِّطَةُ  ٣. النَّجَاسَةُ الْمُغَلَّظَةُ  ٤. النَّجَاسَاتُ الْمَعْفُوُّ عَنْهَا.",
          "jawapan_ms": "1. Najis ringan, 2. Najis pertengahan, 3. Najis berat, 4. Najis yang dimaafkan."
        },
        {
          "soalan_ar": "ب) وَضِّحْ كَيْفِيَّةَ التَّطَهُّرِ مِنَ النَّجَاسَةِ الْعَيْنِيَّةِ.",
          "soalan_ms": "b) Jelaskan cara menyucikan najis ainiyyah (najis yang dapat dikesan sifatnya).",
          "jawapan_ar": "يَجِبُ إِزَالَةُ صِفَاتِهَا مِنْ طَعْمٍ وَلَوْنٍ وَرِيحٍ، إِلاَّ مَا عَسُرَ زَوَالُهُ مِنْ لَوْنٍ أَوْ رِيحٍ فَيَطْهُرُ الْمَحَلُّ، أَمَّا إِذَا اجْتَمَعَا فَتَجِبُ إِزَالَتُهُمَا مُطْلَقًا.",
          "jawapan_ms": "Wajib menghilangkan sifat-sifatnya iaitu rasa, warna, dan bau; kecuali warna atau bau tunggal yang sukar hilang maka tempat itu suci. Namun jika berkumpul warna dan bau kedua-duanya sekali, wajib dihilangkan kedua-duanya."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- جَرْيُ الْمَاءِ عَلَى بَوْلٍ جَفَّ وَلَمْ يُدْرَكْ لَهُ صِفَةٌ.\n٢- رَشُّ الْمَاءِ عَلَى بَوْلِ الصَّبِيَّةِ الَّتِي لَمْ تَأْكُلِ الطَّعَامَ.\n٣- يَغْسِلُ أَحْمَدُ الْبَوْلَ الَّذِي أَصَابَ ثَوْبَهُ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Mengalirkan air ke atas air kencing yang telah kering dan tidak dikesan lagi sifatnya (najis hukmiyyah).\n2- Memercikkan air sahaja ke atas air kencing bayi perempuan yang belum makan makanan.\n3- Ahmad membasuh air kencing yang terkena pada bajunya.",
          "jawapan_ar": "١- يَكْفِي وَيَطْهُرُ الْمَحَلُّ.\n٢- لاَ يَكْفِي وَلاَ يَطْهُرُ (لاَ بُدَّ مِنَ الْغَسْلِ).\n٣- وَاجِبٌ (وَيَطْهُرُ ثَوْبُهُ).",
          "jawapan_ms": "1- Memadai sekali laluan air dan tempat itu menjadi suci.\n2- Tidak memadai dan tidak suci, kerana air kencing bayi perempuan wajib dibasuh.\n3- Wajib dibasuh untuk menyucikannya."
        }
      ]
    },
    {
      "tahun": 2025,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال الخامس",
      "tajuk_ar": "شروط الصلاة وأركانها",
      "tajuk_ms": "Syarat & Rukun Solat",
      "tip": "Perhatikan perbezaan tindakan menegur imam: lelaki bertasbih (سَبَّحَ) manakala perempuan menepuk tangan (صَفَّقَتْ).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- اُذْكُرْ اثْنَيْنِ فَقَطْ مِنْ شُرُوطِ الصَّلاَةِ قَبْلَ الدُّخُولِ فِيهَا.",
          "soalan_ms": "a) 1- Sebutkan dua sahaja daripada syarat-syarat sah solat sebelum memulakannya.",
          "jawapan_ar": "١. طَهَارَةُ الأَعْضَاءِ مِنَ الْحَدَثِ وَالنَّجَسِ.\n٢. سَتْرُ الْعَوْرَةِ بِلِبَاسٍ طَاهِرٍ. (أَوِ الْوُقُوفُ عَلَى مَكَانٍ طَاهِرٍ، الْعِلْمُ بِدُخُولِ الْوَقْتِ، اِسْتِقْبَالُ الْقِبْلَةِ).",
          "jawapan_ms": "1. Suci anggota daripada hadas dan najis.\n2. Menutup aurat dengan pakaian yang suci. (Atau berdiri di tempat suci, mengetahui masuk waktu, menghadap kiblat)."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ سِتَّةً فَقَطْ مِنْ أَرْكَانِ الصَّلاَةِ.",
          "soalan_ms": "a) 2- Sebutkan enam sahaja daripada rukun-rukun solat.",
          "jawapan_ar": "١. النِّيَّةُ  ٢. الْقِيَامُ مَعَ الْقُدْرَةِ  ٣. تَكْبِيرَةُ الإِحْرَامِ  ٤. قِرَاءَةُ الْفَاتِحَةِ  ٥. الرُّكُوعُ  ٦. الطُّمَأْنِينَةُ فِيهِ.",
          "jawapan_ms": "1. Niat, 2. Berdiri bagi yang mampu, 3. Takbiratul ihram, 4. Membaca al-Fatihah, 5. Rukuk, 6. Tamakninah dalam rukuk."
        },
        {
          "soalan_ar": "ب) اِخْتَرِ الإِجَابَةَ الصَّحِيحَةَ مِمَّا بَيْنَ الْقَوْسَيْنِ:\n١- عَوْرَةُ الرَّجُلِ مَا بَيْنَ سُرَّتِهِ وَ _____ ( رَأْسِهِ - رُكْبَتِهِ - كَعْبَيْهِ )\n٢- يَجُوزُ تَرْكُ الْقِبْلَةِ فِي الصَّلاَةِ _____ فِي السَّفَرِ عَلَى الرَّاحِلَةِ ( النَّافِلَةِ - الْفَرْضِ - الْجَنَازَةِ )\n٣- الرَّجُلُ إِذَا نَابَهُ شَيْءٌ فِي الصَّلاَةِ _____ ( صَفَّقَ - كَبَّرَ - سَبَّحَ )\n٤- الْمَرْأَةُ إِذَا نَابَهَا شَيْءٌ فِي الصَّلاَةِ _____ ( صَفَّقَتْ - كَبَّرَتْ - سَبَّحَتْ )",
          "soalan_ms": "b) Pilih jawapan yang betul di dalam kurungan:\n1- Aurat lelaki antara pusat dan _____.\n2- Harus meninggalkan arah kiblat pada solat _____ dalam musafir di atas kenderaan.\n3- Lelaki apabila berlaku sesuatu dalam solat hendaklah _____.\n4- Perempuan apabila berlaku sesuatu dalam solat hendaklah _____.",
          "jawapan_ar": "١- رُكْبَتِهِ   ٢- النَّافِلَةِ   ٣- سَبَّحَ   ٤- صَفَّقَتْ",
          "jawapan_ms": "1- رُكْبَتِهِ (Lututnya), 2- النَّافِلَةِ (Sunat), 3- سَبَّحَ (Bertasbih), 4- صَفَّقَتْ (Menepuk tangan)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- صَلَّى الْمُجَاهِدُ فِي شِدَّةِ الْخَوْفِ مِنْ غَيْرِ اسْتِقْبَالِ الْقِبْلَةِ.\n٢- صَلَّى زَيْدٌ بِدُونِ الطُّمَأْنِينَةِ فِي رُكُوعِهِ وَسُجُودِهِ.\n٣- الْقُنُوتُ فِي صَلاَةِ الْوِتْرِ فِي النِّصْفِ الثَّانِي مِنْ شَهْرِ رَمَضَانَ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Pejuang menunaikan solat dalam keadaan sangat takut/perang tanpa menghadap kiblat.\n2- Zaid solat tanpa tamakninah dalam rukuk dan sujudnya.\n3- Membaca qunut dalam solat Witir pada separuh kedua bulan Ramadan.",
          "jawapan_ar": "١- يَجُوزُ / تَصِحُّ صَلاَتُهُ.\n٢- لاَ تَصِحُّ صَلاَتُهُ / بَاطِلَةٌ.\n٣- سُنَّةٌ (مِنْ سُنَنِ الأَبْعَاضِ).",
          "jawapan_ms": "1- Harus dan sah solatnya.\n2- Tidak sah solatnya kerana tamakninah adalah rukun solat.\n3- Sunat ab'ad."
        }
      ]
    },
    {
      "tahun": 2025,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال السادس",
      "tajuk_ar": "الأوقات المكروهة وصلاة الجماعة",
      "tajuk_ms": "Waktu Makruh Solat & Solat Berjemaah",
      "tip": "Kunci menjawab soalan waktu makruh: Solat sebab terdahulu/serentak (seperti Tahiyyatul Masjid & Qada) SAH; solat sebab terkemudian (seperti Istikharah) TIDAK SAH; kecuali di Tanah Haram Makkah semuanya sah.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- اُذْكُرْ أَرْبَعَةً فَقَطْ مِنَ الأَوْقَاتِ الَّتِي تُكْرَهُ فِيهَا الصَّلاَةُ بِلاَ سَبَبٍ.",
          "soalan_ms": "a) 1- Sebutkan empat sahaja daripada waktu-waktu yang dimakruhkan solat tanpa sebab.",
          "jawapan_ar": "١. بَعْدَ صَلاَةِ الصُّبْحِ حَتَّى تَطْلُعَ الشَّمْسُ وَتَرْتَفِعَ.\n٢. عِنْدَ مُقَارَنَةِ طُلُوعِهَا حَتَّى تَرْتَفِعَ قَدْرَ رُمْحٍ.\n٣. عِنْدَ الاِسْتِوَاءِ حَتَّى تَزُولَ.\n٤. بَعْدَ صَلاَةِ الْعَصْرِ حَتَّى تَغْرُبَ الشَّمْسُ.",
          "jawapan_ms": "1. Selepas solat Subuh hingga matahari terbit dan meninggi.\n2. Ketika matahari sedang terbit hingga naik kadar segalah.\n3. Ketika matahari tegak di atas kepala hingga gelincir.\n4. Selepas solat Asar hingga matahari terbenam."
        },
        {
          "soalan_ar": "أ) ٢- مَا حُكْمُ صَلاَةِ الْجَمَاعَةِ؟ وَمَتَى تَجِبُ إِقَامَتُهَا؟",
          "soalan_ms": "a) 2- Apakah hukum solat berjemaah? Dan bilakah wajib mendirikannya?",
          "jawapan_ar": "سُنَّةٌ مُؤَكَّدَةٌ وَالأَصَحُّ أَنَّهَا فَرْضُ كِفَايَةٍ فِي الْمَكْتُوبَاتِ غَيْرِ الْجُمُعَةِ (وَفَرْضُ عَيْنٍ فِي الْجُمُعَةِ). وَتَجِبُ إِقَامَتُهَا فِي الْقَرْيَةِ حَتَّى يَظْهَرَ شِعَارُ الْجَمَاعَةِ.",
          "jawapan_ms": "Sunat muakkad dan menurut pendapat lebih sahih ialah fardu kifayah pada solat fardu selain Jumaat (dan fardu ain pada Jumaat). Wajib didirikan dalam sesuatu kampung sehingga zahir syiar jemaah."
        },
        {
          "soalan_ar": "ب) اِمْلَأِ الْفَرَاغَاتِ بِالإِجَابَةِ الْمُعَدَّةِ الآتِيَةِ: ( الْمَرْأَةُ - الْجَمَاعَةُ - الإِمَامُ - الصَّبِيُّ )\n١- يَظْهَرُ شِعَارُ _____ بِإِقَامَتِهَا بِمَحَلٍّ فِي الْقَرْيَةِ الصَّغِيرَةِ.\n٢- جَمَاعَةُ _____ فِي الْبَيْتِ أَفْضَلُ مِنْهَا فِي الْمَسْجِدِ.\n٣- يُؤْمَرُ _____ بِحُضُورِ الْمَسَاجِدِ وَالْجَمَاعَاتِ لِيَعْتَادَهَا.\n٤- تُدْرَكُ فَضِيلَةُ الْجَمَاعَةِ فِي غَيْرِ الْجُمُعَةِ مَا لَمْ يُسَلِّمِ _____.",
          "soalan_ms": "b) Isikan tempat kosong dengan jawapan yang disediakan:\n1- Zahir syiar _____ dengan mendirikannya di suatu tempat dalam kampung kecil.\n2- Solat berjemaah _____ di rumah lebih afdal daripada di masjid.\n3- Disuruh _____ menghadiri masjid dan solat berjemaah agar terbiasa dengannya.\n4- Diperoleh kelebihan berjemaah pada solat selain Jumaat selagi _____ belum memberi salam.",
          "jawapan_ar": "١- الْجَمَاعَةِ   ٢- الْمَرْأَةِ   ٣- الصَّبِيُّ   ٤- الإِمَامُ",
          "jawapan_ms": "1- الْجَمَاعَةِ (Jemaah), 2- الْمَرْأَةِ (Wanita), 3- الصَّبِيُّ (Kanak-kanak lelaki), 4- الإِمَامُ (Imam)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- صَلَّى عَبْدُ اللهِ تَحِيَّةَ الْمَسْجِدِ عِنْدَ الاِسْتِوَاءِ.\n٢- صَلَّى يُوسُفُ صَلاَةَ الاِسْتِخَارَةِ بَعْدَ صَلاَةِ الْعَصْرِ.\n٣- صَلَّى أَحْمَدُ صَلاَةَ الْحَاجَةِ بَعْدَ صَلاَةِ الصُّبْحِ فِي حَرَمِ مَكَّةَ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Abdullah menunaikan solat Tahiyyatul Masjid ketika matahari tegak (waktu istiwa).\n2- Yusuf menunaikan solat Istikharah selepas solat Asar.\n3- Ahmad menunaikan solat Hajat selepas solat Subuh di Tanah Haram Makkah.",
          "jawapan_ar": "١- تَصِحُّ وَلاَ تُكْرَهُ (لأَنَّ لَهَا سَبَبًا غَيْرَ مُتَأَخِّرٍ).\n٢- لاَ تَنْعَقِدُ / لاَ تَصِحُّ (لأَنَّ لَهَا سَبَبًا مُتَأَخِّرًا).\n٣- تَصِحُّ / يَجُوزُ.",
          "jawapan_ms": "1- Sah dan tidak makruh kerana ia solat mempunyai sebab tidak terkemudian.\n2- Tidak sah solatnya kerana mempunyai sebab yang terkemudian.\n3- Sah dan harus kerana Tanah Haram Makkah dikecualikan."
        }
      ]
    },
    {
      "tahun": 2025,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال السابع",
      "tajuk_ar": "زكاة النقدين والمواشي",
      "tajuk_ms": "Zakat Emas, Perak & Ternakan",
      "tip": "Kadar wajib zakat emas dan perak ialah رُبْعُ الْعُشْرِ (2.5%), bukan نِصْفُ الْعُشْرِ (5%).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- اُذْكُرْ شَرَائِطَ وُجُوبِ زَكَاةِ الذَّهَبِ وَالْفِضَّةِ الأَرْبَعَةَ.",
          "soalan_ms": "a) 1- Sebutkan syarat-syarat wajib zakat emas dan perak.",
          "jawapan_ar": "١. الإِسْلاَمُ  ٢. الْحُرِّيَّةُ  ٣. الْمِلْكُ التَّامُّ  ٤. النِّصَابُ (وَالْحَوْلُ).",
          "jawapan_ms": "1. Islam, 2. Merdeka, 3. Pemilikan sempurna, 4. Mencapai nisab (dan genap haul setahun)."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ سِتَّةً فَقَطْ مِنْ الْمُسْتَحِقِّينَ لِلزَّكَاةِ.",
          "soalan_ms": "a) 2- Sebutkan enam sahaja daripada golongan yang berhak menerima zakat (asnaf).",
          "jawapan_ar": "١. الْفَقِيرُ  ٢. الْمِسْكِينُ  ٣. الْعَامِلُ عَلَى الزَّكَاةِ  ٤. الْمُؤَلَّفَةُ قُلُوبُهُمْ  ٥. فِي الرِّقَابِ  ٦. الْغَارِمُ (أَوْ فِي سَبِيلِ اللهِ، اِبْنُ السَّبِيلِ).",
          "jawapan_ms": "1. Fakir, 2. Miskin, 3. Amil, 4. Muallaf, 5. Hamba mukatab, 6. Orang berhutang (atau fi sabilillah, ibnu sabil)."
        },
        {
          "soalan_ar": "ب) ضَعْ عَلاَمَةَ (√) لِلْعِبَارَةِ الصَّحِيحَةِ وَعَلاَمَةَ (X) لِلْعِبَارَةِ الْخَاطِئَةِ:\n١- فِي أَرْبَعِينَ مِنَ الْغَنَمِ شَاةٌ.\n٢- فِي مِائَةٍ وَإِحْدَى وَعِشْرِينَ مِنَ الْغَنَمِ ثَلاَثُ شِيَاهٍ.\n٣- فِي عِشْرِينَ مِثْقَالاً مِنَ الذَّهَبِ نِصْفُ الْعُشْرِ.\n٤- فِي مِائَتَيْ دِرْهَمٍ مِنَ الْوَرِقِ رُبْعُ الْعُشْرِ.",
          "soalan_ms": "b) Letakkan tanda (√) bagi pernyataan betul dan (X) bagi pernyataan salah:\n1- Pada 40 ekor kambing zakatnya seekor kambing.\n2- Pada 121 ekor kambing zakatnya tiga ekor kambing.\n3- Pada 20 mithqal emas kadarnya 5%.\n4- Pada 200 dirham perak kadarnya 2.5%.",
          "jawapan_ar": "١- ( √ )   ٢- ( X )   ٣- ( X )   ٤- ( √ )",
          "jawapan_ms": "1- (√) Betul.\n2- (X) Sepatutnya 2 ekor kambing; 3 ekor kambing pada 201 ekor.\n3- (X) Sepatutnya 2.5% (رُبْعُ الْعُشْرِ).\n4- (√) Betul."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- أَخْرَجَ يُوسُفُ زَكَاةَ الْفِطْرِ قَبْلَ صَلاَةِ الْعِيدِ.\n٢- دَفَعَ الزَّكَاةَ إِلَى الْغَارِمِ فِي مُبَاحٍ وَطَاعَةٍ.\n٣- دَفَعَ زَيْدٌ زَكَاتَهُ إِلَى الْغَنِيِّ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Yusuf mengeluarkan zakat fitrah sebelum solat Hari Raya.\n2- Membayar zakat kepada orang yang berhutang untuk perkara harus dan ketaatan.\n3- Zaid membayar zakatnya kepada orang kaya.",
          "jawapan_ar": "١- يُسَنُّ / أَفْضَلُ.\n٢- يَجُوزُ / تَصِحُّ زَكَاتُهُ.\n٣- لاَ يَجُوزُ / لاَ تَصِحُّ زَكَاتُهُ.",
          "jawapan_ms": "1- Sunat dan waktu paling afdal.\n2- Harus dan sah zakatnya (termasuk asnaf al-gharimin).\n3- Tidak harus dan tidak sah zakatnya."
        }
      ]
    },
    {
      "tahun": 2024,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الأول",
      "tajuk_ar": "أقسام الطهارة والمياه",
      "tajuk_ms": "Pembahagian Toharah & Air",
      "tip": "Dalam bahagian (أ)(١), soalan meminta أَقْسَامَ الطَّهَارَةِ مَعَ الْمِثَالِ لِكُلٍّ. Pastikan anda tulis kedua-dua pembahagian (Wajib & Sunat) berserta satu contoh bagi setiap satunya.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- اُذْكُرْ أَقْسَامَ الطَّهَارَةِ مَعَ الْمِثَالِ لِكُلٍّ.",
          "soalan_ms": "a) 1- Sebutkan pembahagian toharah berserta contoh bagi setiap satunya.",
          "jawapan_ar": "١. وَاجِبٌ: كَالطَّهَارَةِ عَنِ الْحَدَثِ وَالْخَبَثِ.\n٢. مُسْتَحَبٌّ: كَتَجْدِيدِ الْوُضُوءِ وَالأَغْسَالِ الْمَسْنُونَةِ.",
          "jawapan_ms": "1. Wajib: Seperti bersuci daripada hadas dan najis.\n2. Sunat: Seperti memperbaharui wuduk dan mandi-mandi sunat."
        },
        {
          "soalan_ar": "أ) ٢- عَرِّفِ الْحَدَثَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 2- Takrifkan hadas pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: الشَّيْءُ الْحَادِثُ.\nشَرْعًا: يُطْلَقُ عَلَى أَمْرٍ اعْتِبَارِيٍّ يَقُومُ بِالأَعْضَاءِ يَمْنَعُ مِنْ صِحَّةِ الصَّلاَةِ حَيْثُ لاَ مُرَخِّصَ.",
          "jawapan_ms": "Bahasa: Sesuatu perkara yang baharu berlaku.\nSyarak: Perkara maknawi yang dianggap berada pada anggota badan yang menghalang sahnya solat di mana tiada kelonggaran diberikan."
        },
        {
          "soalan_ar": "ب) وَضِّحْ وَاحِدًا فَقَطْ مِنْ أَقْسَامِ الْمَاءِ الْمُتَنَجِّسِ.",
          "soalan_ms": "b) Jelaskan satu sahaja daripada bahagian-bahagian air mutanajjis (air bernajis).",
          "jawapan_ar": "الْمَاءُ الْقَلِيلُ (دُونَ الْقُلَّتَيْنِ) الَّذِي لاَقَتْهُ نَجَاسَةٌ سَوَاءٌ تَغَيَّرَ أَمْ لاَ: فَهُوَ نَجِسٌ وَلاَ يَصِحُّ التَّطْهِيرُ بِهِ. (أَوِ الْمَاءُ الْكَثِيرُ الَّذِي لاَقَتْهُ نَجَاسَةٌ فَتَغَيَّرَ).",
          "jawapan_ms": "Air sedikit (kurang daripada dua kolah) yang terkena najis, sama ada berubah sifatnya atau tidak: hukumnya najis dan tidak sah bersuci dengannya. (Atau air banyak yang terkena najis lalu berubah sifatnya)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- الْوُضُوءُ بِمَاءِ الْبَحْرِ.\n٢- تَوَضَّأَ زَيْدٌ بِالْمَاءِ الْمُشَمَّسِ.\n٣- الطَّهَارَةُ بِالْمَاءِ الْمُتَنَجِّسِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Berwuduk dengan air laut.\n2- Zaid berwuduk dengan air musyammas.\n3- Bersuci dengan air mutanajjis.",
          "jawapan_ar": "١- يَجُوزُ / يَصِحُّ.\n٢- يَصِحُّ وُضُوؤُهُ مَعَ الْكَرَاهَةِ (بِشُرُوطِهِ).\n٣- لاَ يَصِحُّ / حَرَامٌ.",
          "jawapan_ms": "1- Harus dan sah (air laut adalah air mutlak).\n2- Sah wuduknya tetapi makruh menggunakannya pada badan jika cukup syaratnya.\n3- Tidak sah bersuci dengannya."
        }
      ]
    },
    {
      "tahun": 2024,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الثاني",
      "tajuk_ar": "الوضوء وشروطه وفروضه",
      "tajuk_ms": "Wuduk, Syarat & Rukun",
      "tip": "Waktu wajib berniat wuduk adalah serentak dengan permulaan rukun wuduk iaitu membasuh bahagian pertama muka (عِنْدَ أَوَّلِ غَسْلِ جُزْءٍ مِنَ الْوَجْهِ).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الْوُضُوءَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan wuduk pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: اِسْتِعْمَالُ الْمَاءِ فِي أَعْضَاءٍ مَخْصُوصَةٍ.\nشَرْعًا: أَفْعَالٌ مَخْصُوصَةٌ مُفْتَتَحَةٌ بِالنِّيَّةِ.",
          "jawapan_ms": "Bahasa: Menggunakan air pada anggota-anggota tertentu.\nSyarak: Perbuatan-perbuatan tertentu yang dimulakan dengan niat."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ اثْنَيْنِ فَقَطْ مِنْ شُرُوطِ الْوُضُوءِ.",
          "soalan_ms": "a) 2- Sebutkan dua sahaja daripada syarat-syarat wuduk.",
          "jawapan_ar": "١. الْمَاءُ الْمُطْلَقُ.\n٢. عَدَمُ الْحَائِلِ. (أَوْ جَرْيُ الْمَاءِ عَلَى الْعُضْوِ، الإِسْلاَمُ وَالتَّمْيِيزُ).",
          "jawapan_ms": "1. Air mutlak.\n2. Tiada benda yang menghalang air sampai ke kulit. (Atau mengalirkan air ke atas anggota, Islam dan mumayyiz)."
        },
        {
          "soalan_ar": "ب) مَتَى تَجِبُ نِيَّةُ الْوُضُوءِ؟",
          "soalan_ms": "b) Bilakah wajib berniat wuduk?",
          "jawapan_ar": "عِنْدَ أَوَّلِ الْفُرُوضِ كَأَوَّلِ غَسْلِ جُزْءٍ مِنَ الْوَجْهِ.",
          "jawapan_ms": "Ketika permulaan rukun wuduk iaitu ketika mula membasuh bahagian pertama daripada muka."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- غَسَلَ عَبْدُ اللهِ ظَاهِرَ كُلِّ الْوَجْهِ فِي الْوُضُوءِ.\n٢- مَسَحَ زَيْدٌ رَأْسَهُ فِي الْوُضُوءِ قَبْلَ غَسْلِ الْيَدَيْنِ إِلَى الْمِرْفَقَيْنِ.\n٣- مَسَحَ أَحْمَدُ جَمِيعَ الرَّأْسِ فِي الْوُضُوءِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Abdullah membasuh keseluruhan bahagian luar muka dalam wuduk.\n2- Zaid menyapu kepalanya dalam wuduk sebelum membasuh kedua-dua tangan hingga ke siku.\n3- Ahmad menyapu seluruh kepalanya dalam wuduk.",
          "jawapan_ar": "١- فَرْضٌ / رُكْنٌ وَيَصِحُّ.\n٢- لاَ يَصِحُّ وُضُوؤُهُ / بَاطِلٌ (لِتَرْكِ التَّرْتِيبِ).\n٣- سُنَّةٌ / مُسْتَحَبٌّ.",
          "jawapan_ms": "1- Fardu / rukun wuduk dan sah.\n2- Tidak sah wuduknya kerana meninggalkan rukun tertib.\n3- Sunat wuduk."
        }
      ]
    },
    {
      "tahun": 2024,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الثالث",
      "tajuk_ar": "موجبات الغسل وأحكامه",
      "tajuk_ms": "Perkara Mewajibkan Mandi",
      "tip": "Perkara yang mewajibkan mandi semuanya ada 6: 3 dikongsi lelaki & perempuan, dan 3 khusus untuk perempuan (haid, nifas, wiladah). Pastikan anda nyatakan bilangan '3' dalam (أ)(٢).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الْغُسْلَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan mandi (al-ghusl) pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: سَيَلاَنُ الْمَاءِ عَلَى الشَّيْءِ مُطْلَقًا.\nشَرْعًا: سَيَلاَنُ الْمَاءِ عَلَى جَمِيعِ الْبَدَنِ مَعَ النِّيَّةِ.",
          "jawapan_ms": "Bahasa: Mengalirkan air ke atas sesuatu secara mutlak.\nSyarak: Mengalirkan air ke seluruh badan berserta niat."
        },
        {
          "soalan_ar": "أ) ٢- كَمْ عَدَدُ مُوجِبَاتِ الْغُسْلِ الْمُشْتَرَكَةِ بَيْنَ الرِّجَالِ وَالنِّسَاءِ؟ وَاذْكُرْ اثْنَيْنِ فَقَطْ مِنْهَا.",
          "soalan_ms": "a) 2- Berapakah bilangan perkara yang mewajibkan mandi yang dikongsi bersama antara lelaki dan perempuan? Dan sebutkan dua sahaja daripadanya.",
          "jawapan_ar": "عَدَدُهَا ثَلاَثَةٌ. مِنْهَا:\n١. اِلْتِقَاءُ الْخِتَانَيْنِ بِإِدْخَالِ الْحَشَفَةِ فَرْجًا.\n٢. إِنْزَالُ الْمَنِيِّ. (أَوِ الْمَوْتُ لِمُسْلِمٍ غَيْرِ شَهِيدٍ).",
          "jawapan_ms": "Bilangannya ada tiga (3). Dua daripadanya:\n1. Bertemu dua khitan (persetubuhan).\n2. Keluar air mani. (Atau kematian orang Islam yang bukan syahid)."
        },
        {
          "soalan_ar": "ب) فَصِّلْ حُكْمَ مَنِ اجْتَمَعَ عَلَيْهِ أَغْسَالٌ.",
          "soalan_ms": "b) Huraikan hukum bagi orang yang berhimpun ke atasnya beberapa jenis mandi.",
          "jawapan_ar": "١- إِنِ اجْتَمَعَ غُسْلٌ وَاجِبٌ وَمَسْنُونٌ فَنَوَاهُمَا حَصَلاَ جَمِيعًا، وَإِنْ نَوَى أَحَدَهُمَا حَصَلَ مَا نَوَاهُ فَقَطْ.\n٢- إِنِ اجْتَمَعَ غُسْلاَنِ وَاجِبَانِ كَفَى غُسْلٌ وَاحِدٌ بِنِيَّةِ أَحَدِهِمَا.",
          "jawapan_ms": "1- Jika berhimpun mandi wajib dan mandi sunat lalu diniatkan kedua-duanya, terhasil kedua-duanya; jika niat salah satu terhasil yang diniatkan sahaja.\n2- Jika berhimpun dua mandi wajib, memadai satu mandian dengan niat salah satu daripadanya."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- إِيصَالُ الْمَاءِ إِلَى جَمِيعِ الشَّعْرِ وَالْبَشَرَةِ عِنْدَ الْغُسْلِ مِنَ الْجَنَابَةِ.\n٢- الْوُضُوءُ كَامِلاً قَبْلَ الْغُسْلِ مِنَ الْجَنَابَةِ.\n٣- غُسْلُ الْكَافِرِ إِذَا أَسْلَمَ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Menyampaikan air ke seluruh rambut dan kulit ketika mandi junub.\n2- Berwuduk dengan sempurna sebelum mandi junub.\n3- Mandi bagi orang kafir apabila memeluk Islam.",
          "jawapan_ar": "١- فَرْضٌ / رُكْنٌ.\n٢- سُنَّةٌ / مُسْتَحَبٌّ.\n٣- سُنَّةٌ / مَسْنُونٌ.",
          "jawapan_ms": "1- Fardu / rukun mandi.\n2- Sunat mandi.\n3- Sunat (sekiranya dia tidak berjunub ketika kafirnya)."
        }
      ]
    },
    {
      "tahun": 2024,
      "bahagian": "القسم الأول",
      "nombor_ar": "السؤال الرابع",
      "tajuk_ar": "الحيض والنفاس",
      "tajuk_ms": "Haid & Nifas",
      "tip": "Hafal angka tempoh haid & nifas dengan tepat: Haid (minimum 1 hari 1 malam, kebiasaan 6/7 hari, maksimum 15 hari); Nifas (kebiasaan 40 hari, maksimum 60 hari).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الْحَيْضَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan haid pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: السَّيَلاَنُ.\nشَرْعًا: الدَّمُ الْخَارِجُ مِنْ فَرْجِ الْمَرْأَةِ عَلَى سَبِيلِ الصِّحَّةِ مِنْ غَيْرِ سَبَبِ الْوِلاَدَةِ.",
          "jawapan_ms": "Bahasa: Mengalir.\nSyarak: Darah yang keluar dari faraj perempuan secara sihat bukan disebabkan melahirkan anak."
        },
        {
          "soalan_ar": "أ) ٢- كَمْ مُدَّةُ أَقَلِّ زَمَنِ الْحَيْضِ؟ وَكَمْ مُدَّةُ غَالِبِهِ؟",
          "soalan_ms": "a) 2- Berapakah tempoh minimum masa haid? Dan berapakah tempoh kebiasaannya (ghalib)?",
          "jawapan_ar": "أَقَلُّهُ: يَوْمٌ وَلَيْلَةٌ (أَرْبَعٌ وَعِشْرُونَ سَاعَةً فَلَكِيَّةً).\nغَالِبُهُ: سِتُّ أَوْ سَبْعُ أَيَّامٍ بِلَيَالِيهَا.",
          "jawapan_ms": "Minimum: Sehari semalam (24 jam).\nKebiasaan: 6 atau 7 hari berserta malamnya."
        },
        {
          "soalan_ar": "ب) وَضِّحِ الْفَرْقَ بَيْنَ الْحَيْضِ وَالنِّفَاسِ مِنْ حَيْثُ مُدَّةُ أَكْثَرِهِمَا.",
          "soalan_ms": "b) Jelaskan perbezaan antara haid dan nifas dari sudut tempoh maksimum kedua-duanya.",
          "jawapan_ar": "أَكْثَرُ الْحَيْضِ: خَمْسَةَ عَشَرَ يَوْمًا بِلَيَالِيهَا.\nأَكْثَرُ النِّفَاسِ: سِتُّونَ يَوْمًا بِلَيَالِيهَا.",
          "jawapan_ms": "Maksimum haid ialah 15 hari berserta malamnya, manakala maksimum nifas ialah 60 hari berserta malamnya."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- قَرَأَتِ الْحَائِضُ شَيْئًا مِنَ الْقُرْءَانِ الْكَرِيمِ.\n٢- اِسْتَمْتَعَ الزَّوْجُ زَوْجَتَهُ الْحَائِضَ بِمَا فَوْقَ السُّرَّةِ.\n٣- لُبْثُ الْجُنُبِ فِي الْمَسْجِدِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Perempuan haid membaca sesuatu daripada al-Quran al-Karim.\n2- Suami bermesra dengan isterinya yang sedang haid pada bahagian atas pusat.\n3- Orang yang berjunub duduk menetap di dalam masjid.",
          "jawapan_ar": "١- حَرَامٌ.\n٢- يَجُوزُ / لاَ يَحْرُمُ.\n٣- حَرَامٌ.",
          "jawapan_ms": "1- Haram.\n2- Harus dan tidak haram (yang haram ialah antara pusat dan lutut).\n3- Haram."
        }
      ]
    },
    {
      "tahun": 2024,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال الخامس",
      "tajuk_ar": "الصلاة والصلوات المسنونة",
      "tajuk_ms": "Solat Fardu & Solat Sunat",
      "tip": "Kenali nama-nama khusus solat sunat: التَّهَجُّد (malam selepas tidur), الضُّحَى (naik matahari hingga gelincir), الأَوَّابِين (solat al-ghaflah antara Maghrib & Isyak), dan الْوِتْر (sebaik-baik solat sunat tanpa jemaah).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الصَّلاَةَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan solat pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: الدُّعَاءُ بِخَيْرٍ.\nشَرْعًا: أَقْوَالٌ وَأَفْعَالٌ مُفْتَتَحَةٌ بِالتَّكْبِيرِ مُخْتَتَمَةٌ بِالتَّسْلِيمِ بِشَرَائِطَ مَخْصُوصَةٍ.",
          "jawapan_ms": "Bahasa: Doa kebaikan.\nSyarak: Ucapan dan perbuatan yang dimulakan dengan takbir dan diakhiri dengan salam dengan syarat-syarat tertentu."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ شَرَائِطَ وُجُوبِ الصَّلاَةِ الأَرْبَعَةَ.",
          "soalan_ms": "a) 2- Sebutkan empat syarat wajib solat.",
          "jawapan_ar": "١. الإِسْلاَمُ  ٢. الْبُلُوغُ  ٣. الْعَقْلُ  ٤. النَّقَاءُ عَنِ الْحَيْضِ وَالنِّفَاسِ.",
          "jawapan_ms": "1. Islam, 2. Baligh (cukup umur), 3. Berakal, 4. Suci daripada haid dan nifas."
        },
        {
          "soalan_ar": "ب) اِمْلَأِ الْفَرَاغَاتِ بِالإِجَابَةِ الْمُعَدَّةِ الآتِيَةِ: ( الأَوَّابِينَ - الضُّحَى - الْوِتْرُ - التَّهَجُّدِ )\n١- صَلاَةُ _____ تُؤَدَّى فِي اللَّيْلِ بَعْدَ النَّوْمِ.\n٢- وَقْتُ صَلاَةِ _____ مِنِ ارْتِفَاعِ الشَّمْسِ إِلَى الزَّوَالِ.\n٣- صَلاَةُ _____ تُسَمَّى صَلاَةَ الْغَفْلَةِ لِغَفْلَةِ النَّاسِ عَنْهَا.\n٤- أَفْضَلُ النَّوَافِلِ الَّتِي لاَ تُسَنُّ فِيهَا الْجَمَاعَةُ صَلاَةُ _____.",
          "soalan_ms": "b) Isikan tempat kosong dengan jawapan yang disediakan:\n1- Solat _____ ditunaikan pada waktu malam selepas tidur.\n2- Waktu solat _____ bermula daripada naiknya matahari hingga gelincir matahari.\n3- Solat _____ dinamakan solat al-ghaflah kerana kelalaian manusia daripadanya.\n4- Sebaik-baik solat sunat yang tidak disunatkan berjemaah ialah solat _____.",
          "jawapan_ar": "١- التَّهَجُّدِ   ٢- الضُّحَى   ٣- الأَوَّابِينَ   ٤- الْوِتْرُ",
          "jawapan_ms": "1- التَّهَجُّدِ (Tahajjud), 2- الضُّحَى (Dhuha), 3- الأَوَّابِينَ (Awwabin), 4- الْوِتْرُ (Witir)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- صَلَّى الْكَافِرُ صَلاَةَ التَّرَاوِيحِ فِي الْمَسْجِدِ الْوَطَنِيِّ.\n٢- صَلَّتْ فَاطِمَةُ الْعَصْرَ بَعْدَ غُسْلِهَا مِنَ الْحَيْضِ.\n٣- صَلَّى أَحْمَدُ صَلاَةَ الْوِتْرِ ثَلاَثَ رَكَعَاتٍ فِي آخِرِ اللَّيْلِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Orang kafir menunaikan solat Tarawih di Masjid Negara.\n2- Fatimah menunaikan solat Asar selepas mandi wajib daripada haid.\n3- Ahmad menunaikan solat Witir tiga rakaat pada akhir malam.",
          "jawapan_ar": "١- لاَ تَصِحُّ صَلاَتُهُ / بَاطِلَةٌ.\n٢- وَاجِبٌ / تَصِحُّ صَلاَتُهَا.\n٣- سُنَّةٌ / يَجُوزُ (أَدْنَى الْكَمَالِ).",
          "jawapan_ms": "1- Tidak sah solatnya kerana syarat wajib dan sah solat ialah Islam.\n2- Wajib dan sah solatnya.\n3- Sunat / harus (mencapai sekurang-kurang kesempurnaan solat Witir)."
        }
      ]
    },
    {
      "tahun": 2024,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال السادس",
      "tajuk_ar": "مبطلات الصلاة وسجود السهو",
      "tajuk_ms": "Perkara Membatalkan Solat & Sujud Sahwi",
      "tip": "Ingat kaedah penting: Rukun yang tertinggal tidak boleh diganti dengan sujud sahwi semata-mata, sebaliknya wajib didatangkan rukun tersebut dahulu.",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- اُذْكُرْ ثَلاَثَةً فَقَطْ مِنْ مُبْطِلاَتِ الصَّلاَةِ.",
          "soalan_ms": "a) 1- Sebutkan tiga sahaja daripada perkara-perkara yang membatalkan solat.",
          "jawapan_ar": "١. الْكَلاَمُ الْعَمْدُ  ٢. الْعَمَلُ الْكَثِيرُ  ٣. الْحَدَثُ (أَوِ الأَكْلُ وَالشُّرْبُ، الْقَهْقَهَةُ، اِنْكِشَافُ الْعَوْرَةِ).",
          "jawapan_ms": "1. Bercakap dengan sengaja, 2. Pergerakan yang banyak berturut-turut, 3. Berhadas (atau makan dan minum, ketawa terbahak-bahak, terbuka aurat)."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ اثْنَيْنِ فَقَطْ مِنْ مَكْرُوهَاتِ الصَّلاَةِ.",
          "soalan_ms": "a) 2- Sebutkan dua sahaja daripada perkara-perkara makruh dalam solat.",
          "jawapan_ar": "١. الاِلْتِفَاتُ فِي الصَّلاَةِ بِوَجْهِهِ إِلاَّ لِحَاجَةٍ.\n٢. رَفْعُ بَصَرِهِ إِلَى السَّمَاءِ. (أَوِ الْقِيَامُ عَلَى رِجْلٍ وَاحِدَةٍ، الصَّلاَةُ حَاقِنًا).",
          "jawapan_ms": "1. Menoleh muka ke kanan atau kiri tanpa keperluan.\n2. Mendongak pandangan ke langit. (Atau berdiri sebelah kaki, solat dalam keadaan menahan kencing/besar)."
        },
        {
          "soalan_ar": "ب) اِخْتَرِ الإِجَابَةَ الصَّحِيحَةَ مِمَّا بَيْنَ الْقَوْسَيْنِ:\n١- مَنْ عَجَزَ عَنِ الْقِيَامِ فِي الْفَرِيضَةِ صَلَّى _____ ( مُضْطَجِعًا - جَالِسًا - مُسْتَلْقِيًا )\n٢- مَنْ عَجَزَ عَنِ الاِضْطِجَاعِ صَلَّى _____ عَلَى ظَهْرِهِ وَأَخْمَصَاهُ لِلْقِبْلَةِ ( مُضْطَجِعًا - جَالِسًا - مُسْتَلْقِيًا )\n٣- إِذَا شَكَّ الْمُصَلِّي فِي عَدَدِ مَا أَتَى بِهِ مِنَ الرَّكَعَاتِ أَهِيَ ثَالِثَةٌ أَمْ رَابِعَةٌ بَنَى عَلَى _____ وَهُوَ الْعَدَدُ الأَقَلُّ ( الْيَقِينِ - الظَّنِّ - الشَّكِّ )\n٤- مَحَلُّ سُجُودِ السَّهْوِ بَعْدَ التَّشَهُّدِ وَ _____ السَّلاَمِ ( بَعْدَ - قَبْلَ - أَثْنَاءَ )",
          "soalan_ms": "b) Pilih jawapan yang betul di dalam kurungan:\n1- Sesiapa tidak mampu berdiri dalam solat fardu hendaklah solat _____.\n2- Sesiapa tidak mampu mengiring hendaklah solat _____ di atas belakangnya dengan tapak kaki ke arah kiblat.\n3- Jika orang solat ragu bilangan rakaat sama ada tiga atau empat, hendaklah dia membina atas _____ iaitu bilangan yang lebih sedikit.\n4- Tempat sujud sahwi ialah selepas tasyahud akhir dan _____ salam.",
          "jawapan_ar": "١- جَالِسًا   ٢- مُسْتَلْقِيًا   ٣- الْيَقِينِ   ٤- قَبْلَ",
          "jawapan_ms": "1- جَالِسًا (Duduk), 2- مُسْتَلْقِيًا (Menelentang), 3- الْيَقِينِ (Keyakinan), 4- قَبْلَ (Sebelum)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- تَكَلَّمَ أَحْمَدُ بِكَلاَمٍ قَلِيلٍ نَاسِيًا فِي الصَّلاَةِ.\n٢- صَلَّى يُوسُفُ وَأَمَامَهُ سُتْرَةٌ مِنْ جِدَارٍ.\n٣- صَلَّى زَيْدٌ وَتَرَكَ فَرْضًا وَاحِدًا فِي صَلاَتِهِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Ahmad bercakap dengan percakapan yang sedikit kerana lupa di dalam solat.\n2- Yusuf menunaikan solat dan di hadapannya ada penghadang/sutrah berupa dinding.\n3- Zaid menunaikan solat dan meninggalkan satu rukun di dalam solatnya.",
          "jawapan_ar": "١- لاَ تَبْطُلُ صَلاَتُهُ / صَحِيحَةٌ.\n٢- سُنَّةٌ / يُسَنُّ.\n٣- لاَ تَصِحُّ صَلاَتُهُ / بَاطِلَةٌ (لاَ يَنُوبُ عَنْهُ سُجُودُ السَّهْوِ).",
          "jawapan_ms": "1- Tidak batal solatnya kerana percakapan sedikit dan terlupa.\n2- Sunat meletakkan sutrah di hadapan ketika solat.\n3- Tidak sah solatnya jika tidak didatangkan semula rukun itu."
        }
      ]
    },
    {
      "tahun": 2024,
      "bahagian": "القسم الثاني",
      "nombor_ar": "السؤال السابع",
      "tajuk_ar": "زكاة المواشي",
      "tajuk_ms": "Zakat Binatang Ternakan",
      "tip": "Syarat khusus zakat ternakan yang membezakannya daripada zakat emas/perak ialah السَّوْمُ (meragut rumput bebas di padang rumput sepanjang tahun tanpa kos makanan).",
      "pecahan": [
        {
          "soalan_ar": "أ) ١- عَرِّفِ الزَّكَاةَ لُغَةً وَشَرْعًا.",
          "soalan_ms": "a) 1- Takrifkan zakat pada bahasa dan istilah syarak.",
          "jawapan_ar": "لُغَةً: النُّمُوُّ وَالْبَرَكَةُ وَزِيَادَةُ الْخَيْرِ.\nشَرْعًا: اِسْمٌ لِقَدْرٍ مَخْصُوصٍ مِنْ مَالٍ مَخْصُوصٍ يَجِبُ صَرْفُهُ لأَصْنَافٍ مَخْصُوصَةٍ بِشَرَائِطَ مَخْصُوصَةٍ.",
          "jawapan_ms": "Bahasa: Subur, berkat, dan bertambah kebaikan.\nSyarak: Nama bagi suatu kadar tertentu daripada harta tertentu yang wajib disalurkan kepada golongan tertentu dengan syarat-syarat tertentu."
        },
        {
          "soalan_ar": "أ) ٢- اُذْكُرْ ثَلاَثَةً فَقَطْ مِنْ شَرَائِطِ وُجُوبِ زَكَاةِ الْمَوَاشِي.",
          "soalan_ms": "a) 2- Sebutkan tiga sahaja daripada syarat-syarat wajib zakat binatang ternakan (al-mawasyi).",
          "jawapan_ar": "١. الإِسْلاَمُ  ٢. الْحُرِّيَّةُ  ٣. الْمِلْكُ التَّامُّ (أَوِ النِّصَابُ، الْحَوْلُ، السَّوْمُ).",
          "jawapan_ms": "1. Islam, 2. Merdeka, 3. Pemilikan sempurna (atau mencapai nisab, genap haul setahun, meragut bebas / al-sawm)."
        },
        {
          "soalan_ar": "ب) ضَعْ عَلاَمَةَ (√) لِلْعِبَارَةِ الصَّحِيحَةِ وَعَلاَمَةَ (X) لِلْعِبَارَةِ الْخَاطِئَةِ:\n١- فِي خَمْسٍ مِنَ الإِبِلِ شَاتَانِ.\n٢- فِي خَمْسَ عَشْرَةَ مِنَ الإِبِلِ ثَلاَثُ شِيَاهٍ.\n٣- فِي ثَلاَثِينَ مِنَ الْبَقَرِ تَبِيعٌ.\n٤- فِي كُلِّ أَرْبَعِينَ مِنَ الْبَقَرِ تَبِيعَانِ.",
          "soalan_ms": "b) Letakkan tanda (√) bagi pernyataan betul dan (X) bagi pernyataan salah:\n1- Pada 5 ekor unta zakatnya dua ekor kambing.\n2- Pada 15 ekor unta zakatnya tiga ekor kambing.\n3- Pada 30 ekor lembu zakatnya seekor tabi' (anak lembu jantan setahun).\n4- Pada setiap 40 ekor lembu zakatnya dua ekor tabi'.",
          "jawapan_ar": "١- ( X )   ٢- ( √ )   ٣- ( √ )   ٤- ( X )",
          "jawapan_ms": "1- (X) Sepatutnya seekor kambing (شَاةٌ).\n2- (√) Betul.\n3- (√) Betul.\n4- (X) Sepatutnya seekor musinnah (مُسِنَّةٌ — lembu betina 2 tahun)."
        },
        {
          "soalan_ar": "ج) بَيِّنِ الْحُكْمَ فِيمَا يَأْتِي:\n١- دَفَعَ الْكَافِرُ زَكَاتَهُ إِلَى الْمُسْلِمِ.\n٢- دَفَعَ يُوسُفُ زَكَاةَ مِلْكِهِ النَّاقِصِ عَنِ النِّصَابِ فِي الْحَوْلِ.\n٣- دَفَعَ أَحْمَدُ زَكَاتَهُ إِلَى الْمِسْكِينِ.",
          "soalan_ms": "c) Nyatakan hukum bagi perkara berikut:\n1- Orang kafir membayar zakatnya kepada orang Islam.\n2- Yusuf membayar zakat bagi hartanya yang tidak cukup nisab dalam tempoh haul.\n3- Ahmad membayar zakatnya kepada orang miskin.",
          "jawapan_ar": "١- لاَ تَصِحُّ زَكَاتُهُ.\n٢- لاَ تَجِبُ عَلَيْهِ الزَّكَاةُ (تُعْتَبَرُ صَدَقَةً تَطَوُّعًا).\n٣- يَجُوزُ / تَصِحُّ زَكَاتُهُ.",
          "jawapan_ms": "1- Tidak sah zakatnya kerana syarat wajib dan sah zakat ialah Islam.\n2- Tidak wajib zakat ke atasnya kerana belum mencapai nisab.\n3- Harus dan sah zakatnya (miskin adalah asnaf zakat)."
        }
      ]
    }
  ],
  "nota": [
    {
      "penggal": "Penggal 1",
      "bab": "Bab 1: Toharah",
      "tajuk_ms": "Takrif Toharah, Hadas & Khabath",
      "isi_ar": "الطَّهَارَةُ شَرْعًا: ارْتِفَاعُ الْمَنْعِ الْمُتَرَتِّبِ عَلَى الْحَدَثِ وَالنَّجَسِ.\nأَنْوَاعُ الْحَدَثِ: أَصْغَرُ (مَا نَقَضَ الْوُضُوءَ)، مُتَوَسِّطٌ (جِمَاعٌ أَوْ إِنْزَالٌ)، أَكْبَرُ (حَيْضٌ أَوْ نِفَاسٌ).",
      "isi_ms": "Toharah pada syarak ialah menghilangkan halangan yang terhasil kerana hadas dan najis. Hadas terbahagi kepada tiga: Hadas kecil (batal wuduk), hadas pertengahan (persetubuhan/keluar mani), dan hadas besar (haid/nifas)."
    },
    {
      "penggal": "Penggal 1",
      "bab": "Bab 2: Jenis Air",
      "tajuk_ms": "7 Sumber Air Bersuci & 4 Bahagian Air",
      "isi_ar": "أَنْوَاعُ الْمِيَاهِ السَّبْعَةُ: مَاءُ السَّمَاءِ، الْبَحْرِ، النَّهْرِ، الْبِئْرِ، الْعَيْنِ، الثَّلْجِ، الْبَرَدِ.\nأَقْسَامُ الْمِيَاهِ أَرْبَعَةٌ: الْمُطْلَقُ (طَاهِرٌ مُطَهِّرٌ)، الْمُشَمَّسُ (مَكْرُوهٌ بِشُرُوطٍ)، الْمُسْتَعْمَلُ (طَاهِرٌ غَيْرُ مُطَهِّرٍ)، الْمُتَنَجِّسُ.",
      "isi_ms": "Tujuh jenis air bersuci: air hujan, laut, sungai, telaga, mata air, salji, dan embun. Empat bahagian air: Air Mutlak (suci lagi menyucikan), Air Musyammas (makruh pada badan jika cukup 3 syarat), Air Musta'mal (suci tetapi tidak menyucikan), dan Air Mutanajjis (bernajis)."
    },
    {
      "penggal": "Penggal 1",
      "bab": "Bab 3 & 4: Siwak & Wuduk",
      "tajuk_ms": "Rukun Wuduk (6) & Sunat Wuduk (10)",
      "isi_ar": "فُرُوضُ الْوُضُوءِ سِتَّةٌ: النِّيَّةُ عِنْدَ غَسْلِ الْوَجْهِ، غَسْلُ الْوَجْهِ، غَسْلُ الْيَدَيْنِ إِلَى الْمِرْفَقَيْنِ، مَسْحُ بَعْضِ الرَّأْسِ، غَسْلُ الرِّجْلَيْنِ مَعَ الْكَعْبَيْنِ، التَّرْتِيبُ.",
      "isi_ms": "Rukun wuduk ada 6 perkara: Niat ketika membasuh muka, membasuh muka, membasuh kedua tangan hingga siku, menyapu sebahagian kepala, membasuh kedua kaki berserta buku lali, dan tertib."
    },
    {
      "penggal": "Penggal 1",
      "bab": "Bab 1–5: Solat Fardu & Sunat",
      "tajuk_ms": "Syarat Wajib, Syarat Sah & Rukun Solat (18)",
      "isi_ar": "شَرَائِطُ وُجُوبِ الصَّلاَةِ أَرْبَعَةٌ: الإِسْلاَمُ، الْبُلُوغُ، الْعَقْلُ، النَّقَاءُ عَنِ الْحَيْضِ وَالنِّفَاسِ.\nأَرْكَانُ الصَّلاَةِ ثَمَانِيَةَ عَشَرَ رُكْنًا أَوَّلُهَا النِّيَّةُ وَآخِرُهَا التَّرْتِيبُ.",
      "isi_ms": "Syarat wajib solat ada 4: Islam, baligh, berakal, dan suci daripada haid serta nifas. Syarat sah sebelum solat ada 5, manakala rukun solat ada 18 bermula dengan niat dan diakhiri dengan tertib."
    },
    {
      "penggal": "Semester 2",
      "bab": "Fasal 6–8: Batal Wuduk, Mandi & Tayamum",
      "tajuk_ms": "Rukun Mandi (3) & Rukun Tayamum (5)",
      "isi_ar": "فَرَائِضُ الْغُسْلِ ثَلاَثَةٌ: النِّيَّةُ، إِزَالَةُ النَّجَاسَةِ (عَلَى الضَّعِيفِ)، إِيصَالُ الْمَاءِ إِلَى جَمِيعِ الشَّعْرِ وَالْبَشَرَةِ.\nأَرْكَانُ التَّيَمُّمِ خَمْسَةٌ: نَقْلُ التُّرَابِ، النِّيَّةُ (اسْتِبَاحَةُ الصَّلاَةِ)، مَسْحُ الْوَجْهِ، مَسْحُ الْيَدَيْنِ مَعَ الْمِرْفَقَيْنِ، التَّرْتِيبُ.",
      "isi_ms": "Rukun mandi wajib ada 3 (niat, hilangkan najis pada pendapat lemah, meratakan air ke seluruh rambut dan kulit). Rukun tayamum ada 5: memindahkan debu, niat mengharuskan solat, menyapu muka, menyapu dua tangan hingga siku, dan tertib."
    },
    {
      "penggal": "Semester 2",
      "bab": "Fasal 9–10: Najis, Haid & Nifas",
      "tajuk_ms": "Cara Menyucikan Najis & Tempoh Haid/Nifas",
      "isi_ar": "أَقَلُّ الْحَيْضِ يَوْمٌ وَلَيْلَةٌ، غَالِبُهُ سِتٌّ أَوْ سَبْعٌ، وَأَكْثَرُهُ خَمْسَةَ عَشَرَ يَوْمًا. أَكْثَرُ النِّفَاسِ سِتُّونَ يَوْمًا وَغَالِبُهُ أَرْبَعُونَ يَوْمًا.",
      "isi_ms": "Najis mukhaffafah (kencing bayi lelaki bawah 2 tahun yang hanya minum susu ibu) disucikan dengan renjisan air; najis mughallazah dibasuh 7 kali (sekali air tanah). Haid minimum 24 jam, maksimum 15 hari; Nifas maksimum 60 hari."
    },
    {
      "penggal": "Semester 2",
      "bab": "Fasal 16–19: Waktu Makruh, Jemaah & Jenazah",
      "tajuk_ms": "5 Waktu Makruh Solat & 7 Rukun Solat Jenazah",
      "isi_ar": "أَرْكَانُ الصَّلاَةِ عَلَى الْمَيِّتِ سَبْعَةٌ: النِّيَّةُ، قِيَامُ قَادِرٍ، أَرْبَعُ تَكْبِيرَاتٍ، قِرَاءَةُ الْفَاتِحَةِ، الصَّلاَةُ عَلَى النَّبِيِّ، الدُّعَاءُ لِلْمَيِّتِ، السَّلاَمُ.",
      "isi_ms": "Solat tanpa sebab dimakruhkan pada 5 waktu (selepas Subuh, ketika terbit matahari, ketika istiwa, selepas Asar, ketika terbenam matahari). Solat jenazah mempunyai 7 rukun dan 4 kewajipan fardu kifayah (mandi, kafan, solat, kebumi)."
    },
    {
      "penggal": "Semester 2",
      "bab": "Fasal 20: Zakat",
      "tajuk_ms": "Nisab Harta & 8 Asnaf Penerima Zakat",
      "isi_ar": "تَجِبُ الزَّكَاةُ فِي خَمْسَةِ أَشْيَاءَ: الْمَوَاشِي، الأَثْمَانُ (الذَّهَبُ ٢٠ مِثْقَالاً وَالْفِضَّةُ ٢٠٠ دِرْهَمٍ)، الزُّرُوعُ وَالثِّمَارُ (٥ أَوْسُقٍ)، عُرُوضُ التِّجَارَةِ.",
      "isi_ms": "Zakat harta wajib pada 5 jenis: Ternakan (unta 5, lembu 30, kambing 40), emas (20 mithqal / ±84g) & perak (200 dirham / ±588g) pada kadar 2.5%, tanaman (5 wasaq — 10% air hujan / 5% siraman), dan perniagaan (2.5%)."
    }
  ]
};
  let allQuestions = [];
  let allNotes = [];
  let showTranslations = true;
  let showAnswers = false;

  const questionsContainer = document.getElementById('questions-container');
  const notesContainer = document.getElementById('notes-container');
  const filterTahun = document.getElementById('filter-tahun');
  const filterBahagian = document.getElementById('filter-bahagian');
  const searchInput = document.getElementById('search-input');
  const filterPenggal = document.getElementById('filter-penggal');
  const btnToggleTrans = document.getElementById('toggle-all-trans');
  const btnToggleAns = document.getElementById('toggle-all-ans');

  // Navigasi Tab
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const targetTab = link.dataset.tab;
      document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.hidden = true;
        panel.classList.remove('active');
      });

      const activePanel = document.getElementById(
        targetTab === 'soalan' ? 'bank-soalan' :
        targetTab === 'nota' ? 'nota-ringkas' : 'panduan-kata-kunci'
      );
      if (activePanel) {
        activePanel.hidden = false;
        activePanel.classList.add('active');
      }
    });
  });

  // Muat Data JSON
  fetch('data/feqah.json')
    .then(res => {
      if (!res.ok) throw new Error('Gagal memuatkan fail data/feqah.json');
      return res.json();
    })
    .then(data => {
      allQuestions = data.soalan || [];
      allNotes = data.nota || [];
      document.getElementById('stat-soalan').textContent = allQuestions.length;
      renderQuestions();
      renderNotes();
    })
    .catch(err => {
      console.warn('Gagal memuatkan data/feqah.json; menggunakan data terbenam.', err);
      allQuestions = embeddedData.soalan || [];
      allNotes = embeddedData.nota || [];
      document.getElementById('stat-soalan').textContent = allQuestions.length;
      renderQuestions();
      renderNotes();
    });

  function renderQuestions() {
    const tahunVal = filterTahun.value;
    const bahagianVal = filterBahagian.value;
    const query = searchInput.value.trim().toLowerCase();

    const filtered = allQuestions.filter(item => {
      const matchTahun = tahunVal === 'semua' || String(item.tahun) === tahunVal;
      const matchBahagian = bahagianVal === 'semua' || item.bahagian === bahagianVal;
      const combinedText = `${item.tajuk_ms} ${item.tajuk_ar} ${JSON.stringify(item.pecahan)}`.toLowerCase();
      const matchQuery = !query || combinedText.includes(query);
      return matchTahun && matchBahagian && matchQuery;
    });

    if (filtered.length === 0) {
      questionsContainer.innerHTML = `<div class="q-card"><p>Tiada soalan yang sepadan dengan carian atau tapisan anda.</p></div>`;
      return;
    }

    questionsContainer.innerHTML = filtered.map(q => {
      const subHtml = q.pecahan.map(sub => `
        <div class="subq-item">
          <p class="ar-text" lang="ar" dir="rtl">${sub.soalan_ar}</p>
          <div class="ms-trans ${showTranslations ? '' : 'hidden'}">
            <strong>Terjemahan:</strong> ${sub.soalan_ms}
          </div>
          <div class="ans-box ${showAnswers ? '' : 'hidden'}">
            <span class="ans-label">Rujukan Jawapan (Buku Teks)</span>
            ${sub.jawapan_ar ? `<p class="ans-ar" lang="ar" dir="rtl">${sub.jawapan_ar}</p>` : ''}
            <p class="ans-ms">${sub.jawapan_ms}</p>
          </div>
        </div>
      `).join('');

      return `
        <article class="q-card">
          <div class="q-card-top">
            <div class="q-badges">
              <span class="badge-year">SMU ${q.tahun}</span>
              <span class="badge-sec">${q.bahagian}</span>
              <span class="badge-topic">${q.tajuk_ms}</span>
            </div>
            <h3 class="q-title-ar" lang="ar" dir="rtl">${q.nombor_ar} (٢٠ درجة)</h3>
          </div>
          ${subHtml}
          <div class="tip-box ${showAnswers ? '' : 'hidden'}">
            <strong>💡 Tip Menjawab:</strong> ${q.tip}
          </div>
          <div class="card-controls">
            <button type="button" class="btn btn-outline btn-single-trans">Togol Terjemahan</button>
            <button type="button" class="btn btn-primary btn-single-ans">Togol Jawapan & Tip</button>
          </div>
        </article>
      `;
    }).join('');

    // Butang kawalan individu pada setiap kad
    document.querySelectorAll('.q-card').forEach(card => {
      card.querySelector('.btn-single-trans').addEventListener('click', () => {
        card.querySelectorAll('.ms-trans').forEach(el => el.classList.toggle('hidden'));
      });
      card.querySelector('.btn-single-ans').addEventListener('click', () => {
        card.querySelectorAll('.ans-box, .tip-box').forEach(el => el.classList.toggle('hidden'));
      });
    });
  }

  function renderNotes() {
    const penggalVal = filterPenggal.value;
    const filteredNotes = allNotes.filter(n => penggalVal === 'semua' || n.penggal === penggalVal);

    notesContainer.innerHTML = filteredNotes.map(n => `
      <article class="note-card">
        <span class="note-term">${n.penggal} • ${n.bab}</span>
        <h3>${n.tajuk_ms}</h3>
        <p class="ar-text" lang="ar" dir="rtl">${n.isi_ar}</p>
        <p class="ans-ms">${n.isi_ms}</p>
      </article>
    `).join('');
  }

  // Event Listeners Penapis
  filterTahun.addEventListener('change', renderQuestions);
  filterBahagian.addEventListener('change', renderQuestions);
  searchInput.addEventListener('input', renderQuestions);
  filterPenggal.addEventListener('change', renderNotes);

  btnToggleTrans.addEventListener('click', () => {
    showTranslations = !showTranslations;
    btnToggleTrans.textContent = showTranslations ? 'Sembunyi Semua Terjemahan' : 'Papar Semua Terjemahan';
    btnToggleTrans.setAttribute('aria-pressed', String(showTranslations));
    renderQuestions();
  });

  btnToggleAns.addEventListener('click', () => {
    showAnswers = !showAnswers;
    btnToggleAns.textContent = showAnswers ? 'Sembunyi Semua Jawapan & Tip' : 'Papar Semua Jawapan & Tip';
    btnToggleAns.setAttribute('aria-pressed', String(showAnswers));
    renderQuestions();
  });
});
