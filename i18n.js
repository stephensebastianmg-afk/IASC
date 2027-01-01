// Indonesian switch. English is the source text on every page; this file swaps what is on screen and swaps it back.
// To fix a translation, edit the line in WORDS (exact sentences) or RULES (sentences with numbers or names in them).
(function () {
  const WORDS = {
    "Our Jakarta model and how well it did": "Model Jakarta kami dan hasilnya",
    "About 7 in 10 of its warnings were false alarms.": "Sekitar 7 dari 10 peringatannya palsu.",
    "Retested on 2021 to 2024, it caught 51 of 75 high-flow days with 121 false alarms.": "Diuji ulang pada 2021 sampai 2024, model ini menangkap 51 dari 75 hari berdebit tinggi dengan 121 peringatan palsu.",
    "Warning only when the river is already high caught 27 with 48 false alarms.": "Aturan memperingatkan hanya saat sungai sudah tinggi menangkap 27 dengan 48 peringatan palsu.",
    "Paste a flood message": "Tempel pesan banjir", "Read message": "Baca pesan",
    // header and settings
    "Pages": "Halaman", "How it works": "Cara kerja", "Limits": "Batas", "Route map": "Peta rute", "Who's trapped": "Siapa terjebak", "Tests": "Pengujian",
    "Depth limits": "Batas kedalaman", "Light mode": "Mode terang", "Dark mode": "Mode gelap", "Reset to defaults": "Kembalikan ke awal", "Done": "Selesai",
    "Wheelchair": "Kursi roda", "Walking, cautious": "Jalan hati-hati", "Walking": "Jalan kaki",
    "Manual or powered chair": "Kursi roda manual atau listrik", "Elderly, or with a child": "Lansia, atau bersama anak", "Normal walking": "Berjalan biasa",
    "How deep the water can be before each traveller cannot pass, from 1 to 60 cm.": "Kedalaman air saat tiap pengguna jalan tidak bisa lewat, dari 1 sampai 60 cm.",
    "Changes apply straight away and are saved in this browser.": "Perubahan langsung berlaku dan disimpan di browser ini.",
    "Zoom in": "Perbesar", "Zoom out": "Perkecil", "made": "dibuat", "metres": "meter",

    // home page
    "Clearway: can you get through?": "Clearway: bisakah Anda lewat?", "Can you get through?": "Bisakah Anda lewat?",
    "Flood-aware routes for wheelchair users and pedestrians in Pluit and Penjaringan.": "Rute yang memperhitungkan banjir untuk pengguna kursi roda dan pejalan kaki di Pluit dan Penjaringan.", "Move the water slider and see who it stops.": "Geser ketinggian air dan lihat siapa yang terhalang.",
    "Open the map": "Buka peta", "Water on the road": "Air di jalan", "Can pass": "Bisa lewat", "Blocked": "Terhalang",
    "The default limits are our own assumptions, not measured standards.": "Batas awalnya adalah asumsi kami sendiri, bukan standar terukur.", "You can change them under Depth limits.": "Anda bisa mengubahnya di Batas kedalaman.",
    "A staff gauge from 0 to 60 centimetres.": "Papan ukur air dari 0 sampai 60 sentimeter.", "Water rises up it and passes the depth limit of each traveller.": "Air naik melewati batas kedalaman tiap pengguna jalan.",
    "Water looks different from a wheelchair.": "Dari kursi roda, air terlihat berbeda.",
    "The same flood can be a puddle to one traveller and a wall to another.": "Banjir yang sama bisa hanya genangan bagi satu orang dan tembok bagi yang lain.", "Clearway plans around that, for each person.": "Clearway menyusun rute sesuai kondisi tiap orang.",
    "A street grid.": "Denah jalan.", "A flood covers the straight route from A to B, so the route goes around it.": "Banjir menutup jalan lurus dari A ke B, jadi rutenya memutar.",
    "for a wheelchair": "untuk kursi roda",
    "Pick a place": "Pilih tempat", "Start in Pluit, or search another area.": "Mulai di Pluit, atau cari daerah lain.", "Clearway loads its streets and paths from OpenStreetMap.": "Clearway memuat jalan dan jalurnya dari OpenStreetMap.",
    "Mark the water": "Tandai genangan", "Click a road where it is flooded, then set the depth and how far the water spreads.": "Klik jalan yang banjir, lalu atur kedalaman dan seberapa jauh airnya meluas.", "One spot, not the whole street.": "Satu titik, bukan seluruh jalan.",
    "Get a route that fits": "Dapatkan rute yang sesuai", "Each traveller gets turn-by-turn directions that stay under their depth limit, and a link to send to someone else.": "Tiap pengguna jalan mendapat petunjuk belokan demi belokan yang tetap di bawah batas kedalamannya, serta tautan untuk dikirim ke orang lain.", "If no route exists, it says so.": "Jika tidak ada rute, aplikasi akan mengatakannya.",
    "More than a route": "Lebih dari sekadar rute", "Moving water": "Air mengalir", "Even shallow water can knock you over when it is moving.": "Air dangkal pun bisa menjatuhkan Anda jika mengalir.", "Tell the map if it is flowing, and it becomes more careful.": "Beri tahu peta jika airnya mengalir, dan rutenya akan lebih hati-hati.",
    "When to leave": "Kapan harus berangkat", "If the water is still rising, see how long you have before your way through closes.": "Jika air masih naik, lihat sisa waktu sebelum jalan Anda tertutup.",
    "Your street can be dry and you can still be stuck.": "Jalan di depan rumah bisa kering tetapi Anda tetap terjebak.", "See where that happens.": "Lihat di mana itu terjadi.",
    "What it can't do yet": "Yang belum bisa dilakukan",
    "Floods are mostly entered by hand.": "Data banjir sebagian besar dimasukkan sendiri.",
    "In Jakarta it also asks PetaBencana for flooded areas, but that service does not always answer, and it reports whole neighbourhoods.": "Di Jakarta, aplikasi juga meminta data wilayah banjir dari PetaBencana, tetapi layanan itu tidak selalu merespons dan datanya per wilayah.", "A road with no mark is not proven dry.": "Jalan tanpa tanda belum tentu kering.",
    "The default depth limits are assumptions.": "Batas kedalaman awal adalah asumsi.", "They are our own choices, not measured standards, which is why you can change them.": "Itu pilihan kami sendiri, bukan standar terukur, karena itu Anda bisa mengubahnya.",
    "River warnings are not street warnings.": "Peringatan sungai bukan peringatan jalan.", "RiverWatch looks at river flow, not flooding on a street.": "RiverWatch melihat debit sungai, bukan banjir di jalan.", "The Jakarta model raises many false alarms, and the other cities show a forecast comparison that has not been tested against real floods.": "Model Jakarta sering memberi peringatan palsu, dan kota lain hanya menampilkan perbandingan prakiraan yang belum diuji dengan banjir sungguhan.", "Neither is an official warning.": "Keduanya bukan peringatan resmi.",
    "Maps can be incomplete.": "Peta bisa saja tidak lengkap.", "Routes are only as good as the OpenStreetMap data for that area, and unnamed paths show up as \"Unnamed path\".": "Rute hanya sebaik data OpenStreetMap di daerah itu, dan jalur tanpa nama tampil sebagai \"Jalur tanpa nama\".",
    "Check a route before you leave.": "Cek rute sebelum berangkat.", "See RiverWatch": "Lihat RiverWatch", "See the tests": "Lihat pengujian",
    "Prototype by Northshore Mobility.": "Prototipe oleh Northshore Mobility.", "Jakarta demo (Pluit).": "Demo Jakarta (Pluit).", "Last area loaded on the map.": "Daerah terakhir yang dimuat di peta.", "Last area loaded on the map": "Daerah terakhir yang dimuat di peta",

    // route map
    "Clearway map": "Peta Clearway", "Search for your area": "Cari daerah Anda", "Search for a place": "Cari tempat", "Search": "Cari",
    "Use this view": "Pakai tampilan ini", "Jakarta demo": "Demo Jakarta", "Map with route": "Peta dengan rute", "Search a place to begin.": "Cari tempat untuk memulai.",
    "Your route": "Rute Anda", "Too deep": "Terlalu dalam", "Wet but OK": "Basah tapi bisa lewat", "Usual way": "Jalan biasa", "✕ Barrier": "✕ Penghalang",
    "Press Jakarta demo, or search for your area.": "Tekan Demo Jakarta, atau cari daerah Anda.",
    "Tap a road on the map to put water on it.": "Ketuk jalan di peta untuk menandai genangan.", "The blue line is your way round.": "Garis biru adalah jalan memutar Anda.",
    "Tap the spot on a road that is blocked, for example steps or a broken kerb.": "Ketuk titik jalan yang terhalang, misalnya tangga atau trotoar rusak.",
    "Tap the map where you are starting.": "Ketuk peta di titik awal Anda.", "Tap the map where you want to go.": "Ketuk peta di tempat tujuan Anda.",
    "Who is travelling?": "Siapa yang bepergian?", "Who is travelling": "Siapa yang bepergian",
    "What is in the way?": "Apa yang menghalangi?", "Choose what a tap on the map does.": "Pilih fungsi ketukan pada peta.", "What a tap on the map does": "Fungsi ketukan pada peta",
    "Add water": "Tambah genangan", "Add barrier": "Tambah penghalang", "Move start (A)": "Pindah awal (A)", "Move end (B)": "Pindah tujuan (B)",
    "Who cannot get past it?": "Siapa yang tidak bisa melewatinya?",
    "Wheelchairs (steps, broken kerb)": "Kursi roda (tangga, trotoar rusak)",
    "Everyone (road closed, deep hole)": "Semua orang (jalan ditutup, lubang dalam)",
    "How deep:": "Kedalaman:", "Common depths": "Kedalaman umum", "Ankle 10": "Mata kaki 10", "Shin 25": "Betis 25", "Knee 50": "Lutut 50", "Waist 100": "Pinggang 100",
    "Wide or moving water": "Genangan luas atau air mengalir", "Reaches": "Menjangkau", "from where you tap": "dari titik yang diketuk",
    "Is it moving?": "Apakah airnya mengalir?", "Watch something floating.": "Lihat benda yang mengapung.",
    "No, it is still": "Tidak, airnya diam", "Yes, slower than you walk": "Ya, lebih pelan dari langkah kaki", "Yes, faster than you walk": "Ya, lebih cepat dari langkah kaki",
    "No water marked yet.": "Belum ada genangan yang ditandai.",
    "Directions and sharing": "Petunjuk arah dan berbagi", "Read aloud": "Bacakan", "Copy directions": "Salin petunjuk", "Send on WhatsApp": "Kirim lewat WhatsApp", "Copy link to this map": "Salin tautan peta ini",
    "Is the water still rising?": "Apakah airnya masih naik?", "Rising by": "Naik", "Move the slider to see how long you have.": "Geser untuk melihat sisa waktu Anda.",
    "More ways to set start and end": "Cara lain menentukan awal dan tujuan", "Start at my location": "Mulai dari lokasi saya", "Swap A and B": "Tukar A dan B", "Tap the map centre": "Ketuk tengah peta",
    "Type a destination nearby": "Ketik tujuan di sekitar sini", "Destination name in this area": "Nama tujuan di daerah ini", "Set as end": "Jadikan tujuan",
    "Try some example reports": "Coba contoh laporan", "Invented for the Jakarta demo, not live reports.": "Dibuat untuk demo Jakarta, bukan laporan langsung.", "Ticking one floods the whole street.": "Mencentang satu laporan menggenangi seluruh jalan itu.",
    "About this map": "Tentang peta ini", "Roads come from OpenStreetMap.": "Data jalan berasal dari OpenStreetMap.",
    "A road with no mark may still be flooded or blocked.": "Jalan tanpa tanda bisa saja tetap banjir atau terhalang.", "Always check the street yourself.": "Selalu periksa sendiri jalannya.",
    "In Jakarta, this page also asks PetaBencana for flooded areas.": "Di Jakarta, halaman ini juga meminta data wilayah banjir dari PetaBencana.", "They only show here when that service answers.": "Data itu hanya muncul jika layanannya merespons.",
    "The depth limits are our own assumptions, not measured standards.": "Batas kedalaman ini adalah asumsi kami sendiri, bukan standar terukur.", "Change them under Depth limits.": "Ubah di Batas kedalaman.",
    "See how it was tested": "Lihat cara pengujiannya", "Map data © OpenStreetMap contributors.": "Data peta © kontributor OpenStreetMap.", "Search by Nominatim.": "Pencarian oleh Nominatim.",

    // example reports
    "Knee-deep water on Pluit Utara Raya near the park, motorbikes are stalling": "Air selutut di Pluit Utara Raya dekat taman, motor mogok",
    "Ankle-deep on Pluit Permai, you can still get through slowly": "Semata kaki di Pluit Permai, masih bisa lewat pelan-pelan",
    "Water up to the calf on Pluit Indah Raya, do not come this way": "Air sebetis di Pluit Indah Raya, jangan lewat sini",
    "Pluit Barat Raya is fine, no water at all": "Pluit Barat Raya aman, tidak ada air sama sekali",
    "About 30 cm of water on Pluit Karang Ayu Barat": "Air sekitar 30 cm di Pluit Karang Ayu Barat",
    "Water on Pluit Timur Raya is about knee deep": "Air di Pluit Timur Raya kira-kira selutut",

    // messages on the route map
    "Loading roads from OpenStreetMap…": "Memuat jalan dari OpenStreetMap…", "Loading the Jakarta demo…": "Memuat demo Jakarta…", "Could not load the demo files.": "Berkas demo tidak bisa dimuat.",
    "Offline: using the saved roads for this area.": "Luring: memakai data jalan tersimpan untuk daerah ini.", "Flood information may be out of date.": "Informasi banjir mungkin sudah usang.",
    "Roads loaded.": "Jalan sudah dimuat.", "Click the map to set A, then B.": "Klik peta untuk menentukan A, lalu B.",
    "There are very few mapped roads here.": "Sangat sedikit jalan yang terpetakan di sini.",
    "Opened from a shared link.": "Dibuka dari tautan yang dibagikan.", "Check other people's flood marks before you rely on them.": "Periksa tanda banjir dari orang lain sebelum mengandalkannya.",
    "Restored your last map.": "Peta terakhir Anda dipulihkan.", "Your own marks were kept too.": "Tanda buatan Anda juga tetap disimpan.", "Kept your own map.": "Peta Anda tetap dipakai.",
    "Yours are shown.": "Yang dipakai adalah batas Anda.", "Open the shared map?": "Buka peta yang dibagikan?",
    "Searching…": "Mencari…", "Place not found.": "Tempat tidak ditemukan.", "Try a bigger area name.": "Coba nama daerah yang lebih luas.",
    "Load an area first.": "Muat suatu daerah dulu.", "That is far from any loaded road.": "Titik itu jauh dari jalan yang dimuat.", "Click closer to a road.": "Klik lebih dekat ke jalan.",
    "This browser cannot share a location.": "Browser ini tidak bisa membagikan lokasi.", "Finding you…": "Mencari posisi Anda…", "A is at your location.": "A ada di lokasi Anda.", "Set B.": "Tentukan B.",
    "Location is off or was refused.": "Lokasi mati atau ditolak.", "Click the map to set A instead.": "Klik peta untuk menentukan A.",
    "Load an area first, then type a destination.": "Muat suatu daerah dulu, lalu ketik tujuan.", "Searching nearby…": "Mencari di sekitar…",
    "Nothing by that name in this area.": "Tidak ada nama itu di daerah ini.", "Click the map instead.": "Klik saja petanya.", "Search needs a connection.": "Pencarian perlu koneksi internet.",
    "That place is too far from a loaded road.": "Tempat itu terlalu jauh dari jalan yang dimuat.",
    "Link copied.": "Tautan disalin.", "Anyone who opens it sees your A, B and marks.": "Siapa pun yang membukanya melihat A, B, dan tanda Anda.",
    "Copy this link": "Salin tautan ini", "Copy the directions": "Salin petunjuk arah", "There is no route to send yet.": "Belum ada rute untuk dikirim.", "There is no route to copy yet.": "Belum ada rute untuk disalin.",
    "Directions copied.": "Petunjuk disalin.", "Paste them into a message.": "Tempel ke dalam pesan.",
    "Clearway directions (avoids marked water and barriers only)": "Petunjuk arah Clearway (hanya menghindari genangan dan penghalang yang ditandai)",
    "Check the street yourself.": "Periksa sendiri jalannya.", "I need help getting through flood water. I am here:": "Saya butuh bantuan melewati banjir. Saya di sini:",

    // result
    "Set A and B": "Tentukan A dan B", "No safe route": "Tidak ada rute aman", "You cannot get there right now": "Saat ini Anda tidak bisa ke sana",
    "Your start is in water that is too deep.": "Titik awal Anda tergenang terlalu dalam.", "Your destination is in water that is too deep.": "Tujuan Anda tergenang terlalu dalam.",
    "There is no connected route between A and B.": "Tidak ada rute yang tersambung antara A dan B.", "Barriers you marked are in the way.": "Penghalang yang Anda tandai menutup jalan.",
    "Wait for the water to drop, or ask for help.": "Tunggu air surut, atau minta bantuan.", "Ask for help.": "Minta bantuan.",
    "Call 112": "Telepon 112", "Send my start point on WhatsApp": "Kirim titik awal saya lewat WhatsApp",
    "This way goes round the deep water.": "Rute ini memutari air yang dalam.", "This way stays out of the deep water and is no longer than usual.": "Rute ini menghindari air yang dalam dan tidak lebih jauh dari biasanya.",
    "No marked water on your way.": "Tidak ada genangan bertanda di rute Anda.", "It avoids the barriers you marked.": "Rute ini menghindari penghalang yang Anda tandai.",
    "This avoids only the water and barriers on this map.": "Rute ini hanya menghindari genangan dan penghalang yang ada di peta ini.", "Other streets may be flooded too.": "Jalan lain mungkin juga banjir.",
    "The demo map has no data on steps or kerbs.": "Peta demo tidak punya data tangga atau tepi trotoar.", "Kerbs, slopes and many surfaces are not checked.": "Tepi trotoar, tanjakan, dan banyak jenis permukaan tidak diperiksa.",
    "Arrive at your destination": "Tiba di tujuan",
    "Mark some water first.": "Tandai genangan dulu.", "Too late to set off": "Sudah terlambat untuk berangkat", "The way would close before you arrive.": "Jalan akan tertutup sebelum Anda tiba.",
    "Leave any later and the way closes before you arrive.": "Jika berangkat lebih lambat, jalan tertutup sebelum Anda tiba.",
    "The blue line would flood before you finish it.": "Garis biru akan terendam sebelum Anda selesai melewatinya.", "Look for another way, or do not go.": "Cari jalan lain, atau jangan berangkat.",
    "After that, check the map again for another way.": "Setelah itu, cek peta lagi untuk mencari jalan lain.",
    "A rough estimate: it assumes every marked flood rises at the same steady speed.": "Perkiraan kasar: semua genangan bertanda dianggap naik dengan kecepatan tetap yang sama.",

    // marks
    "Remove": "Hapus", "Remove all water": "Hapus semua genangan", "Still there": "Masih ada", "Marked as still there just now.": "Ditandai masih ada, baru saja.",
    "Old: check it is still there.": "Sudah lama: periksa apakah masih ada.", "Not live data.": "Bukan data langsung.",
    "Barrier: nobody can pass": "Penghalang: tidak ada yang bisa lewat", "Barrier: no wheelchairs": "Penghalang: kursi roda tidak bisa lewat",
    "From a shared link": "Dari tautan yang dibagikan", "Added by you": "Ditambahkan oleh Anda", "Unnamed path": "Jalur tanpa nama",

    // live areas
    "Route around them": "Cari rute memutarinya", "These are whole neighbourhoods, so one street inside may be dry and one outside may be wet.": "Ini data per wilayah, jadi jalan di dalamnya bisa saja kering dan jalan di luarnya bisa saja tergenang.",
    "PetaBencana reports no flooded areas here right now.": "PetaBencana tidak melaporkan wilayah banjir di sini saat ini.", "That does not prove the streets are dry.": "Itu bukan bukti bahwa jalannya kering.",

    // who's trapped
    "Who's trapped | Clearway": "Siapa terjebak | Clearway", "Who's trapped?": "Siapa yang terjebak?",
    "Your street can be dry and you can still be stuck, because every way out is flooded. Yellow streets on the map are where that happens.": "Jalan di depan rumah bisa kering tetapi Anda tetap terjebak, karena semua jalan keluar banjir. Jalan berwarna kuning di peta menunjukkan hal itu.",
    "Map of streets that can or cannot reach a safe place": "Peta jalan yang bisa dan tidak bisa mencapai tempat aman",
    "Can get out": "Bisa keluar", "Dry but trapped": "Kering tapi terjebak", "Flooded": "Banjir", "★ Safe place": "★ Tempat aman", "Loading…": "Memuat…",
    "Colour the map for": "Warnai peta untuk", "Try it": "Coba", "Show an example flood": "Tampilkan contoh banjir", "Remove floods": "Hapus genangan",
    "A tap on the map adds": "Ketukan pada peta menambahkan", "Water": "Genangan", "A safe place": "Tempat aman",
    "Which street or path matters most?": "Jalan atau jalur mana yang paling penting?",
    "The one that would trap the most other streets if it flooded next.": "Yaitu yang akan menjebak paling banyak jalan lain jika ikut banjir.", "That is where to clear drains or watch the water first.": "Di situlah saluran air perlu dibersihkan atau air dipantau lebih dulu.",
    "Find it": "Cari", "Use a different area or safe places": "Pakai daerah atau tempat aman lain", "My last map area": "Daerah peta terakhir saya", "Find safe places": "Cari tempat aman", "Clear safe places": "Hapus tempat aman",
    "What counts as safe?": "Apa yang dianggap aman?", "A street is fine if you can get from it to any star.": "Sebuah jalan dianggap aman jika dari sana Anda bisa mencapai salah satu bintang.",
    "The stars are hospitals, schools or places you choose.": "Bintang adalah rumah sakit, sekolah, atau tempat pilihan Anda.", "Nobody has checked that they are open or usable in a flood.": "Belum ada yang memastikan tempat itu buka atau bisa dipakai saat banjir.",
    "The two stars in the demo are pretend ones at ordinary street corners.": "Dua bintang di demo hanyalah contoh di sudut jalan biasa.",
    "No water yet.": "Belum ada genangan.", "Tap a street, or show the example flood.": "Ketuk sebuah jalan, atau tampilkan contoh banjir.",
    "Nobody is trapped.": "Tidak ada yang terjebak.", "Every dry street still has a way to a safe place.": "Semua jalan yang kering masih punya jalan ke tempat aman.",
    "Everyone is trapped somewhere: wheelchair users, cautious walkers and walkers.": "Semua terjebak di suatu tempat: pengguna kursi roda, pejalan yang berhati-hati, dan pejalan kaki.",
    "Your safe place": "Tempat aman Anda", "First tap the map to add a safe place.": "Ketuk peta dulu untuk menambahkan tempat aman.",
    "No saved area yet.": "Belum ada daerah tersimpan.", "Load a place on the Map page first.": "Muat suatu tempat di halaman Peta rute dulu.",
    "Showing what you marked on the route map.": "Menampilkan tanda yang Anda buat di peta rute.",
    "Looking for hospitals, clinics, schools and community centres…": "Mencari rumah sakit, klinik, sekolah, dan balai warga…",
    "None found near the roads shown.": "Tidak ditemukan di dekat jalan yang tampil.", "Tap the map to add your own.": "Ketuk peta untuk menambahkan sendiri.",
    "Now tap a street to add water.": "Sekarang ketuk jalan untuk menambahkan genangan.", "Tap the map to add places yourself.": "Ketuk peta untuk menambahkan tempat sendiri.",
    "Add a safe place first.": "Tambahkan tempat aman dulu.", "Testing every street and path…": "Menguji semua jalan dan jalur…",
    "No single street would trap others.": "Tidak ada satu jalan pun yang akan menjebak jalan lain.", "There are other ways round.": "Masih ada jalan memutar.",
    "Working it out…": "Sedang menghitung…", "No single street here would trap others.": "Di sini tidak ada satu jalan pun yang akan menjebak jalan lain.", "Tap the map to add water yourself.": "Ketuk peta untuk menambahkan genangan sendiri.",
    "Press Remove floods to try your own.": "Tekan Hapus genangan untuk mencoba sendiri.", "Tap closer to a road.": "Ketuk lebih dekat ke jalan.",

    // tests page
    "Tests | Clearway": "Pengujian | Clearway", "Does it work?": "Apakah ini berfungsi?",
    "We put made-up floods on real roads and checked many trips. Each time we compare the usual shortest way with the way Clearway picks.": "Kami menaruh banjir rekaan di jalan sungguhan dan memeriksa banyak perjalanan. Setiap kali, rute terpendek biasa dibandingkan dengan rute pilihan Clearway.",
    "How often the usual way was too deep": "Seberapa sering jalan biasa terlalu dalam", "All the numbers": "Semua angka", "Run your own test": "Jalankan pengujian sendiri",
    "Roads": "Jalan", "Trips to test": "Jumlah perjalanan", "Floods per trip": "Genangan per perjalanan", "Random seed (same number, same floods)": "Angka acak awal (angka sama, banjir sama)",
    "Run test": "Jalankan", "Download every trip (CSV)": "Unduh semua perjalanan (CSV)", "What this does not show": "Yang tidak dibuktikan oleh ini",
    "The floods are invented: placed at random along roads, 20 to 60 m across and 1 to 60 cm deep.": "Banjirnya rekaan: ditaruh acak di sepanjang jalan, lebar 20 sampai 60 m dan dalam 1 sampai 60 cm.",
    "This tests how the route finder behaves, not how Jakarta really floods.": "Ini menguji cara kerja pencari rute, bukan bagaimana Jakarta sebenarnya banjir.",
    "Clearway avoids every marked flood because it is built to, so this is not proof that a real street is safe.": "Clearway menghindari semua banjir bertanda karena memang dirancang begitu, jadi ini bukan bukti bahwa jalan sungguhan aman.",
    "Jakarta demo (Pluit)": "Demo Jakarta (Pluit)", "Loading roads…": "Memuat jalan…", "Done.": "Selesai.",
    "Blue: Clearway found another way.": "Biru: Clearway menemukan jalan lain.", "Red: there was no way at all.": "Merah: tidak ada jalan sama sekali.",
    "Traveller": "Pengguna jalan", "Limit": "Batas", "Trips": "Perjalanan", "Usual route too deep": "Rute biasa terlalu dalam", "Rerouted": "Dialihkan", "No way through": "Tidak ada jalan",
    "Typical extra (median)": "Tambahan jarak umum (median)", "Long detours (90th percentile)": "Putaran jauh (persentil ke-90)", "none": "tidak ada",
    "The same settings give the same result again.": "Pengaturan yang sama memberi hasil yang sama.",

    // RiverWatch
    "RiverWatch | Clearway": "RiverWatch | Clearway",
    "Is the river near a city forecast to be unusually high this week?": "Apakah sungai dekat suatu kota diperkirakan tinggi tidak biasa minggu ini?",
    "This is about rivers, not flooded streets, and it is not an official warning.": "Ini soal sungai, bukan jalan yang banjir, dan bukan peringatan resmi.",
    "Pick a city": "Pilih kota", "Cities": "Kota", "Or search a city or town": "Atau cari kota lain", "Search a city or town": "Cari kota", "Check river": "Cek sungai",
    "What \"unusually high\" means": "Arti \"tinggi tidak biasa\"",
    "\"Unusually high\" means above the level that only 5% of days in 1997 to 2020 passed, and \"far above normal\" means above the 1% level.": "\"Tinggi tidak biasa\" berarti di atas tingkat yang hanya dilampaui pada 5% hari selama 1997 sampai 2020, dan \"jauh di atas normal\" berarti di atas tingkat 1%.",
    "It has not been tested against real flood records.": "Cara ini belum diuji dengan catatan banjir sungguhan.",
    "It can miss flash floods from heavy local rain and flooding from the sea, and the model may not pick the river you have in mind.": "Cara ini bisa melewatkan banjir bandang akibat hujan lebat setempat dan banjir rob, dan model mungkin tidak memilih sungai yang Anda maksud.",
    "It is not an official warning.": "Ini bukan peringatan resmi.", "Not an official warning.": "Bukan peringatan resmi.",
    "Our older Jakarta model (has a known fault)": "Model Jakarta lama kami (ada cacat yang diketahui)", "Do not rely on this score.": "Jangan mengandalkan skor ini.",
    "Heavier rain today can lower it, which is wrong.": "Hujan yang lebih lebat hari ini bisa menurunkannya, dan itu keliru.", "It happens because the three rain inputs overlap.": "Penyebabnya, ketiga masukan data hujan saling tumpang tindih.",
    "It needs retraining and a comparison with simply warning when the river is already high.": "Model ini perlu dilatih ulang dan dibandingkan dengan peringatan sederhana saat sungai sudah tinggi.",
    "Loading today's reading…": "Memuat data hari ini…", "What it looked at": "Data yang dipakai", "How often is it right?": "Seberapa sering benar?", "How this was tested": "Cara pengujiannya",
    "What it can and cannot tell you": "Apa yang bisa dan tidak bisa diberitahukannya", "What it is": "Apa ini", "What it is not": "Apa yang bukan",
    "A simple statistical model.": "Model statistik sederhana.", "Logistic regression, trained in Colab on rain and river data from 2000 to 2020.": "Regresi logistik, dilatih di Colab dengan data hujan dan sungai 2000 sampai 2020.",
    "It runs in your browser.": "Model berjalan di browser Anda.", "Its weights are in riverwatch.json.": "Bobotnya ada di riverwatch.json.",
    "River flow carries the most weight.": "Debit sungai paling berpengaruh.", "Today's flow counts for far more in the score than any of the rain totals.": "Debit hari ini jauh lebih berpengaruh pada skor daripada total curah hujan mana pun.",
    "Where the data comes from.": "Sumber data.", "Rain and river flow come from Open-Meteo.": "Data hujan dan debit sungai berasal dari Open-Meteo.", "The river flow is a computer model estimate, not a gauge reading.": "Debit sungai adalah perkiraan model komputer, bukan bacaan alat ukur.",
    "Not a street flood warning.": "Bukan peringatan banjir jalan.", "It predicts high river flow.": "Model memperkirakan debit sungai tinggi.", "It does not know whether a particular street is under water, and it uses no tide or drainage data.": "Model tidak tahu apakah suatu jalan terendam, dan tidak memakai data pasang laut atau drainase.",
    "For official alerts, follow the Jakarta disaster agency.": "Untuk peringatan resmi, ikuti BPBD DKI Jakarta.",
    "One point, not your street.": "Satu titik, bukan jalan Anda.", "It reads a single river point about 13 km east of Pluit.": "Model membaca satu titik sungai sekitar 13 km di timur Pluit.",
    "Open-Meteo warns that at its resolution of about 5 km, the nearest river may not be picked correctly.": "Open-Meteo mengingatkan bahwa pada resolusi sekitar 5 km, sungai terdekat bisa saja salah terpilih.",
    "The older model is Jakarta only.": "Model lama hanya untuk Jakarta.", "The city check works differently and has not been tested against real floods.": "Pengecekan kota bekerja dengan cara lain dan belum diuji dengan banjir sungguhan.",
    "Rain and river data: Open-Meteo.": "Data hujan dan sungai: Open-Meteo.",
    "Old model says: high flow tomorrow": "Model lama: debit tinggi besok", "Old model says: no high flow tomorrow": "Model lama: tidak ada debit tinggi besok",
    "0 low": "0 rendah", "1 high": "1 tinggi",
    "high-river days it warned about": "hari sungai tinggi yang diperingatkan", "false alarms": "peringatan palsu", "of its warnings turned out right": "dari peringatannya terbukti benar",
    "Could not load today's reading": "Data hari ini tidak bisa dimuat", "RiverWatch needs riverwatch.json in the same folder and an internet connection to reach Open-Meteo.": "RiverWatch memerlukan riverwatch.json di folder yang sama dan koneksi internet ke Open-Meteo.", "Reload the page to try again.": "Muat ulang halaman untuk mencoba lagi.",
    "The first check of a place downloads 24 years of river history.": "Pengecekan pertama suatu tempat mengunduh riwayat sungai 24 tahun.",
    "Try a city name.": "Coba nama kota.", "Search failed": "Pencarian gagal", "Check your connection.": "Periksa koneksi Anda.",
    "the free data service is busy, try again later": "layanan data gratis sedang sibuk, coba lagi nanti", "no sizeable river was found near this point": "tidak ditemukan sungai yang cukup besar di dekat titik ini",
    "there is not enough river history for this point": "riwayat sungai untuk titik ini tidak cukup", "no forecast is available for this point": "tidak ada prakiraan untuk titik ini",
    "Top 5%": "5% teratas", "Top 1%": "1% teratas"
  };

  const WHO = {"wheelchair": "kursi roda", "walking, cautious": "jalan hati-hati", "walking": "jalan kaki"};
  const GROUPS = {"wheelchair users": "pengguna kursi roda", "cautious walkers": "pejalan yang berhati-hati", "walkers": "pejalan kaki"};
  const COMPASS = {"north": "utara", "north-east": "timur laut", "east": "timur", "south-east": "tenggara", "south": "selatan", "south-west": "barat daya", "west": "barat", "north-west": "barat laut"};
  const TURN = {"Continue onto": "Lanjut ke", "Turn back onto": "Putar balik ke", "Turn left onto": "Belok kiri ke", "Turn right onto": "Belok kanan ke"};
  const RIVER = {"river forecast far above normal": "sungai diperkirakan jauh di atas normal", "river forecast unusually high": "sungai diperkirakan tinggi tidak biasa", "river forecast within its usual range": "sungai diperkirakan dalam kisaran biasa"};
  const INPUT = {"Rain that day": "Hujan hari itu", "Rain, last 3 days": "Hujan, 3 hari terakhir", "Rain, last 7 days": "Hujan, 7 hari terakhir", "Rain, 1 to 2 days before": "Hujan, 1 sampai 2 hari sebelumnya", "Rain, 3 to 6 days before": "Hujan, 3 sampai 6 hari sebelumnya", "River flow": "Debit sungai"};
  const street = s => s === "an unnamed path" ? "jalur tanpa nama" : s === "an unknown street" ? "jalan yang tidak diketahui" : s;
  const groups = s => s.toLowerCase().split(" and ").map(g => GROUPS[g] || g).join(" dan ");
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const or = s => tr(s) ?? s;

  const RULES = [
    [/^\d+ (cm|mm)$/, m => m[0]],
    [/^Blocked at (\d+) cm of water$/, m => `Terhalang pada air ${m[1]} cm`],
    [/^Elderly or with a child: (\d+) cm$/, m => `Lansia atau bersama anak: ${m[1]} cm`],
    [/^Normal walking: (\d+) cm$/, m => `Berjalan biasa: ${m[1]} cm`],
    [/^(.+?)\. Default (\d+) cm$/, m => `${or(m[1])}. Awal ${m[2]} cm`],
    [/^(Wheelchair|Walking, cautious|Walking): enter a whole number from 1 to (\d+)\.$/, m => `${WORDS[m[1]]}: masukkan bilangan bulat dari 1 sampai ${m[2]}.`],
    [/^(Wheelchair|Walking, cautious|Walking), (\d+) cm$/, m => `${WORDS[m[1]]}, ${m[2]} cm`],
    [/^(\d+) centimetres$/, m => `${m[1]} sentimeter`],
    [/^(\d+) cm per hour$/, m => `${m[1]} cm per jam`],
    [/^([\d.]+) km, (\d+) min$/, m => `${m[1]} km, ${m[2]} mnt`],
    [/^You can get there: ([\d.]+) km$/, m => `Anda bisa ke sana: ${m[1]} km`],
    [/^It is (\d+) m longer than usual\.$/, m => `Jaraknya ${m[1]} m lebih jauh dari biasanya.`],
    [/^The dotted part, (\d+) m from your pin to the road, is not checked\.$/, m => `Bagian putus-putus, ${m[1]} m dari penanda ke jalan, tidak diperiksa.`],
    [/^Too deep for (wheelchair|walking, cautious|walking): (.+)\.$/, m => `Terlalu dalam untuk ${WHO[m[1]]}: ${m[2].split(", ").map(street).join(", ")}.`],
    [/^Head (north|north-east|east|south-east|south|south-west|west|north-west) on (.+)$/, m => `Berjalan ke ${COMPASS[m[1]]} di ${street(m[2])}`],
    [/^(Continue onto|Turn back onto|Turn left onto|Turn right onto) (.+?)(?:, near (.+))?$/, m => `${TURN[m[1]]} ${street(m[2])}${m[3] ? `, dekat ${m[3]}` : ""}`],
    [/^You can still get through for at least (\d+) hours\.$/, m => `Anda masih bisa lewat setidaknya ${m[1]} jam lagi.`],
    [/^Leave within (\d+) h (\d+) min$/, m => `Berangkat dalam ${m[1]} jam ${m[2]} menit`],
    [/^Leave within (\d+) min$/, m => `Berangkat dalam ${m[1]} menit`],
    [/^For the blue line, leave within (\d+) min\.$/, m => `Untuk garis biru, berangkatlah dalam ${m[1]} menit.`],
    [/^(\d+) cm, (\d+) m$/, m => `${m[1]} cm, ${m[2]} m`],
    [/^(\d+) cm, (\d+) m, (fast water|flowing)$/, m => `${m[1]} cm, ${m[2]} m, ${m[3] === "flowing" ? "mengalir" : "air deras"}`],
    [/^From a shared link, marked (.+)\.$/, m => `Dari tautan yang dibagikan, ditandai ${m[1]}.`],
    [/^Added by you (.+)\.$/, m => `Ditambahkan oleh Anda ${m[1]}.`],
    [/^Remove flood (\d+)$/, m => `Hapus genangan ${m[1]}`],
    [/^Remove barrier (\d+)$/, m => `Hapus penghalang ${m[1]}`],
    [/^(.+): (\d+) cm(, moving water)?$/, m => `${m[1] === "Unnamed path" ? "Jalur tanpa nama" : m[1]}: ${m[2]} cm${m[3] ? ", air mengalir" : ""}`],
    [/^(\d+) cm on (.+)$/, m => `${m[1]} cm di ${street(m[2])}`],
    [/^Could not load roads: (.+?)\.? Check your connection and try again\.$/, m => `Jalan tidak bisa dimuat: ${or(/[.]$/.test(m[1]) ? m[1] : m[1] + ".").replace(/\.$/, "")}. Periksa koneksi lalu coba lagi.`],
    [/^Search failed: (.+)$/, m => `Pencarian gagal: ${m[1]}`],
    [/^(\d+) flood mark\(s\) older than 24 hours were left out\.$/, m => `${m[1]} tanda banjir yang berumur lebih dari 24 jam tidak dimuat.`],
    [/^The sender used other depth limits \((.+) cm\)\.$/, m => `Pengirim memakai batas kedalaman lain (${m[1]} cm).`],
    [/^It is a different area, so your (\d+) mark\(s\) will be replaced\.$/, m => `Daerahnya berbeda, jadi ${m[1]} tanda Anda akan diganti.`],
    [/^PetaBencana reports (\d+) flooded area\(s\) here\.$/, m => `PetaBencana melaporkan ${m[1]} wilayah banjir di sini.`],
    [/^Updated (.+)\.$/, m => `Diperbarui ${m[1]}.`],
    // who's trapped
    [/^Unnamed path near (.+)$/, m => `Jalur tanpa nama dekat ${m[1]}`],
    [/^Pretend safe place (\d+)$/, m => `Tempat aman contoh ${m[1]}`],
    [/^([\d.]+ k?m) trapped$/, m => `${m[1]} terjebak`],
    [/^((?:Wheelchair users|Cautious walkers|Walkers)(?: and (?:wheelchair users|cautious walkers|walkers))*) are trapped on some dry streets\.$/, m => `${cap(groups(m[1]))} terjebak di beberapa jalan yang kering.`],
    [/^((?:Wheelchair users|Cautious walkers|Walkers)(?: and (?:wheelchair users|cautious walkers|walkers))*) can still get out\.$/, m => `${cap(groups(m[1]))} masih bisa keluar.`],
    [/^(\d+) safe places added from OpenStreetMap\.$/, m => `${m[1]} tempat aman ditambahkan dari OpenStreetMap.`],
    [/^Could not search OpenStreetMap \((.+)\)\.$/, m => `Tidak bisa mencari di OpenStreetMap (${m[1]}).`],
    [/^: would trap ([\d.]+ k?m) of other street$/, m => `: akan menjebak ${m[1]} jalan lain`],
    [/^Made-up flood: (\d+) cm of water along (.+)\.$/, m => `Banjir rekaan: air ${m[1]} cm di sepanjang ${m[2]}.`],
    // tests
    [/^Last area loaded on the map \((.+)\)$/, m => `Daerah terakhir yang dimuat di peta (${m[1]})`],
    [/^Trip (\d+) of (\d+)$/, m => `Perjalanan ${m[1]} dari ${m[2]}`],
    [/^Could not run the test: (.+)$/, m => `Pengujian tidak bisa dijalankan: ${m[1]}`],
    [/^Out of (\d+) trips, the usual way would have led a (wheelchair|walking, cautious|walking) user into water that was too deep (\d+) times\.$/, m => `Dari ${m[1]} perjalanan, jalan biasa akan membawa pengguna (${WHO[m[2]]}) ke air yang terlalu dalam sebanyak ${m[3]} kali.`],
    [/^Clearway found another way for (\d+) of them\.$/, m => `Clearway menemukan jalan lain untuk ${m[1]} di antaranya.`],
    [/^(\d+) trips, (\d+) floods each, seed (\d+)\.$/, m => `${m[1]} perjalanan, masing-masing ${m[2]} genangan, angka acak ${m[3]}.`],
    [/^Limits: (.+)\.$/, m => `Batas: ${m[1].replace(/Walking, cautious/g, "Jalan hati-hati").replace(/Wheelchair/g, "Kursi roda").replace(/Walking/g, "Jalan kaki")}.`],
    // RiverWatch
    [/^Checking (.+)…$/, m => `Mengecek ${m[1]}…`],
    [/^Could not check (.+)$/, m => `${m[1]} tidak bisa dicek`],
    [/^Reason: (.+)\.$/, m => `Alasan: ${or(m[1])}.`],
    [/^(.+): (river forecast (?:far above normal|unusually high|within its usual range))$/, m => `${m[1]}: ${RIVER[m[2]]}`],
    [/^Highest forecast flow in the next (\d+) days:$/, m => `Perkiraan debit tertinggi ${m[1]} hari ke depan:`],
    [/^\. A typical day here is (.+) m³\/s\.(?: Wettest forecast day:)?$/, m => `. Pada hari biasa di sini ${m[1]} m³/s.${m.input.includes("Wettest") ? " Hari paling hujan:" : ""}`],
    [/^of rain\.$/, () => "hujan."],
    [/^River square used: (.+)\. To route around water here,$/, m => `Petak sungai yang dipakai: ${m[1]}. Untuk mencari rute memutari air di sini,`],
    [/^open this place on the map$/, () => "buka tempat ini di peta"],
    [/^River forecast for the next (\d+) days\. Peak (.+) cubic metres per second\.$/, m => `Prakiraan sungai ${m[1]} hari ke depan. Puncak ${m[2]} meter kubik per detik.`],
    [/^Based on rain and river data for (.+)\.$/, m => `Berdasarkan data hujan dan sungai tanggal ${m[1]}.`],
    [/^Risk score: ([\d.]+)$/, m => `Skor risiko: ${m[1]}`],
    [/^Risk score ([\d.]+) out of 1\.$/, m => `Skor risiko ${m[1]} dari 1.`],
    [/^Warning above ([\d.]+)\.$/, m => `Peringatan di atas ${m[1]}.`],
    [/^Warns above ([\d.]+)$/, m => `Peringatan di atas ${m[1]}`],
    [/^(\d+) of (\d+)$/, m => `${m[1]} dari ${m[2]}`],
    [/^(Rain that day|Rain, last 3 days|Rain, last 7 days|Rain, 1 to 2 days before|Rain, 3 to 6 days before|River flow) \((.+)\)$/, m => `${INPUT[m[1]]} (${m[2]})`],
    [/^Tested on the years 2021 to 2024, which the model never saw in training\.$/, () => "Diuji pada tahun 2021 sampai 2024, yang tidak pernah dilihat model saat dilatih."],
    [/^High flow means river flow above ([\d.]+) m³\/s, the level that only 5% of days in the training years went above\.$/, m => `Debit tinggi berarti di atas ${m[1]} m³/s, tingkat yang hanya dilampaui pada 5% hari di tahun-tahun pelatihan.`],
    [/^The model is tuned to catch most high-flow days, and the price is many false alarms\.$/, () => "Model disetel untuk menangkap sebagian besar hari berdebit tinggi, dengan akibat banyak peringatan palsu."]
  ];

  // Returns the Indonesian text, or null when there is none. Long messages are matched sentence by sentence.
  function one(s) {
    if (Object.prototype.hasOwnProperty.call(WORDS, s)) return WORDS[s];
    for (const [re, fn] of RULES) { const m = s.match(re); if (m) return fn(m); }
    return null;
  }
  function tr(s) {
    const core = String(s).replace(/\s+/g, " ").trim();
    if (Object.prototype.hasOwnProperty.call(WORDS, core)) return WORDS[core];
    const parts = core.split(/(?<=[.!?])\s+/);
    if (parts.length > 1) { const done = parts.map(one); if (done.every(x => x !== null)) return done.join(" "); }
    return one(core);
  }

  // ---- swap what is on screen ----
  const ATTRS = ["placeholder", "aria-label", "title", "data-label", "aria-valuetext"];
  let lang = "en";
  try { lang = localStorage.getItem("fw_lang") === "id" ? "id" : "en"; } catch (e) {}
  const missing = new Set();
  const convert = en => {
    if (lang !== "id" || !/[A-Za-z]{2}/.test(en)) return en;
    const out = tr(en);
    if (out === null) { missing.add(en.replace(/\s+/g, " ").trim()); return en; }
    return en.match(/^\s*/)[0] + out + en.match(/\s*$/)[0];
  };
  const skip = el => !el || el.closest('script,style,[translate="no"],.leaflet-control-attribution');
  function text(node) {
    if (skip(node.parentElement)) return;
    const now = node.nodeValue, en = now === node.fwShown ? node.fwEn : now, out = convert(en);
    if (out !== now) { node.fwEn = en; node.fwShown = out; node.nodeValue = out; }
  }
  function attrs(el) {
    if (skip(el)) return;
    for (const a of ATTRS) {
      const now = el.getAttribute(a);
      if (now === null) continue;
      const store = el.fwAttr || (el.fwAttr = {}), en = store[a] && now === store[a].shown ? store[a].en : now, out = convert(en);
      if (out !== now) { store[a] = {en, shown: out}; el.setAttribute(a, out); }
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1) return;
    attrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeType === 3 ? text(n) : attrs(n);
  }
  let title = null;
  function apply() {
    document.documentElement.lang = lang;
    if (title === null) title = document.title;
    document.title = convert(title);
    walk(document.body);
  }
  function button() {
    const tools = document.querySelector(".site-tools");
    if (!tools) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn small"; b.id = "fwLang"; b.setAttribute("translate", "no");
    tools.prepend(b);
    const label = () => {
      const to = lang === "id" ? "English" : "Bahasa Indonesia";
      b.innerHTML = `<span class="wide">${to}</span><span class="narrow">${lang === "id" ? "EN" : "ID"}</span>`;
      b.setAttribute("aria-label", to); b.lang = lang === "id" ? "en" : "id";
    };
    b.onclick = () => {
      lang = lang === "id" ? "en" : "id";
      try { localStorage.setItem("fw_lang", lang); } catch (e) {}
      label(); apply();
      document.dispatchEvent(new CustomEvent("fw:lang"));
    };
    label();
  }

  const FW = window.FW || (window.FW = {});
  FW.tr = s => lang === "id" ? tr(s) ?? s : s;
  FW.lang = () => lang;
  FW.locale = () => lang === "id" ? "id-ID" : "en-GB";
  FW.missing = missing;

  document.addEventListener("DOMContentLoaded", () => {
    button(); apply();
    new MutationObserver(list => {
      for (const m of list) {
        if (m.type === "childList") m.addedNodes.forEach(walk);
        else if (m.type === "characterData") text(m.target);
        else attrs(m.target);
      }
    }).observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  });
})();
