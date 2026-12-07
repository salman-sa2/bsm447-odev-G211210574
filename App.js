
import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

// Türkiye'deki illerin bilgilerini alacağımız API adresi
const API_URL = 'https://api.turkiyeapi.dev/v1/provinces';

export default function App() {

  // API'den gelen İç Anadolu illerini tutacağımız state.
  // Başlangıçta boş bir dizidir.
  const [cities, setCities] = useState([]);

  // Verilerin yüklenme durumunu kontrol eder.
  const [loading, setLoading] = useState(true);

  // Bağlantı hatası olursa hata mesajını burada tutacağız.
  const [error, setError] = useState(null);

  // API'den verileri çeken asenkron fonksiyon
  const fetchCities = async () => {

    try {

      // API sunucusuna GET isteği gönderiyoruz.
      // await: Sunucudan cevap gelmesini bekler.
      const response = await fetch(API_URL);

      // Sunucudan başarılı bir cevap gelip gelmediğini kontrol et.
      if (!response.ok) {
        throw new Error('API bağlantısı başarısız!');
      }

      // Gelen cevabı JSON formatına dönüştürüyoruz.
      const result = await response.json();

      // API'nin data alanı içerisindeki tüm illeri alıyoruz.
      const allCities = result.data;

      // Türkiye'deki toplam il sayısını terminalde göster.
      console.log('Toplam il sayısı:', allCities.length);

      // filter() ile sadece İç Anadolu Bölgesi'ndeki illeri seç.
      const filteredCities = allCities.filter(
        (city) => city.region.tr === 'İç Anadolu'
      );

      // Filtrelenen illeri state içerisine kaydet.
      // State değişince ekran otomatik olarak güncellenir.
      setCities(filteredCities);

      // Sonuçları kontrol etmek için terminale yazdır.
      console.log('İç Anadolu il sayısı:', filteredCities.length);

      // Filtrelenen illerin isimlerini terminale yazdır.
      console.log(filteredCities.map((city) => city.name));

    } catch (err) {

      // API isteğinde hata oluşursa burası çalışır.
      console.log('Hata:', err.message);

      setError('İl bilgileri alınamadı.');

    } finally {

      // İstek başarılı veya başarısız olsa da
      // yükleme işleminin bittiğini belirtiyoruz.
      setLoading(false);

    }

  };

  // useEffect, uygulamanın ilk açılışında çalışır.
  // Boş [] dizisi sayesinde her ekran güncellemesinde
  // API'ye tekrar istek gönderilmez.
  useEffect(() => {
    fetchCities();
  }, []);

  // Kullanıcıya gösterilecek ekran
  return (
    <View style={styles.container}>

      {/* Uygulamanın başlığı */}
      <Text style={styles.title}>
        İç Anadolu Rehberi
      </Text>

      {/* Veriler yüklenirken gösterilecek mesaj */}
      {loading && (
        <Text>Veriler yükleniyor...</Text>
      )}

      {/* Hata oluşursa gösterilecek mesaj */}
      {error && (
        <Text style={styles.error}>{error}</Text>
      )}

      {/* Veriler başarıyla geldiğinde bu bölüm gösterilir */}
      {!loading && !error && (
        <>

          {/* Filtrelenen il sayısını göster */}
          <Text style={styles.subtitle}>
            Toplam {cities.length} il bulundu.
          </Text>

          {/* Şimdilik test amacıyla illerin isimlerini yazdır */}
          {/* Bir sonraki adımda FlatList kullanacağız */}
          <ScrollView>

            {cities.map((city) => (
              <Text key={city.id} style={styles.city}>
                {city.name}
              </Text>
            ))}

          </ScrollView>

        </>
      )}

    </View>
  );
}

// Ekranın görünümünü belirleyen stiller
const styles = StyleSheet.create({

  // Ana ekranın tasarımı
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
  },

  // Uygulamanın ana başlığı
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#193B54',
  },

  // İl sayısını gösteren yazı
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#666666',
  },

  // İl isimlerinin görünümü
  city: {
    fontSize: 18,
    paddingVertical: 10,
  },

  // Hata mesajının rengi
  error: {
    color: 'red',
    fontSize: 16,
  },

});
