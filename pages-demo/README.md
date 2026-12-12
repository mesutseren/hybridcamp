# Hybrid Camp · Cihaz demosu

Bu dizin yalnızca statik yayın için doğrulanmış dosyaları içerir. `dist` içindeki dosyaları tek tek değiştirmeyin. Servis çalışanı içerik özetlerini denetler.

Temiz bir kopyada `npm ci` ve `npm run build` önce depodaki eski kaynağın derlenebilirliğini kontrol eder ve ardından bu dizindeki doğrulanmış demoyu yayın dizinine kopyalar. `npm run build:source` önceki kaynak uygulamasını ayrı derler. Güncel demo, Hybrid Camp Codex projesinde `npm run build:pages` ile üretilir. Sunucu ve kullanıcı verileri bu yayına dahil edilmez.
