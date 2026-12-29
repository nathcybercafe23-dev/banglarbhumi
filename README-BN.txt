BanglarBhumi Editor — Mobile Camera Scan QR Fix
================================================

এই আপডেটে QR blank থাকার কারণটি ঠিক করা হয়েছে। আগে file:// মোড দেখলেই কোড QR তৈরির আগেই থেমে যেত। এখন লোকাল index.html খুললেও HTTPS-এ প্রকাশিত মোবাইল পেজের URL দিলে ডেস্কটপ PeerJS pairing শুরু করবে এবং QR তৈরি করবে।

গুরুত্বপূর্ণ: ফোনের ক্যামেরা নিরাপত্তার কারণে HTTPS পেজে চলতে হয়। তাই শুধু PC-র file:// index.html থেকে QR দিয়ে ফোনে file:// ফাইল খোলা সম্ভব নয়। একবার অ্যাপটি HTTPS-এ প্রকাশ করতে হবে।

একবারের সেটআপ (GitHub Pages):
1. ZIP Extract করুন। ভিতরের banglarbhumi_original ফোল্ডারের index.html, script.js, style.css, manifest.webmanifest ফাইলগুলো GitHub repository-তে upload করুন।
2. GitHub repository > Settings > Pages-এ গিয়ে Deploy from a branch নির্বাচন করে main / root publish করুন।
3. GitHub Pages যে HTTPS URL দেবে (যেমন https://username.github.io/repository/), সেটি কপি করুন।
4. PC-তে আপনার স্থানীয় index.html ডাবল-ক্লিক করে খুলুন এবং Mobile Scan চাপুন।
5. নীল সেটআপ অংশে GitHub Pages URL paste করে “ঠিকানা সংরক্ষণ করে QR তৈরি করুন” চাপুন।
6. QR স্ক্যান করলে ফোনে HTTPS Mobile Page খুলবে; PeerJS সংযোগের জন্য PC ও ফোন উভয়ের ইন্টারনেট চালু রাখুন।
7. ফোনে ছবি তুলুন, OCR ফলাফল পাঠান, PC-তে Review করে তারপর ফর্মে বসান।

বিকল্প: PC-তেও GitHub Pages URL থেকে অ্যাপ খুললে URL আলাদা করে দিতে হবে না; Mobile Scan চাপলেই QR তৈরি হবে।

নোট:
- PeerJS signaling এবং CDN লাইব্রেরির জন্য ইন্টারনেট প্রয়োজন। এটি সম্পূর্ণ offline pairing নয়।
- OCR ভুল করতে পারে; Review না করে জমির তথ্য সেভ করবেন না।
- মূল অ্যাপের বাংলা/ইংরেজি, দাগ/খতিয়ান মোড, Local Storage এবং PDF/Print ফিচার অপরিবর্তিত রাখা হয়েছে।
