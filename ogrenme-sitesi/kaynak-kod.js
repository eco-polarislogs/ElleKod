/* Gerçek kodu oku: lisansı izin veren açık kaynak projelerden (Apache-2.0, MIT) okunmuş kısa, birebir alıntılar.
   Her alıntı ilgili dersin sonuna eklenir. Lisansı olmayan projeler (smartbank, BankofMars) alıntılanmaz; sadece anlatılır.
   Ayrıca Ünite 21: Türkiye'de bankacılık (IBAN, FAST, Kolay Adres, ÖHVPS açık bankacılık, iyzico imzalama). */

const READ = (title, src, intro, code, notes) => ({ type: 'read', title, src, intro, code, notes });
const GH_RAW = (repo, branch, path) => ({ repo, path, url: `https://github.com/${repo}/blob/${branch}/${path}` });

const READS = {
  'l-repo': [
    READ('Gerçek kodu oku: petclinic', { ...GH_RAW('spring-projects/spring-petclinic', 'main', 'src/main/java/org/springframework/samples/petclinic/owner/OwnerRepository.java'), license: 'Apache-2.0', lang: 'java' },
      'Spring\'in kendi referans uygulamasındaki repository. Javadoc yorumları kısaltıldı, kod satırları birebir.',
      'public interface OwnerRepository extends JpaRepository<Owner, Integer> {\n\n    Page<Owner> findByLastNameStartingWith(String lastName, Pageable pageable);\n\n    Optional<Owner> findById(Integer id);\n\n}',
      [[1, '<code>JpaRepository&lt;Owner, Integer&gt;</code>: senin <code>JpaRepository&lt;Account, Long&gt;</code> satırınla aynı kalıp. Dosyada <code>@Repository</code> yok; Spring Data arayüzü kendisi bulur.'],
       [3, 'Sorguyu kimse yazmamış: <b>findBy</b> + <b>LastName</b> + <b>StartingWith</b>. Spring Data bunu "soyadı şununla başlayanlar" sorgusuna çevirir. <code>Page</code> ve <code>Pageable</code> sayfalamadır (Ünite 18).'],
       [5, '<code>findById</code> burada da <code>Optional</code> döndürüyor: bulunamama ihtimali tipte yazılı.']]),
    Q('petclinic\'teki <code>findByLastNameStartingWith</code> için SQL\'i kim yazıyor?', [
      ['Spring Data, metot adını okuyup sorguyu kendisi üretiyor', 'Doğru. Ünite 17\'deki existsByTransferId de aynı mekanizma.', 1],
      ['Geliştirici ayrı bir .sql dosyasında yazmış', 'Projede böyle bir dosya yok; adın kendisi sorgu.'], ['Hibernate tahmin ediyor', 'Tahmin değil, kurallı bir ad çözümleme.'], ['Çalışmaz, @Query şart', 'Çalışır; @Query karmaşık sorgular için.']]),
  ],
  'l-webmvc': [
    READ('Gerçek kodu oku: petclinic testi', { ...GH_RAW('spring-projects/spring-petclinic', 'main', 'src/test/java/org/springframework/samples/petclinic/owner/OwnerControllerTests.java'), license: 'Apache-2.0', lang: 'java' },
      'Spring ekibinin kendi controller testi. <code>// ...</code> olan yerler kısaltıldı.',
      '@WebMvcTest(OwnerController.class)\n// ...\nclass OwnerControllerTests {\n\n    @Autowired\n    private MockMvc mockMvc;\n\n    @MockitoBean\n    private OwnerRepository owners;\n    // ...\n    @Test\n    void processCreationFormHasErrors() throws Exception {\n        mockMvc\n            .perform(post("/owners/new").param("firstName", "Joe").param("lastName", "Bloggs").param("city", "London"))\n            .andExpect(status().isOk())\n            .andExpect(model().attributeHasErrors("owner"))\n            // ...\n            .andExpect(view().name("owners/createOrUpdateOwnerForm"));\n    }',
      [[1, 'Senin testinle aynı: sadece tek bir controller yükleniyor.'],
       [8, '<code>@MockitoBean</code>, ama sahte olan bir <b>repository</b>. petclinic\'te service katmanı yok; controller doğrudan repository\'yi kullanıyor.'],
       [15, 'Hatalı formda <code>isOk()</code> (200) bekliyor. Bu bir HTML form uygulaması: hata olunca formu hatalarla yeniden gösterir. REST API\'de aynı durum 400 olur.']]),
    Q('petclinic hatalı formda neden 400 değil 200 bekliyor?', [
      ['HTML sayfa döndüren bir uygulama; formu hatalarla tekrar gösteriyor. Bizim JSON API\'miz 400 döner', 'Doğru. Aynı doğrulama, uygulama türüne göre farklı cevaplanır.', 1],
      ['Test yanlış yazılmış', 'Spring ekibinin çalışan testi; bilinçli.'], ['@Valid çalışmıyor', 'Çalışıyor: attributeHasErrors bunu doğruluyor.'], ['200 her zaman doğru', 'API\'de hatalı istek 4xx olmalı.']]),
  ],
  'l-advice': [
    READ('Gerçek kodu oku: RealWorld', { ...GH_RAW('gothinkster/spring-boot-realworld-example-app', 'master', 'src/main/java/io/spring/api/exception/CustomizeExceptionHandler.java'), license: 'MIT', lang: 'java' },
      'Gerçekçi bir Spring API\'nin global hata sınıfı. <code>// ...</code> olan yerler kısaltıldı.',
      '@RestControllerAdvice\npublic class CustomizeExceptionHandler extends ResponseEntityExceptionHandler {\n\n  @ExceptionHandler({InvalidRequestException.class})\n  public ResponseEntity<Object> handleInvalidRequest(RuntimeException e, WebRequest request) {\n    InvalidRequestException ire = (InvalidRequestException) e;\n    // ...\n    return handleExceptionInternal(e, error, headers, UNPROCESSABLE_ENTITY, request);\n  }',
      [[1, 'Senin <code>GlobalExceptionHandler</code>\'ınla aynı anotasyon.'],
       [2, '<code>ResponseEntityExceptionHandler</code>\'dan türüyor: Spring\'in kendi standart hatalarını (yanlış JSON, desteklenmeyen metot) da tek yerden biçimlendirmek için.'],
       [8, 'Doğrulama hatasında 400 değil <b>422 Unprocessable Entity</b> dönüyor. İkisi de kullanılır; önemli olan API içinde tutarlı olmak.']]),
    Q('Bu projenin dosyaları <code>javax.validation</code> import ediyor. Senin projende aynen yazsan ne olur?', [
      ['Derlenmez: Spring Boot 3 ve sonrası jakarta.validation kullanır; bu proje eski sürümle yazılmış', 'Doğru. Açık kaynak kod okurken sürümüne bak.', 1],
      ['Çalışır', 'Paket adı değişti; bulunamaz.'], ['Daha hızlı çalışır', 'Hayır.'], ['Uyarı verir ama çalışır', 'Derleme hatası olur.']]),
  ],
  'l-withdraw': [
    READ('Gerçek kodu oku: Fineract\'ta para', { ...GH_RAW('apache/fineract', 'develop', 'fineract-core/src/main/java/org/apache/fineract/organisation/monetary/domain/Money.java'), license: 'Apache-2.0', lang: 'java' },
      'Gerçek bir core banking sistemi parayı çıplak BigDecimal ile değil, para birimini de taşıyan bir <code>Money</code> sınıfıyla tutar. Aynı dosyadan iki kısa parça.',
      'this.amount = amountScaled.setScale(currency.getDecimalPlaces(), getMc().getRoundingMode());\n// ...\npublic int compareTo(final Money other) {\n    if (!this.getCurrencyCode().equals(other.getCurrencyCode())) {\n        throw new UnsupportedOperationException("currencies arent different");\n    }\n    return this.amount.compareTo(other.amount);\n}',
      [[1, 'Constructor\'dan: tutar, para biriminin ondalık hane sayısına (TL için 2) yuvarlanıyor. Ünite 17\'deki setScale\'in aynısı.'],
       [4, 'TL ile dolar karşılaştırılamaz: para birimi farklıysa hata. Para birimi kodları <code>equals</code> ile karşılaştırılıyor (String nesne).'],
       [5, 'Hata mesajında yazım hatası var ("arent different", aslında "farklı" demek istiyor). Gerçek kodda da hata olur; kod incelemesi (Ünite 20) bunları yakalamak için var.'],
       [7, 'En altta yine <code>BigDecimal.compareTo</code>: Ünite 4\'te öğrendiğin kural.']]),
    Q('Fineract yetersiz bakiyede <code>InsufficientAccountBalanceException</code> fırlatıyor. Bu senin koduna göre neyi gösteriyor?', [
      ['Kendi exception sınıfları: hata türü anlamı taşıyor (Ünite 9\'daki AccountNotFoundException gibi)', 'Doğru. Genel IllegalStateException yerine alana özgü bir isim.', 1],
      ['Java\'nın hazır sınıfı', 'Fineract\'ın kendi paketinde.'], ['Checked olmalı', 'Türü konu değil; isim anlam taşıyor.'], ['Gereksiz', 'Hata ayıklamayı ve hata eşlemesini kolaylaştırır.']]),
    Q('Fineract neden parayı <code>Money</code> sınıfıyla sarıyor?', [
      ['Tutarla para birimini ve yuvarlamayı birlikte taşımak, farklı para birimlerinin karışmasını engellemek için', 'Doğru. Bizim projede tek para birimi var; çok dövizli sistemlerde bu şart.', 1],
      ['BigDecimal yavaş olduğu için', 'İçinde yine BigDecimal var.'], ['JPA BigDecimal desteklemez', 'Destekler.'], ['Stil tercihi', 'Güvenlik kararı.']]),
  ],
  'l-transfer': [
    Q('BankofMars projesinde transfer servisi bakiyeyi kendisi değiştirmiyor; RabbitMQ\'ya mesaj atıyor, AccountService mesajı alıp iki hesabı <code>@Transactional</code> bir metotta güncelliyor. Buradaki risk ne?<br><small>(BankofMars\x27ın lisans dosyası yok; bu yüzden kodu alıntılanmadı, anlatıldı.)</small>', [
      ['@Transactional sadece AccountService\'in kendi veritabanını kapsar; mesaj gönderme ile transfer kaydı aynı transaction\'da değil', 'Doğru. Bu yüzden Ünite 15\'te Saga ve Outbox öğreneceksin.', 1],
      ['Risk yok', 'Mesaj gidip kayıt düşmezse (ya da tersi) tutarsızlık olur.'], ['RabbitMQ para kaybeder', 'Sorun araçta değil, transaction sınırında.'], ['@Transactional mesajları da geri alır', 'Almaz.']]),
  ],
  'l-ledger': [
    READ('Gerçek kodu oku: Fineract muhasebe kaydı', { ...GH_RAW('apache/fineract', 'develop', 'fineract-accounting/src/main/java/org/apache/fineract/accounting/journalentry/domain/JournalEntry.java'), license: 'Apache-2.0', lang: 'java' },
      'Fineract\'ın yevmiye kaydı (journal entry). Tablo adı <code>acc_gl_journal_entry</code>; tutar <code>BigDecimal</code> (precision 19, scale 6). <code>...</code> olan yerler kısaltıldı.',
      'public static JournalEntry createNew(final Office office, final PaymentDetail paymentDetail, final GLAccount glAccount,\n        ...\n        final JournalEntryType journalEntryType, final BigDecimal amount, ...) {\n    return new JournalEntry(..., journalEntryType.getValue(), amount, ...);\n}\n\npublic boolean isDebitEntry() {\n    return JournalEntryType.DEBIT.getValue().equals(this.type);\n}',
      [[1, 'Public constructor yerine <b>statik fabrika metodu</b> (<code>createNew</code>). Nesnenin nasıl doğru oluşturulacağı tek yerde.'],
       [1, 'Kayıt müşteri hesabına değil bir <b>GLAccount</b>\'a (muhasebe defteri hesabı) yazılıyor: kasa, müşteri mevduatı, faiz gideri gibi.'],
       [4, 'Enum, sabit bir sayı koduyla (<code>getValue()</code>) saklanıyor. Bu ORDINAL tuzağı değil: kodlar sıraya göre değil, elle sabitlenmiş.'],
       [7, 'Kayıt türünü soran küçük, okunaklı bir metot: <code>if (entry.isDebitEntry())</code>.']]),
    Q('Fineract enum\'u sayı olarak saklıyor. Bu, Ünite 17\'de uyardığımız ORDINAL tuzağına düşer mi?', [
      ['Hayır; her değerin kodu getValue() ile elle sabitlenmiş, enum\'a değer eklemek eski kayıtları bozmaz', 'Doğru. Sorun sayı olması değil, sıraya bağlı olması.', 1],
      ['Evet, aynı sorun', 'Kodlar sıraya bağlı değil.'], ['Enum sayı olarak saklanamaz', 'Saklanabilir.'], ['Fark etmez', 'Eder.']]),
  ],
  'l-idempotency': [
    READ('Gerçek kodu oku: Fineract idempotency', { ...GH_RAW('apache/fineract', 'develop', 'fineract-core/src/main/java/org/apache/fineract/commands/service/IdempotencyKeyResolver.java'), license: 'Apache-2.0', lang: 'java' },
      'Fineract\'ta her işlem bir "komut" olarak işlenir ve her komutun bir idempotency anahtarı vardır.',
      'public String resolve(CommandWrapper wrapper) {\n    return Optional.ofNullable(wrapper.getIdempotencyKey()).orElseGet(() -> getAttribute().orElseGet(idempotencyKeyGenerator::create));\n}',
      [[2, 'Öncelik sırası: istemcinin verdiği anahtar → istek üzerindeki bir özellik → hiçbiri yoksa yeni üretilen anahtar. <code>Optional</code> zinciri Ünite 5\'teki <code>orElseThrow</code>\'un kardeşi.'],
       [2, 'Aynı dosyanın yanındaki <code>SynchronousCommandProcessingService</code>, aynı anahtarla gelen ikinci isteği önceki duruma göre reddeder: PROCESSED, ERROR ya da <b>UNDER_PROCESSING</b>.']]),
    Q('Aynı anahtarla ikinci istek geldiğinde ilki hâlâ işleniyorsa Fineract ne yapar?', [
      ['"İşleniyor" durumuna özel bir hata fırlatır (UNDER_PROCESSING); işlemi ikinci kez yapmaz', 'Doğru. Dersteki "aynı anda iki istek" sorusunun gerçek dünyadaki cevabı.', 1],
      ['İkisini de yapar', 'Idempotency tam olarak bunu engeller.'], ['Bekler ve ikisini de yapar', 'Hayır.'], ['Sunucuyu yeniden başlatır', 'Hayır.']]),
  ],
  'l-api': [
    READ('Gerçek kodu oku: obytes şablonu', { ...GH_RAW('obytes/react-native-template-obytes', 'master', 'src/lib/api/client.tsx'), license: 'MIT', lang: 'ts' },
      'Şirket projelerinde kullanılan bir Expo şablonunun API istemcisi. Dosyanın tamamı bu kadar.',
      'import axios from \'axios\';\nimport Env from \'env\';\n\nexport const client = axios.create({\n  baseURL: Env.EXPO_PUBLIC_API_URL,\n});',
      [[1, 'fetch yerine <b>axios</b>. Farkı: axios 4xx/5xx cevaplarda kendiliğinden hata fırlatır; fetch\'te <code>response.ok</code>\'u sen kontrol ediyorsun.'],
       [5, 'Adres koda yazılmamış: <code>EXPO_PUBLIC_API_URL</code> ortam değişkeninden geliyor. Projenin kökündeki env.ts bu değişkenleri zod ile doğruluyor. Senin <code>API_URL</code> sabitinin olgun hâli (Ünite 19).']]),
    Q('obytes şablonu API kodunu nerede tutuyor?', [
      ['src/lib/api: client.tsx (axios), provider.tsx (React Query), utils.tsx', 'Doğru. Ekranlardan ayrı bir kütüphane klasörü; spendy de src/lib/api kullanıyor.', 1],
      ['Her ekranın içinde', 'Hayır, ayrı.'], ['app/ klasöründe', 'app/ ekranlar içindir.'], ['Backend\'de', 'Bu mobil istemci.']]),
  ],
  'l-rq': [
    READ('Gerçek kodu oku: obytes sağlayıcısı', { ...GH_RAW('obytes/react-native-template-obytes', 'master', 'src/lib/api/provider.tsx'), license: 'MIT', lang: 'ts' },
      'Aynı şablonun React Query kurulumu.',
      'export const queryClient = new QueryClient();\n\nexport function APIProvider({ children }: { children: React.ReactNode }) {\n  useReactQueryDevTools(queryClient);\n  return (\n    // Provide the client to your App\n    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>\n  );\n}',
      [[1, 'Senin dersindeki gibi: QueryClient bileşenin <b>dışında</b>, bir kez oluşturuluyor.'],
       [3, 'Sağlayıcı kendi bileşenine (<code>APIProvider</code>) taşınmış; kök layout sade kalıyor: <code>&lt;APIProvider&gt;&lt;Stack /&gt;&lt;/APIProvider&gt;</code>.'],
       [4, 'Geliştirme araçları için bir hook: önbellekteki sorguları görmeyi sağlar.']]),
  ],
  'l-securestore': [
    Q('smartbank, Supabase oturumunu <code>AsyncStorage</code> ile saklıyor (src/supabase.ts). Bir banka uygulaması için ne önerirsin?<br><small>(smartbank\x27in lisans dosyası yok; bu yüzden kodu alıntılanmadı, anlatıldı.)</small>', [
      ['Oturum ve token\'ları expo-secure-store gibi şifreli bir depoya taşımayı', 'Doğru. Demo uygulamada kabul edilebilir; gerçek bankada token şifreli kasada durmalı.', 1],
      ['Böyle kalsın, fark yok', 'AsyncStorage şifresizdir.'], ['Token\'ı hiç saklama, her açılışta şifre sor', 'Güvenli ama kullanıcı deneyimi kötü; biyometri + güvenli kasa daha iyi.'], ['Koda sabit yaz', 'Asla.']]),
  ],
  'l-form': [
    Q('smartbank\'in kayıt ekranında <code>useForm</code> şu ayarla çağrılıyor: <code>resolver: zodResolver(schema), mode: "onChange"</code>, ve <code>isValid</code> okunuyor. Bunun kullanıcıya etkisi?', [
      ['Her tuşta doğrulama çalışır; form geçerli olana kadar "Devam" düğmesi kapalı tutulabilir', 'Doğru. Varsayılan mod "onSubmit"\'tir: hata ancak gönderince görünür.', 1],
      ['Doğrulama hiç çalışmaz', 'Çalışır.'], ['Sadece sunucuda doğrular', 'Hayır.'], ['Form gönderilemez', 'Gönderilir.']]),
  ],
  'l-saga': [
    Q('BankofMars transfer kaydını kendi veritabanına yazıp bakiye güncellemesini RabbitMQ mesajıyla AccountService\'e bırakıyor. Kayıt yazıldı ama mesaj gitmediyse?', [
      ['Transfer "yapıldı" görünür ama bakiyeler değişmez; Outbox deseni bu boşluğu kapatır', 'Doğru. Okuduğun gerçek kodda gördüğün risk, bu dersin konusu.', 1],
      ['RabbitMQ otomatik düzeltir', 'Düzeltmez.'], ['@Transactional ikisini de geri alır', 'Mesaj veritabanı transaction\'ının parçası değil.'], ['İmkansız', 'Ağ hataları her zaman olur.']]),
  ],
};

/* ---------- Ünite 21: Türkiye'de bankacılık ---------- */
const TR_IBAN_TREE = [['backend', 0, 'dir'], ['src/main/java', 1, 'dir'], ['com/ellekod/bankapi', 2, 'dir'], ['iban', 3, 'dir'], ['IbanValidator.java', 4, 'on new']];
const UNITS_TR = [
 { id: 'u21', level: 'Türkiye', tag: 'Ünite 21', title: 'Türkiye\'de bankacılık', sub: 'IBAN, FAST, Kolay Adres, açık bankacılık ve ödeme imzası',
   repos: [['ÖHVPS API İlke ve Kuralları (BKM)', 'https://ohvps.github.io/', 'Türkiye açık bankacılık standardı: rıza akışı, başlıklar, uç noktalar.'], REPO('iyzico/iyzipay-java', 'Türk ödeme kuruluşunun MIT lisanslı Java istemcisi: HMAC imzalama, BigDecimal tutarlar.'), ['TCMB: FAST', 'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Temel+Faaliyetler/Odeme+Sistemleri/Turkiyedeki+Odeme+Sistemleri/Elektronik+Fon+Transfer+%28EFT%29+Sistemi', 'FAST ve EFT sistemleri.'], ['BKM: Kolay Adres', 'https://bkm.com.tr/urunler-ve-hizmetler/kolay-adres/', 'Telefon, e-posta ya da TCKN ile para gönderme.']],
   lessons: [
  LES('l-iban', 'TR IBAN doğrulama', { file: ['backend', 'src/main/java/com/ellekod/bankapi/iban/IbanValidator.java'], vs: 'IbanValidator ve testini yaz, .\\mvnw test ile çalıştır. Kendi IBAN\'ını da (boşluklu yazarak) dene.', study: [EB('Java StringBuilder BigInteger'), ['Vikipedi: IBAN (Türkiye)', 'https://tr.wikipedia.org/wiki/IBAN'], ['Wikipedia: IBAN doğrulama', 'https://en.wikipedia.org/wiki/International_Bank_Account_Number']] }, [
    INFO('IBAN\'ın kendi sağlaması var', '<code>iban/IbanValidator.java</code> ve testi', 'Bir TR IBAN\'ın biçimini ve iki haneli kontrol numarasını (mod 97) doğrulayan bir sınıf.', 'Yanlış yazılmış bir IBAN\'a para göndermeden önce, sunucuya bile gitmeden yakalanabilir. Her Türk banka uygulamasında bu kontrol vardır.',
      '<p>Türkiye\'de IBAN <b>26 karakterdir</b>: <code>TR</code> + 2 kontrol hanesi + 5 haneli banka kodu + 1 rezerv hane (<code>0</code>) + 16 haneli hesap numarası.</p><p>Doğrulama (ISO 13616, mod 97): ilk 4 karakteri sona taşı, harfleri sayıya çevir (A=10 … Z=35), çıkan dev sayının 97\'ye bölümünden kalan <b>1</b> ise IBAN geçerlidir.</p>'),
    CODE('java', 'backend/src/main/java/com/ellekod/bankapi/iban/IbanValidator.java', 'Statik yardımcı sınıf: nesnesi oluşturulmaz. Dev sayı long\'a sığmaz, bu yüzden <code>BigInteger</code>.', [
      L('package com.ellekod.bankapi.iban;', 'iban paketi', 0), null,
      L('import java.math.BigInteger;', 'çok büyük tam sayılar', 0, { h: '24 haneli sayı long\'un sınırını (19 hane) aşar.' }), null,
      L('public final class IbanValidator {', 'final: kalıtım yok', 0),
      null,
      L('private IbanValidator() {', 'private constructor: new ile oluşturulamaz', 1, { h: 'Sadece statik metot içeren yardımcı sınıflarda constructor gizlenir.' }),
      L('}', 'kapat', 1),
      null,
      L('public static boolean isValidTrIban(String input) {', 'statik doğrulama metodu', 1),
      L('if (input == null) {', 'null gelirse', 2),
      L('return false;', 'geçersiz', 3),
      L('}', 'kapat', 2),
      L('String iban = input.replace(" ", "").toUpperCase();', 'boşlukları sil, büyük harfe çevir', 2, { h: 'Kullanıcı "tr33 0006 ..." diye yazabilir. String değişmez: replace yeni String döndürür.' }),
      L('if (!iban.matches("TR\\\\d{7}0[0-9A-Z]{16}")) {', 'biçim: TR + 7 rakam + 0 + 16 karakter', 2, { h: 'TR, ardından 2 kontrol + 5 banka kodu = 7 rakam, sonra rezerv 0, sonra 16 hane. Java String\'inde \\d için ters bölü iki kez yazılır: \\\\d', m: [[/"TR\\d/, 'Java String\'inde ters bölü kaçışlanır: \\d değil \\\\d yazılır.']] }),
      L('return false;', 'biçim yanlış', 3),
      L('}', 'kapat', 2),
      L('String rearranged = iban.substring(4) + iban.substring(0, 4);', 'ilk 4 karakteri sona taşı', 2, { h: 'substring(4): 4. indeksten sona; substring(0, 4): ilk dört karakter (TR33).' }),
      L('StringBuilder digits = new StringBuilder();', 'rakam dizisini biriktir', 2, { h: 'Döngüde String\'e + ile eklemek her seferinde yeni String üretir; StringBuilder tek nesnede biriktirir.' }),
      L('for (char c : rearranged.toCharArray()) {', 'her karakter için', 2),
      L("digits.append(Character.isLetter(c) ? c - 'A' + 10 : c - '0');", 'harfse A=10…, rakamsa kendisi', 3, { h: 'char\'lar aslında sayıdır: \'T\' - \'A\' = 19, +10 = 29. \'7\' - \'0\' = 7. Tek tırnak: char.', m: [[/"A"/, 'Tek karakter için tek tırnak: \'A\' bir char, "A" bir String.']] }),
      L('}', 'kapat', 2),
      L('return new BigInteger(digits.toString()).mod(BigInteger.valueOf(97)).intValue() == 1;', 'kalan 1 ise geçerli', 2, { m: [[/Long\.parseLong|Integer\.parseInt/, 'Sayı 26 haneye yakın; long\'a sığmaz. BigInteger kullan.']] }),
      L('}', 'kapat', 1),
      L('}', 'kapat', 0)], { tree: TR_IBAN_TREE }),
    CODE('java', 'backend/src/test/java/com/ellekod/bankapi/iban/IbanValidatorTest.java', 'Test dosyası. Buradaki örnek IBAN, Vikipedi\'deki Türkiye örneği; mod 97 ile doğrulandı.', [
      L('package com.ellekod.bankapi.iban;', 'aynı paket', 0), null,
      L('import static org.assertj.core.api.Assertions.assertThat;', 'assertThat', 0), null,
      L('import org.junit.jupiter.api.Test;', 'Test', 0), null,
      L('class IbanValidatorTest {', 'sınıf', 0), null,
      L('@Test', 'test', 1),
      L('void acceptsValidTurkishIban() {', 'geçerli IBAN kabul edilir', 1),
      L('assertThat(IbanValidator.isValidTrIban("TR33 0006 1005 1978 6457 8413 26")).isTrue();', 'boşluklu yazım da geçmeli', 2),
      L('}', 'kapat', 1), null,
      L('@Test', 'test', 1),
      L('void rejectsWrongCheckDigits() {', 'tek hane yanlışsa reddedilir', 1),
      L('assertThat(IbanValidator.isValidTrIban("TR33 0006 1005 1978 6457 8413 27")).isFalse();', 'son hane değişti', 2, { h: 'Mod 97 tek hanelik yazım hatalarının hepsini yakalar.' }),
      L('}', 'kapat', 1),
      L('}', 'kapat', 0)]),
    Q('IBAN mod 97 kontrolünü geçti. Bu, hesabın gerçekten var olduğunu gösterir mi?', [
      ['Hayır; sadece yazımın tutarlı olduğunu gösterir. Hesabın varlığı ve sahibi bankadan sorgulanır', 'Doğru. Banka uygulamaları bu yüzden "alıcı adı" eşleşmesini ayrıca gösterir.', 1],
      ['Evet', 'Uydurma ama tutarlı bir IBAN da geçer.'], ['Sadece Ziraat için', 'Bütün TR IBAN\'lar için aynı.'], ['Para gönderilebilir demek', 'Hesap kapalı olabilir.']]),
  ]),
  LES('l-iban-rn', 'Mobilde IBAN girişi', { file: ['mobile', 'src/utils/iban.ts'], vs: 'iban.ts\'i yaz; transfer formundaki IBAN alanında onChangeText ile formatIban\'ı kullan.', study: [SDT('JavaScript regex'), ['MDN: String.prototype.replace', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace']] }, [
    INFO('Okunabilir IBAN', '<code>mobile/src/utils/iban.ts</code>', 'IBAN\'ı 4\'lü gruplara bölen ve maskeleyen iki fonksiyon.', 'Türk banka uygulamalarında IBAN yazarken 4\'er hanede boşluk eklenir ve hesap kartında IBAN\'ın ortası gizlenir. İkisi de küçük ama her ekranda kullanılan yardımcılar.'),
    CODE('ts', 'mobile/src/utils/iban.ts', 'Saf fonksiyonlar: girdi alır, yeni değer döndürür, başka hiçbir şeye dokunmaz.', [
      L('export function formatIban(value: string): string {', 'gruplara böl', 0),
      L('const clean = value.replace(/\\s+/g, "").toUpperCase();', 'tüm boşlukları sil, büyük harf', 1, { h: '/\\s+/g: bir ya da daha fazla boşluk, g: hepsi (sadece ilki değil).', m: [[/replace\(" ", ""\)/, 'Bu sadece ilk boşluğu siler. Tümü için /\\s+/g kullan.']] }),
      L('return clean.replace(/(.{4})/g, "$1 ").trim();', 'her 4 karakterden sonra boşluk', 1, { h: '(.{4}) dört karakteri yakalar, $1 yakalananı geri koyar. Sondaki fazla boşluğu trim siler.' }),
      L('}', 'kapat', 0),
      null,
      L('export function maskIban(iban: string): string {', 'ortasını gizle', 0),
      L('const clean = iban.replace(/\\s+/g, "");', 'boşlukları sil', 1),
      L('return clean.slice(0, 4) + " **** **** " + clean.slice(-4);', 'ilk 4 ve son 4 görünsün', 1, { h: 'slice(-4): sondan dört karakter.' }),
      L('}', 'kapat', 0)]),
    Q('IBAN\'ı mobilde formatladın. Backend\'e nasıl göndermelisin?', [
      ['Boşluksuz hâliyle; görsel biçim sadece ekran içindir', 'Doğru. Sunucu yine de boşlukları temizlemeli (IbanValidator gibi).', 1],
      ['Boşluklu, kullanıcının gördüğü gibi', 'Veri ile görünüm ayrı tutulur.'], ['Maskeli', 'Maskeli IBAN\'la işlem yapılamaz.'], ['Fark etmez', 'Eder.']]),
  ]),
  LES('l-ohvps', 'Açık bankacılık (ÖHVPS)', { vs: 'ohvps.github.io\'da "Temel Prensipler" bölümünü aç; başlık tablosunu ve rıza durumlarını kendi notlarına yaz.', study: [['ÖHVPS API İlke ve Kuralları', 'https://ohvps.github.io/'], ['BKM: Ödeme Hizmetleri Veri Paylaşım Servisleri', 'https://bkm.com.tr/urunler-ve-hizmetler/odeme-hizmetleri-veri-paylasim-servisleri/'], EB('OAuth2 nedir')] }, [
    INFO('Bankalar arası ortak API', 'Kavram + kısa kod', 'Türkiye\'nin açık bankacılık standardı ÖHVPS ile başka bir bankadaki hesabı (müşteri izniyle) okumak.', 'BKM\'nin yayımladığı ÖHVPS kuralları Akbank, Garanti, İş, Yapı Kredi, Ziraat gibi bankaların uyduğu ortak API\'dir. İki hizmet vardır: <b>HBH</b> (Hesap Bilgisi Hizmeti) ve <b>ÖBH</b> (Ödeme Emri Başlatma Hizmeti). Banka HHS, uygulamayı yapan taraf YÖS diye geçer.',
      '<p>Akış (HBH, sürüm 2.0.1): <code>POST /hesap-bilgisi-rizasi</code> ile rıza istenir (durum <b>B</b>: yetki bekleniyor) → müşteri kendi bankasında onaylar (<b>Y</b>) → <code>POST /erisim-belirteci</code> ile erişim belirteci alınır (<b>K</b>) → <code>GET /hesaplar</code>, <code>/islemler</code>. Bireysel rıza en fazla 6 ay geçerlidir.</p><p>Tutarlar JSON\'da <b>sayı değil metin</b> olarak gönderilir (ör. <code>"1500.00"</code>): ondalık hassasiyet kaybolmasın diye.</p>'),
    CODE('java', 'backend/src/main/java/com/ellekod/bankapi/ohvps/OhvpsClient.java', 'Hesap listesini isteyen metot. Gerçekte ayrıca Authorization, X-JWS-Signature ve BKM\'den alınan istemci sertifikası (mTLS) gerekir; burada başlık mantığına odaklanıyoruz.', [
      L('public String getAccounts(String accessToken, String groupId) {', 'hesapları getir', 1),
      L('return restClient.get()', 'GET isteği', 2),
      L('.uri("/ohvps/hbh/s2.0/hesaplar")', 'yol: /ohvps/[grup]/[sürüm]/[kaynak]', 4, { h: 'Kalıp: [banka ön eki]/ohvps/hbh/s2.0/hesaplar. hbh: Hesap Bilgisi Hizmeti, s2.0: sürüm.', m: [[/s1\.1/, 'Güncel sürüm s2.0.']] }),
      L('.header("X-Request-ID", UUID.randomUUID().toString())', 'her çağrıya benzersiz kimlik', 4, { h: 'Her istekte yeni bir UUID: logları ve şikayetleri bu kimlikle eşleştirirsin.' }),
      L('.header("X-Group-ID", groupId)', 'aynı rızaya ait çağrılarda aynı değer', 4),
      L('.header("X-ASPSP-Code", aspspCode)', 'bankanın (HHS) 4 haneli kodu', 4),
      L('.header("X-TPP-Code", tppCode)', 'senin (YÖS) 4 haneli kodun', 4),
      L('.header("PSU-Initiated", "E")', 'müşteri mi başlattı: E evet, H sistem', 4),
      L('.header("X-Access-Token", accessToken)', 'rızaya bağlı erişim belirteci', 4),
      L('.retrieve()', 'gönder', 4),
      L('.body(String.class);', 'cevap', 4),
      L('}', 'kapat', 1)]),
    Q('ÖHVPS tutarları neden JSON\'da sayı değil metin (<code>"1500.00"</code>) olarak taşıyor?', [
      ['Birçok JSON kütüphanesi sayıları double\'a çevirir; metin, ondalık hassasiyeti korur', 'Doğru. Ünite 4\'teki BigDecimal kararının API\'deki karşılığı.', 1],
      ['Daha kısa olduğu için', 'Daha uzun.'], ['Türkçe karakter için', 'İlgisi yok.'], ['Rastgele bir seçim', 'Bilinçli bir karar.']]),
    Q('Rıza durumu <b>B</b> iken <code>GET /hesaplar</code> çağırırsan?', [
      ['Reddedilir: müşteri henüz kendi bankasında onaylamadı (Y) ve erişim belirteci alınmadı (K)', 'Doğru. Rıza akışı bitmeden veri yok.', 1],
      ['Hesaplar gelir', 'Gelmez.'], ['Banka otomatik onaylar', 'Onayı müşteri verir.'], ['Rıza iptal olur', 'Hayır; beklemede kalır.']]),
    Q('ÖBH\'de ödeme sistemi alanı H, F ya da E olabilir. Bunlar neyin kısaltması?', [
      ['Havale (aynı banka), FAST (7/24 anlık), EFT', 'Doğru.', 1], ['Hızlı, Fiyatlı, Ekonomik', 'Hayır.'], ['Hesap, Fatura, E-posta', 'Hayır.'], ['Hepsi aynı', 'Farklı sistemler.']]),
    Q('FAST için doğru olan hangisi?', [
      ['TCMB\'nin işlettiği, EFT\'den bağımsız, 7/24 çalışan anlık ödeme sistemi; Kolay Adres onun üstünde çalışır', 'Doğru. Kolay Adres\'le en fazla 5 tanım yapılabilir: telefon, e-posta, TCKN gibi.', 1],
      ['Sadece mesai saatlerinde çalışır', 'Bu eski EFT\'nin özelliği.'], ['Bir bankanın kendi ürünü', 'TCMB sistemi.'], ['Sadece kurumsal müşteriler içindir', 'Bireysel de kullanır.']]),
  ]),
  LES('l-hmac', 'Ödeme API\'si imzalama', { file: ['backend', 'src/main/java/com/ellekod/bankapi/security/HmacSigner.java'], vs: 'HmacSigner\'ı yaz ve bir test ekle: aynı anahtar ve veriyle iki kez çağırınca aynı imza, tek harf değişince farklı imza.', study: [['iyzico/iyzipay-java', 'https://github.com/iyzico/iyzipay-java'], EB('Java HMAC SHA256'), ['Java HexFormat', 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HexFormat.html']] }, [
    READ('Gerçek kodu oku: iyzico', { ...GH_RAW('iyzico/iyzipay-java', 'master', 'src/main/java/com/iyzipay/IyziAuthV2Generator.java'), license: 'MIT', lang: 'java' },
      'Türkiye\'de yaygın bir ödeme kuruluşunun resmi Java istemcisi, her isteği gizli anahtarla imzalıyor. Aynı dosyadan parçalar, <code>// ...</code> olan yerler kısaltıldı.',
      'String input = "apiKey:" + apiKey + "&randomKey:" + randomString + "&signature:" + getHmacSHA256Signature(path, secretKey, randomString, request);\nreturn DatatypeConverter.printBase64Binary(input.getBytes("UTF-8"));\n// ...\nString dataToSign = randomString + getPayload(path, request);\nMac mac = Mac.getInstance("HmacSHA256");\n// ...\nreturn DatatypeConverter.printHexBinary(mac.doFinal(dataToSign.getBytes("UTF-8"))).toLowerCase();\n// ...\nreturn request == null ? path : path + new Gson().toJson(request);',
      [[1, 'Başlık değeri: API anahtarı + rastgele anahtar + imza, sonra Base64. Gizli anahtarın kendisi <b>asla</b> gönderilmiyor.'],
       [4, 'İmzalanan veri: rastgele anahtar + yol + istek gövdesi (JSON). Gövdede tek harf değişirse imza tutmaz.'],
       [5, 'HMAC-SHA256: gizli anahtarla üretilen, taklit edilemeyen bir özet.'],
       [7, '<code>DatatypeConverter</code> (javax.xml.bind) Java 11\'den beri JDK\'da yok; bu kütüphane eski Java uyumluluğu için ek bağımlılık ister. Java 17+\'da yerine <code>HexFormat</code> kullanılır: şimdi yazacağın kod.']]),
    CODE('java', 'backend/src/main/java/com/ellekod/bankapi/security/HmacSigner.java', 'iyzico\'daki imzalamanın modern Java ile yazılmış hâli.', [
      L('package com.ellekod.bankapi.security;', 'paket', 0), null,
      L('import java.nio.charset.StandardCharsets;', 'UTF_8 sabiti', 0, { h: '"UTF-8" metni yerine sabit: yazım hatası yapılamaz ve checked exception gerekmez.' }),
      L('import java.util.HexFormat;', 'Java 17+ hex çevirici', 0),
      L('import javax.crypto.Mac;', 'Mac', 0),
      L('import javax.crypto.spec.SecretKeySpec;', 'anahtar', 0), null,
      L('public final class HmacSigner {', 'yardımcı sınıf', 0), null,
      L('private HmacSigner() {', 'oluşturulamaz', 1),
      L('}', 'kapat', 1), null,
      L('public static String sign(String secretKey, String data) throws Exception {', 'imzala', 1),
      L('Mac mac = Mac.getInstance("HmacSHA256");', 'algoritma', 2),
      L('mac.init(new SecretKeySpec(secretKey.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));', 'gizli anahtarla başlat', 2),
      L('byte[] raw = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));', 'imzayı hesapla', 2),
      L('return HexFormat.of().formatHex(raw);', 'küçük harfli hex metin', 2, { m: [[/DatatypeConverter/, 'DatatypeConverter modern JDK\'da yok. HexFormat.of().formatHex(raw) kullan.']] }),
      L('}', 'kapat', 1),
      L('}', 'kapat', 0)]),
    Q('iyzico istemcisinde tutar alanı <code>private BigDecimal price;</code>, ÖHVPS\'te ise metin. İkisinin ortak noktası?', [
      ['İkisi de double\'dan kaçınıyor: biri Java tipinde BigDecimal, diğeri JSON\'da metin', 'Doğru. Ünite 4\'ten beri gördüğün kural gerçek Türk ödeme sistemlerinde de aynı.', 1],
      ['Hiçbiri', 'İkisi de hassasiyeti koruyor.'], ['İkisi de float kullanıyor', 'Hayır.'], ['Rastlantı', 'Bilinçli.']]),
    Q('İmzalı istek yolda değiştirilirse sunucu nasıl anlar?', [
      ['Aynı gizli anahtarla imzayı yeniden hesaplar; tutmazsa reddeder', 'Doğru. JWT imzasıyla (Ünite 11) aynı fikir.', 1],
      ['Anlayamaz', 'İmza bunun için var.'], ['IP adresine bakar', 'Yetersiz.'], ['Kullanıcıya sorar', 'Hayır.']]),
  ]),
 ] },
];
