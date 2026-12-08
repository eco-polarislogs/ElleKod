# Elle Kod

**Spring Boot ve React Native'i yapay zekaya yazdırmadan, kendi elinle yazarak öğrenmek için Duolingo tarzı bir öğrenme patikası.**

Banka uygulaması geliştirerek ilerlersin. Bakiye, para yatırma, transfer, işlem defteri gibi her kavram önce sitede küçük alıştırmalarla pekişir. Sonra aynı kodu VS Code'da gerçek projene yazarsın ve site gerçek dosyanı satır satır kontrol eder.

> Yapay zeka elbette kullanılmalı. Ama ürettiği kodun doğru olup olmadığını görebilmek için önce kendi elinle yazabilmek gerekir. Bu proje o refleksi geri kazanmak için var.

---

## İçindekiler

- [Nasıl çalışır?](#nasıl-çalışır)
- [Alıştırma türleri](#alıştırma-türleri)
- [Müfredat: Junior'dan Senior'a](#müfredat-juniordan-seniora)
- [Başlarken](#başlarken)
- [Proje yapısı](#proje-yapısı)
- [Kaynaklar, projeler ve uzmanlar](#kaynaklar-projeler-ve-uzmanlar)
- [Öğrenme yöntemi](#öğrenme-yöntemi)
- [Yol haritası](#yol-haritası)

---

## Nasıl çalışır?

Her ders aynı döngüyle ilerler:

1. **Nereye, ne, neden?** Kodun hangi dosyaya ve katmana yazılacağı, ne yapacağı ve neden orada durduğu.
2. **Dosyayı doğru yere oluştur.** Sitedeki VS Code kopyasında, Explorer'da klasörü ve dosyayı kendin oluşturursun. Yanlış yere koyarsan nedenini söyler ("`resources` içine konan `.java` derlenmez" gibi).
3. **Satır satır yaz.** Her satırda soluk bir yazı yol gösterir. Yanlış yazdığın yerin altı dalgalı çizilir, PROBLEMS panelinde nedeni Türkçe yazar.
4. **Mini laptop ekranı.** Yazarken yan tarafta dosyanın haritası, o an yazdığın satır ve o satırın neden orada olduğu görünür.
5. **Terminal.** Komutları PowerShell benzetiminde yazarsın. Yanlış yazarsan (örneğin başında `.\` olmadan `mvnw`) koç nedenini açıklar.
6. **Gerçek dünya kontrolü.** Aynı dosyayı VS Code'da yazıp klasörünü seçersin; site gerçek dosyanı okur ve hataları gösterir. Terminal çıktını yapıştırırsan hatayı yorumlar (JAVA_HOME, dolu port, 404, 415…).
7. **Sorular.** Her yanlış seçeneğin neden yanlış olduğu yazar.

### Kopya kademeleri

Takıldığında doğrudan cevap verilmez:

| Kademe | Ne gösterir |
|---|---|
| 1. Mantık | Satırın ne işe yaradığı ve neye dikkat edileceği |
| 2. İskelet | `@G·········("/a··/h·····")` gibi harfleri gizlenmiş kalıp |
| 3. Kopya | Satırın tamamı (2 XP götürür) |

### Ustalık seviyeleri

Bitirdiğin her dersi istediğin kadar tekrar edebilirsin. Her tekrarda soluk yazı bir kademe azalır:

**Kod** (bakarak yaz) → **Açıklama** (hatırlayarak yaz) → **Kapalı** (ezbere yaz)

Üç seviyeyi tamamladığın derste "ustalaştın" yazar.

---

## Alıştırma türleri

| Tür | Ne yaparsın | Neyi geliştirir |
|---|---|---|
| Satır satır yazma | Bir dosyayı baştan yazarsın | Sözdizimi ve kas hafızası |
| Dosya oluşturma | Explorer'da doğru klasöre dosya açarsın | Katman ve paket yapısı |
| Terminal | Komutları yazarsın | Araç kullanımı |
| **Satırları sırala** (Parsons) | Karışık satırları doğru sıraya dizersin | Kodun akışı |
| **Boşluğu doldur** | Satırdaki eksik kelimeyi yazarsın | Hatırlama |
| **Hatayı bul** | Dört satırdan hatalı olanı seçersin | Kod inceleme gözü |
| **Açıklamadan yaz** | Sadece açıklamaya bakarak satırı yazarsın | Hafızadan geri çağırma |
| Gerçek dosya kontrolü | VS Code'daki dosyanı siteye okutursun | Gerçek projeye aktarma |
| Çıktı yorumlama | Terminal çıktını yapıştırırsın | Hata ayıklama |

### Günlük tekrar

Ana sayfadaki **Günlük tekrar**, bitirdiğin derslerden her seferinde yeni, karışık bir alıştırma seti üretir. Yanlış yaptığın satırlar "zayıf" olarak işaretlenir ve sonraki tekrarlarda daha sık gelir. Doğru yaptıkça seyrekleşir.

Ayrıca: günlük XP hedefi (10 / 20 / 30 / 50), gün serisi, 10 rozet, kalpler, ses efektleri ve ders sonu kutlaması.

---

## Müfredat: Junior'dan Senior'a

20 ünite, 62 ders. Her ünitenin altında kalıpların alındığı açık kaynak repolar listelenir.

### Junior: tek başına küçük bir özelliği uçtan uca yazabilmek

| Ünite | Konu | Öne çıkanlar |
|---|---|---|
| 1 | Backend temelleri | VS Code turu, kurulum, Spring Initializr, ilk endpoint |
| 2 | Hesap modeli | Katmanlar, `BigDecimal`, ilk JSON, getter'lar |
| 3 | React Native: ilk ekran | Expo, `BalanceText` bileşeni |
| 4 | Service ve para yatırma | `Long` ile `==` tuzağı, `BigDecimal` değişmezliği, DTO, POST |
| 5 | Veritabanı | Spring Data JPA, H2, entity, repository, `Optional` |
| 6 | Mobil: API'den veri | `fetch`, `useEffect`, `FlatList`, yükleniyor/hata durumları |
| 7 | Git ve GitHub | commit, branch, merge, push, pull request |

### Mid: gerçek projede güvenle çalışmak

| Ünite | Konu | Öne çıkanlar |
|---|---|---|
| 8 | Transfer ve transaction | `@Transactional`, rollback, `@Version` |
| 9 | Doğrulama ve hata yönetimi | `@Valid`, `@RestControllerAdvice`, `ProblemDetail` |
| 10 | Test | JUnit 5, Mockito, `@WebMvcTest`, Testcontainers |
| 11 | Güvenlik | Spring Security, BCrypt, JWT, `expo-secure-store` |
| 12 | Mobil: durum, form, gezinme | React Query, react-hook-form + zod, Expo Router sekmeleri |
| 13 | Altyapı | Docker Compose, PostgreSQL, Flyway, Dockerfile |

### Senior: sistemi tasarlamak

| Ünite | Konu | Öne çıkanlar |
|---|---|---|
| 14 | Mimari | Paketleme, port/adapter, mimari karar kaydı (ADR) |
| 15 | Mikroservisler | Ne zaman bölünür, `RestClient`, Saga, Outbox |
| 16 | Gözlemlenebilirlik | Actuator, Micrometer, yapılandırılmış log |
| 17 | Bankacılık alanı | Çift kayıtlı defter, idempotency key, faiz ve yuvarlama |
| 18 | Performans ve güvenlik | Sayfalama, N+1, önbellek, OWASP |
| 19 | İleri mobil | `memo`, çek-yenile, offline, EAS Build |
| 20 | Ekip ve liderlik | Kod incelemesi, tasarım dokümanı, mentorluk, teknik borç |

Dersler Spring Boot 4 ve güncel Expo (`src/app` yapısı) ile uyumludur. Sürümler arasında değişen paketlerde (`@WebMvcTest`, Flyway) iki sürümün yazımı da kabul edilir.

---

## Başlarken

### Siteyi açmak

`ogrenme-sitesi/elle-kod.html` dosyasını tarayıcıda aç. Kurulum gerekmez.

VS Code kullanıyorsan **Live Server** eklentisiyle açmak daha rahattır. Bir terminalden de açabilirsin:

```bash
npx serve ogrenme-sitesi
```

İlerlemen (bitirilen dersler, XP, seri, rozetler, zayıf satırlar) tarayıcının yerel depolamasında saklanır. Başka bir tarayıcıda ya da cihazda sıfırdan başlar.

### Gerekenler

| Araç | Neden |
|---|---|
| [VS Code](https://code.visualstudio.com) | Extension Pack for Java ve Spring Boot Extension Pack eklentileriyle |
| JDK 21 veya üstü | Spring Boot |
| Node.js 20 veya üstü | Expo ve React Native |
| [Expo Go](https://expo.dev/go) | Uygulamayı telefonda denemek için |
| Docker Desktop | Ünite 13'ten itibaren |

Maven kurmana gerek yok; Spring Initializr projeye `mvnw` (Maven Wrapper) ekler.

### İlk gün

1. Siteyi aç ve **1.1 VS Code turu** dersiyle başla.
2. **1.3**'te Spring Initializr ile `backend` klasörünü oluştur. Site klasörünü kontrol eder.
3. **1.4**'te ilk endpoint'ini önce sitede, sonra VS Code'da yaz. Site gerçek dosyanı okur.
4. Her gün en az bir **Günlük tekrar** yap.

---

## Proje yapısı

```
ElleKodYazmayiOgren/
├── README.md
├── ogrenme-sitesi/
│   ├── elle-kod.html   # Uygulama: arayüz, ders motoru, Ünite 1–4
│   ├── u-junior.js     # Ünite 5–7
│   ├── u-mid.js        # Ünite 8–13
│   ├── u-senior.js     # Ünite 14–20
│   └── extras.js       # Günlük tekrar, rozetler, hedef, ses, kaynaklar
├── backend/            # Senin yazacağın Spring Boot projesi (Ders 1.3'te oluşur)
└── mobile/             # Senin yazacağın Expo projesi (Ders 3.1'de oluşur)
```

### Yeni ders eklemek

Dersler küçük yardımcı fonksiyonlarla tanımlanır:

```js
LES('l-ornek', 'Ders başlığı', {
  file: ['backend', 'src/main/java/com/ellekod/bankapi/ornek/Ornek.java'], // oluşturma + gerçek dosya kontrolü adımlarını ekler
  vs: 'Dersin sonunda VS Code’da yapılacak görev',
  study: [EB('konu'), ED('konu'), BTKL('konu')],
}, [
  INFO('Başlık', 'Nereye', 'Ne', 'Neden'),
  CODE('java', 'backend/src/.../Ornek.java', 'Kısa açıklama', [
    L('package com.ellekod.bankapi.ornek;', 'satırın açıklaması', 0, {
      h: 'mantık ipucu',
      m: [[/yanlis-kalip/, 'Bu neden yanlış?']],
    }),
  ]),
  Q('Soru?', [['Doğru cevap', 'Neden doğru', 1], ['Yanlış cevap', 'Neden yanlış']]),
]);
```

---

## Kaynaklar, projeler ve uzmanlar

Sitedeki **Kaynaklar** sayfasında da aynı liste bulunur. Repolar kod okuma alıştırması içindir: kopyalama, paket yapısına, isimlendirmeye ve kuralların nerede durduğuna bak.

### Açık kaynak banka backend projeleri

- [apache/fineract](https://github.com/apache/fineract): gerçek ölçekte açık kaynak core banking, Spring Boot ile çalışır
- [brtacer/BankofMars](https://github.com/brtacer/BankofMars): Spring Cloud (Gateway, Config, OpenFeign, Zipkin) ile mikroservis banka
- [radek203/MiniBankProject](https://github.com/radek203/MiniBankProject): Java 21, Spring Boot 3 ve Kafka ile dağıtık banka simülasyonu
- [kartik1502/Spring-Boot-Microservices-Banking-Application](https://github.com/kartik1502/Spring-Boot-Microservices-Banking-Application): Spring Cloud ve Spring Security ile mikroservis banka
- [spring-projects/spring-petclinic](https://github.com/spring-projects/spring-petclinic): Spring'in referans uygulaması
- [Java Guides: Banking Application using Spring Boot](https://www.javaguides.net/2023/08/banking-application-using-spring-boot.html): yazılı adım adım rehber

### React Native banka ve fintech uygulamaları

- [tanaka878/banking-app](https://github.com/tanaka878/banking-app): React Native ve Spring, bu projeyle aynı yığın
- [edrickleong/smartbank](https://github.com/edrickleong/smartbank): Expo Router, TypeScript, react-hook-form + zod
- [FreeAppSource/bank-finance-app](https://github.com/FreeAppSource/bank-finance-app): Expo Router ile banka arayüzü
- [codingwithashu/spendy-react-native](https://github.com/codingwithashu/spendy-react-native): ekranlardan ayrılmış API katmanı
- [dluismendezpy/coop-bank-app](https://github.com/dluismendezpy/coop-bank-app): Apache-2.0 lisanslı banka uygulaması
- [ReactNativeNews/React-Native-Apps](https://github.com/ReactNativeNews/React-Native-Apps): açık kaynak React Native uygulamaları listesi

### Türkçe eğitmenler ve kurslar

- **Enes Bayram:** Java ve Spring Boot anlatımları
- **Engin Demiroğ:** Java, Spring ve yazılım mimarisi
- **Sadık Turan:** React ve JavaScript
- [BTK Akademi](https://www.btkakademi.gov.tr): ücretsiz Türkçe kurslar
- [Techcareer: React Native Eğitimi](https://www.techcareer.net/courses/react-native-egitimi): ücretsiz, Türkçe

### Uzmanlar

| Alan | Kim | Nerede |
|---|---|---|
| Spring | Josh Long | [spring.io](https://spring.io/authors/joshlong) |
| Spring Boot, Security | Dan Vega | [danvega.dev](https://www.danvega.dev) |
| JPA, Hibernate | Vlad Mihalcea | [vladmihalcea.com](https://vladmihalcea.com) |
| Spring Security | Laur Spilca | *Spring Security in Action* |
| Spring (yazılı) | Baeldung | [baeldung.com](https://www.baeldung.com) |
| React Query | TkDodo | [tkdodo.eu/blog](https://tkdodo.eu/blog/) |
| React testleri | Kent C. Dodds | [kentcdodds.com](https://kentcdodds.com/blog) |
| React Native | Expo | [docs.expo.dev](https://docs.expo.dev) |

Video bağlantıları belirli bir videoya değil, YouTube'da ilgili aramaya gider. Böylece her zaman en güncel anlatımı seçebilirsin.

---

## Öğrenme yöntemi

- **Hafızadan geri çağırma:** Soluk yazı her tekrarda azalır. Bilgiyi hatırlamaya çalışmak, tekrar okumaktan daha kalıcıdır.
- **Aralıklı tekrar:** Yanlış yaptığın satırlar Günlük tekrar'da daha sık gelir.
- **Parsons problemleri:** Karışık satırları sıraya dizmek, sıfırdan kod yazmaya göre daha az bilişsel yük getirir ve kodun akışını öğretir. ([Ericson ve ark., sistematik literatür taraması](https://acris.aalto.fi/ws/portalfiles/portal/131069230/Parsons_Problems_and_Beyond_-_Systematic_Literature_Review_and_Empirical_Study_Designs_.pdf), [Parsons problemleri ve öz yeterlik](https://arxiv.org/abs/2311.18115))
- **Anında, açıklamalı geri bildirim:** Sadece "yanlış" demez; neden yanlış olduğunu ve neye bakman gerektiğini söyler. Düzeltmeyi sen yaparsın.
- **Gerçek dünyaya aktarma:** Her ders, aynı kodu VS Code'da gerçek projene yazmanla biter.

---

## Yol haritası

- [ ] Ders içeriklerinin gerçek kullanımdan gelen geri bildirimle iyileştirilmesi
- [ ] İlerlemeyi cihazlar arasında taşıma (dışa/içe aktarma)
- [ ] Yeni banka özellikleri: kartlar, fatura ödeme, döviz
- [ ] Kotlin ve iOS/Android yerel modül üniteleri

---

*Bu proje kişisel bir öğrenme yolculuğu olarak başladı. Hedef: Junior'dan Senior'a, elle yazarak.*
