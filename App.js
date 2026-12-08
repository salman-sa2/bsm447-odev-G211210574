
import { useState, useEffect } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

// Türkiye'deki illerin bilgilerini alacağımız API adresi
const API_URL = 'https://api.turkiyeapi.dev/v1/provinces';

export default function App() {

  // İç Anadolu illerini tutan state
  const [cities, setCities] = useState([]);

  // Verilerin yüklenme durumunu tutan state
  const [loading, setLoading] = useState(true);

  // Hata mesajını tutan state
  const [error, setError] = useState(null);


  // ==========================================
  // 1. API BAĞLANTISI VE VERİ ÇEKME
  // ==========================================

  const fetchCities = async () => {

    try {

      // API'ye GET isteği gönderiyoruz.
      const response = await fetch(API_URL);

      // Sunucu başarılı cevap vermediyse hata oluştur.
      if (!response.ok) {
        throw new Error('API bağlantısı başarısız!');
      }

      // Gelen cevabı JSON formatına dönüştür.
      const result = await response.json();

      // API'den gelen bütün illeri al.
      const allCities = result.data;

      // Sadece İç Anadolu Bölgesi'ndeki illeri seç.
      const filteredCities = allCities.filter(
        (city) => city.region.tr === 'İç Anadolu'
      );

      // Filtrelenen illeri state içerisine kaydet.
      setCities(filteredCities);

      // Sonuçları terminalde kontrol et.
      console.log('Toplam il sayısı:', allCities.length);
      console.log('İç Anadolu il sayısı:', filteredCities.length);

    } catch (err) {

      // Bağlantı hatası oluşursa hata mesajını kaydet.
      console.log('Hata:', err.message);
      setError('İl bilgileri alınamadı.');

    } finally {

      // Veri çekme işleminin bittiğini belirt.
      setLoading(false);

    }

  };

  // Uygulama ilk açıldığında API fonksiyonunu çalıştır.
  // Boş [] dizisi gereksiz API isteklerini engeller.
  useEffect(() => {
    fetchCities();
  }, []);


  // ==========================================
  // 2. İL KARTININ OLUŞTURULMASI (YENİ)
  // ==========================================

  // FlatList bu fonksiyonu her il için çalıştırır.
  // item: API'den gelen tek bir ilin bilgileridir.
  const renderCity = ({ item }) => {

    return (

      // Bir ilin bütün bilgilerini kapsayan kart
      <View style={styles.card}>

        {/* İl plaka numarasının bulunduğu kutu */}
        <View style={styles.plateBox}>

          <Text style={styles.plateText}>

            {/* Tek haneli plakaların başına 0 ekle.
                Örneğin: 6 -> 06 */}

            {item.id.toString().padStart(2, '0')}

          </Text>

        </View>

        {/* İl bilgilerinin bulunduğu bölüm */}
        <View style={styles.cityInfo}>

          {/* İl adı */}
          <Text style={styles.cityName}>
            {item.name}
          </Text>

          {/* İl nüfusu */}
          {/* Sayıyı Türkçe sayı formatına dönüştür.
              Örneğin: 1500000 -> 1.500.000 */}

          <Text style={styles.cityPopulation}>
            Nüfus: {item.population.toLocaleString('tr-TR')}
          </Text>

          {/* İlin bulunduğu bölge */}
          <Text style={styles.cityRegion}>
            Bölge: {item.region.tr}
          </Text>

        </View>

      </View>

    );

  };


  // ==========================================
  // 3. ANA EKRAN
  // ==========================================

  return (

    <View style={styles.container}>

      {/* Uygulamanın üst başlık bölümü */}
      <View style={styles.header}>

        <Text style={styles.title}>
          İç Anadolu Rehberi
        </Text>

        <Text style={styles.headerSubtitle}>
          Türkiye'nin merkezini keşfet
        </Text>

      </View>


      {/* Veri yüklenirken dönen göstergeyi göster */}
      {loading && (

        <View style={styles.center}>

          <ActivityIndicator
            size="large"
            color="#193B54"
          />

          <Text style={styles.loadingText}>
            Veriler yükleniyor...
          </Text>

        </View>

      )}


      {/* API bağlantısında hata oluşursa göster */}
      {error && (

        <View style={styles.center}>

          <Text style={styles.error}>
            {error}
          </Text>

        </View>

      )}


      {/* Veriler başarıyla geldiğinde listeyi göster */}
      {!loading && !error && (

        <>

          {/* Toplam il sayısı */}
          <Text style={styles.subtitle}>
            Toplam {cities.length} il bulundu.
          </Text>

          {/* FlatList ile illeri listeliyoruz */}
          <FlatList

            // Listelenecek il dizisi
            data={cities}

            // Her ilin görünümünü oluşturan fonksiyon
            renderItem={renderCity}

            // Her il için benzersiz anahtar
            keyExtractor={(item) => item.id.toString()}

            // Listenin iç boşlukları
            contentContainerStyle={styles.listContent}

            // Sağdaki kaydırma çubuğunu gizle
            showsVerticalScrollIndicator={false}

          />

        </>

      )}

    </View>

  );

}


// ==========================================
// 4. TASARIM VE STİLLER
// ==========================================

const styles = StyleSheet.create({

  // Ana ekranın tasarımı
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#F1F5F9',
  },

  // Üst başlık bölümünün tasarımı
  header: {
    backgroundColor: '#193B54',
    paddingHorizontal: 20,
    paddingVertical: 22,
  },

  // Uygulamanın ana başlığı
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // Başlığın altındaki açıklama
  headerSubtitle: {
    fontSize: 14,
    color: '#C7DAE8',
    marginTop: 5,
  },

  // Toplam il sayısını gösteren yazı
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginHorizontal: 20,
    marginVertical: 15,
  },

  // FlatList içerisindeki boşluklar
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 25,
  },

  // Her ilin kart tasarımı
  card: {
    flexDirection: 'row', // Elemanları yan yana yerleştir
    alignItems: 'center', // Dikey olarak ortala
    backgroundColor: '#FFFFFF',
    borderRadius: 12,    // Kartın köşelerini yuvarla
    padding: 15,
    marginBottom: 12,

    // Android için gölge
    elevation: 2,

    // iOS için gölge
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  // Plaka numarasının bulunduğu kutu
  plateBox: {
    width: 58,
    height: 58,
    borderRadius: 10,
    backgroundColor: '#E2EDF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  // Plaka numarasının yazı tasarımı
  plateText: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#193B54',
  },

  // İl bilgilerinin bulunduğu alan
  cityInfo: {
    flex: 1,
  },

  // İl adı
  cityName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#193B54',
    marginBottom: 5,
  },

  // İl nüfusu
  cityPopulation: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 3,
  },

  // Bölge adı
  cityRegion: {
    fontSize: 13,
    color: '#64748B',
  },

  // Yüklenme ve hata mesajlarını ortalamak için
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Yükleniyor mesajı
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#64748B',
  },

  // Hata mesajı
  error: {
    fontSize: 16,
    color: 'red',
  },

});
