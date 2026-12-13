
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity, // Kaydetme düğmesi için
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// Ortak kayıt sistemine erişmek için
import { useSavedCities } from '../context/SavedContext';

// ==========================================
// 1. YARDIMCI FONKSİYONLAR
// ==========================================

// Sayıları Türkçe sayı formatına dönüştürür.
// Örneğin: 1500000 -> 1.500.000
// Veri eksikse kullanıcıya "Bilinmiyor" gösterir.

function formatNumber(value, unit = '') {

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 'Bilinmiyor';
  }

  return value.toLocaleString('tr-TR') + unit;

}


// API'den gelen true ve false değerlerini
// Türkçe metne dönüştüren fonksiyon.

function formatBoolean(value) {

  if (value === true) {
    return 'Evet';
  }

  if (value === false) {
    return 'Hayır';
  }

  return 'Bilinmiyor';

}


// ==========================================
// 2. TEKRAR KULLANILABİLİR BİLGİ KARTI
// ==========================================

// Her bilgi için ayrı tasarım yazmak yerine
// ortak bir bileşen oluşturuyoruz.

// icon: Kartın simgesi
// label: Bilginin başlığı
// value: Bilginin değeri

function InfoCard({ icon, label, value }) {

  return (

    <View style={styles.statCard}>

      {/* Bilginin simgesi */}
      <Text style={styles.statIcon}>
        {icon}
      </Text>

      {/* Bilginin başlığı */}
      <Text style={styles.statLabel}>
        {label}
      </Text>

      {/* Bilginin değeri */}
      <Text style={styles.statValue}>
        {value}
      </Text>

    </View>

  );

}


// ==========================================
// 3. İL DETAY EKRANI
// ==========================================

export default function DetailScreen({ route }) {

  // Liste ekranından gönderilen il bilgilerini al.
  // Bütün bilgiler daha önce API'den çekilmiştir.

  const { city } = route.params;

  // ==========================================
  // KAYIT SİSTEMİ
  // ==========================================

  // Context içerisindeki kayıt kontrolü ve
  // kaydetme fonksiyonlarını alıyoruz.
  const {
    isSaved,
    toggleCity,
    loadingSaved,
    ready,
    saving,
  } = useSavedCities();


  // Seçilen ilin kayıtlı olup olmadığını kontrol et.
  // İl kayıtlıysa true, değilse false olur.
  const saved = isSaved(city.id);

  // ==========================================
  // İLÇELERİ NÜFUSA GÖRE SIRALAMA
  // ==========================================

  // API'den gelen districts alanını kontrol ediyoruz.
  // Eğer ilçe bilgileri bir dizi değilse boş dizi kullan.
  // Böylece veri eksik olduğunda uygulama çökmez.

  const districts = Array.isArray(city.districts)
    ? city.districts
    : [];


  // Spread operatörü (...) ile dizinin kopyasını oluştur.
  // Çünkü sort() fonksiyonu orijinal diziyi değiştirir.

  // İlçeleri nüfusa göre büyükten küçüğe sırala.
  // Nüfusu bilinmeyen ilçeleri listenin sonuna yerleştir.

  const sortedDistricts = [...districts].sort((a, b) => {

    // Birinci ilçenin nüfusu
    const populationA = Number.isFinite(a.population)
      ? a.population
      : -1;

    // İkinci ilçenin nüfusu
    const populationB = Number.isFinite(b.population)
      ? b.population
      : -1;

    // Büyük nüfusa sahip ilçeyi önce göster.
    return populationB - populationA;

  });


  // ========================================
  // NÜFUS YOĞUNLUĞU HESAPLAMA
  // ========================================

  // Formül: Nüfus / Yüzölçümü
  // Sonucun birimi: kişi/km²

  // İlk olarak gerekli değerlerin geçerli olup
  // olmadığını kontrol ediyoruz.

  const hasValidDensity =
    Number.isFinite(city.population) &&
    Number.isFinite(city.area) &&
    city.area > 0;

  // Alan 0 veya geçersizse bölme işlemi yapma.
  // Böylece Infinity veya NaN gibi sonuçları önle.

  const populationDensity = hasValidDensity
    ? city.population / city.area
    : null;


  // Nüfus yoğunluğunu Türkçe sayı formatına çevir.
  // Virgülden sonra yalnızca 1 basamak göster.

  const formattedDensity = populationDensity !== null

    ? populationDensity.toLocaleString('tr-TR', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }) + ' kişi/km²'

    : 'Bilinmiyor';


  // ========================================
  // 4. EKRANIN GÖRÜNÜMÜ
  // ========================================

  return (

    <SafeAreaView
      style={styles.container}
      edges={['left', 'right', 'bottom']}
    >

      {/* ScrollView sayesinde ekranın tamamı kaydırılabilir.
          Yarın ilçe listesini eklediğimizde de kullanacağız. */}

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* ================================= */}
        {/* ÜST İL KARTI                      */}
        {/* ================================= */}

        <View style={styles.heroCard}>

          {/* Plaka numarasını iki basamaklı göster */}
          <Text style={styles.plate}>
            {city.id.toString().padStart(2, '0')}
          </Text>

          {/* Seçilen ilin adı */}
          <Text style={styles.cityName}>
            {city.name}
          </Text>

          {/* İlin bulunduğu bölge */}
          <Text style={styles.region}>
            {city.region.tr} Bölgesi
          </Text>

        </View>


          {/* ====================================== */}
          {/* İL KAYDETME DÜĞMESİ                   */}
          {/* ====================================== */}

          <TouchableOpacity

            // İl kayıtlıysa yeşil tasarım kullan.
            // Kayıtlı değilse normal mavi tasarım kullan.
            style={[
              styles.saveButton,
              saved && styles.savedButton,
              (!ready || saving) && styles.disabledButton,
            ]}

            // Düğmeye basılınca seçilen ili kaydet veya sil.
            onPress={() => toggleCity(city)}

            // Bir işlem devam ediyorsa düğmeyi pasif yap.
            disabled={!ready || saving}

            activeOpacity={0.7}

          >

            <Text style={styles.saveButtonIcon}>

              {/* Kayıtlıysa dolu, değilse boş yıldız göster. */}
              {saved ? '★' : '☆'}

            </Text>


            <Text style={styles.saveButtonText}>

              {/* Kayıt durumuna göre düğmenin yazısını değiştir. */}

              {loadingSaved
                ? 'Kayıtlar yükleniyor...'
                : !ready
                  ? 'Kayıtlar okunamadı'
                  : saving
                    ? 'İşleniyor...'
                    : saved
                      ? 'Kaydedilenlerden çıkar'
                      : 'Kaydet'}

            </Text>

          </TouchableOpacity>



          {/* ================================= */}
          {/* İSTATİSTİK KARTLARI               */}
          {/* ================================= */}

          <Text style={styles.sectionTitle}>
            İl İstatistikleri
          </Text>


          {/* Birinci satır: Nüfus ve yüzölçümü */}

          <View style={styles.statRow}>

            <InfoCard
              icon="👥"
              label="Nüfus"
              value={formatNumber(city.population)}
            />

            <InfoCard
              icon="📐"
              label="Yüzölçümü"
              value={formatNumber(city.area, ' km²')}
            />

        </View>


        {/* İkinci satır: Rakım ve nüfus yoğunluğu */}

        <View style={styles.statRow}>

          <InfoCard
            icon="⛰️"
            label="Rakım"
            value={formatNumber(city.altitude, ' m')}
          />

          <InfoCard
            icon="📊"
            label="Nüfus Yoğunluğu"
            value={formattedDensity}
          />

        </View>


        {/* ================================= */}
        {/* DİĞER İL BİLGİLERİ                */}
        {/* ================================= */}

        <View style={styles.infoCard}>

          <Text style={styles.sectionTitle}>
            Diğer Bilgiler
          </Text>


          {/* Büyükşehir bilgisi */}
          <View style={styles.infoRow}>

            <Text style={styles.infoLabel}>
              🏙️ Büyükşehir
            </Text>

            {/* true ise yeşil, false ise kırmızı renk kullan.
                Veri bilinmiyorsa gri renk kullan. */}

            <Text
              style={[
                styles.statusValue,

                city.isMetropolitan === true
                  ? styles.positive
                  : city.isMetropolitan === false
                    ? styles.negative
                    : styles.unknown,
              ]}
            >

              {formatBoolean(city.isMetropolitan)}

            </Text>

          </View>


          {/* İki bilgi arasındaki ayırıcı çizgi */}
          <View style={styles.divider} />


          {/* Denize kıyısı olup olmadığı */}
          <View style={styles.infoRow}>

            <Text style={styles.infoLabel}>
              🌊 Denize Kıyısı
            </Text>

            <Text
              style={[
                styles.statusValue,

                city.isCoastal === true
                  ? styles.positive
                  : city.isCoastal === false
                    ? styles.negative
                    : styles.unknown,
              ]}
            >

              {formatBoolean(city.isCoastal)}

            </Text>

          </View>

        </View>


        
        {/* ====================================== */}
        {/* İLÇE LİSTESİ                           */}
        {/* ====================================== */}

        <View style={styles.districtSection}>

          {/* İlçeler başlığı ve toplam ilçe sayısı */}
          <View style={styles.districtHeader}>

            <Text style={styles.districtTitle}>
              İlçeler
            </Text>

            {/* Dizinin length özelliği ile ilçe sayısını al */}
            <Text style={styles.districtCount}>
              {sortedDistricts.length} ilçe
            </Text>

          </View>


          {/* Listenin sıralama yönünü kullanıcıya göster */}
          <Text style={styles.districtSubtitle}>
            Nüfusa göre büyükten küçüğe ↓
          </Text>


          {/* API'den hiç ilçe bilgisi gelmediyse mesaj göster */}
          {sortedDistricts.length === 0 && (

            <Text style={styles.emptyDistricts}>
              İlçe bilgisi bulunamadı.
            </Text>

          )}


          {/* ==================================== */}
          {/* İLÇE KARTLARININ OLUŞTURULMASI        */}
          {/* ==================================== */}

          {/* map() fonksiyonu her ilçe için bir kart oluşturur.
              district: Bir ilçenin bilgilerini içerir.
              index: İlçenin dizideki sıra numarasıdır. */}

          {sortedDistricts.map((district, index) => (

            <View
              key={district.id}
              style={styles.districtCard}
            >

              {/* İlçenin sıra numarası */}
              <View style={styles.rankBox}>

                <Text style={styles.rankText}>

                  {/* index 0'dan başladığı için 1 ekliyoruz */}
                  {index + 1}

                </Text>

              </View>


              {/* İlçenin bilgilerinin bulunduğu alan */}
              <View style={styles.districtInfo}>

                {/* İlçe adı */}
                <Text style={styles.districtName}>
                  {district.name}
                </Text>

                {/* İlçe nüfusu */}
                {/* Dün oluşturduğumuz formatNumber fonksiyonunu
                    tekrar kullanarak Türkçe sayı formatı elde et. */}

                <Text style={styles.districtPopulation}>
                  Nüfus: {formatNumber(district.population)}
                </Text>

              </View>

            </View>

          ))}

        </View>



        {/* Kaydetme düğmesini sonraki günlerde ekleyeceğiz. */}


        {/* Kullanılan veri kaynağı */}
        <Text style={styles.source}>
          Veri kaynağı: TürkiyeAPI
        </Text>

      </ScrollView>

    </SafeAreaView>

  );

}


// ==========================================
// 5. EKRANIN TASARIMI
// ==========================================

const styles = StyleSheet.create({

  // Ana ekran
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  // ScrollView içerisindeki boşluklar
  content: {
    padding: 16,
    paddingBottom: 30,
  },

  // Üstteki büyük il kartı
  heroCard: {
    backgroundColor: '#193B54',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginBottom: 24,
  },

  // Plaka numarasının tasarımı
  plate: {
    fontSize: 52,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // İl adının tasarımı
  cityName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },

  // Bölge adının tasarımı
  region: {
    fontSize: 15,
    color: '#C7DAE8',
    marginTop: 6,
  },

  // Bölüm başlıklarının tasarımı
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#193B54',
    marginBottom: 14,
  },

  // İki istatistik kartını yan yana yerleştir.
  statRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },

  // Her istatistik kartının tasarımı
  statCard: {

    // İki kartın eşit genişlikte olmasını sağlar.
    flex: 1,

    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    minHeight: 125,

    // Android gölge efekti
    elevation: 2,

    // iOS gölge efekti
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  // İstatistik kartının simgesi
  statIcon: {
    fontSize: 26,
    marginBottom: 10,
  },

  // İstatistik kartının başlığı
  statLabel: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 7,
  },

  // İstatistik kartının sayısal değeri
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#193B54',
  },

  // Diğer bilgilerin bulunduğu kart
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginTop: 10,
    elevation: 2,
  },

  // Bilgi adı ve değerini yan yana yerleştir.
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },

  // Bilginin başlığı
  infoLabel: {
    fontSize: 15,
    color: '#475569',
  },

  // Evet / Hayır yazısının ortak tasarımı
  statusValue: {
    fontSize: 15,
    fontWeight: 'bold',
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 8,
    overflow: 'hidden',
  },

  // true değerleri için yeşil tasarım
  positive: {
    color: '#15803D',
    backgroundColor: '#DCFCE7',
  },

  // false değerleri için kırmızı tasarım
  negative: {
    color: '#B91C1C',
    backgroundColor: '#FEE2E2',
  },

  // Eksik değerler için gri tasarım
  unknown: {
    color: '#64748B',
    backgroundColor: '#E2E8F0',
  },

  // Bilgiler arasındaki ayırıcı çizgi
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },

  // Veri kaynağını belirten yazı
  source: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 25,
  },


  // ==========================================
  // İLÇE LİSTESİNİN TASARIMI
  // ==========================================

  // İlçe listesinin ana kapsayıcısı
  districtSection: {
    marginTop: 25,
  },

  // İlçeler başlığını ve ilçe sayısını
  // yan yana yerleştiren alan
  districtHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  // İlçeler başlığının tasarımı
  districtTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#193B54',
  },

  // Toplam ilçe sayısının tasarımı
  districtCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#193B54',
    backgroundColor: '#E2EDF4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },

  // Sıralama yönünü belirten açıklama
  districtSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 15,
  },

  // Her ilçenin kart tasarımı
  districtCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,

    // Android için gölge
    elevation: 2,

    // iOS için gölge
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  // İlçenin sıra numarasının bulunduğu kutu
  rankBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#E2EDF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  // Sıra numarasının yazı tasarımı
  rankText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#193B54',
  },

  // İlçe bilgilerinin bulunduğu alan
  districtInfo: {
    flex: 1,
  },

  // İlçe adının tasarımı
  districtName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#193B54',
    marginBottom: 5,
  },

  // İlçe nüfusunun tasarımı
  districtPopulation: {
    fontSize: 14,
    color: '#64748B',
  },

  // İlçe bilgisi bulunamadığında gösterilecek mesaj
  emptyDistricts: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    paddingVertical: 25,
  },

  // ==========================================
  // KAYDETME DÜĞMESİNİN TASARIMI
  // ==========================================

  // Normal kaydetme düğmesi
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#193B54',
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginBottom: 24,
  },

  // İl kayıtlı olduğunda kullanılacak yeşil renk
  savedButton: {
    backgroundColor: '#15803D',
  },

  // İşlem devam ederken düğmenin görünümü
  disabledButton: {
    opacity: 0.5,
  },

  // Kaydetme düğmesinin yıldız simgesi
  saveButtonIcon: {
    color: '#FFFFFF',
    fontSize: 24,
    marginRight: 10,
  },

  // Kaydetme düğmesinin yazısı
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },


});
