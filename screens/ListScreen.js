
import { useState, useEffect } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TextInput,        
  TouchableOpacity,
} from 'react-native';

// Telefonun güvenli ekran alanını kullanmak için
import { SafeAreaView } from 'react-native-safe-area-context';

// Drawer menüsünü açmak ve kapatmak için
import { DrawerActions } from '@react-navigation/native';

// Türkiye'deki illerin bilgilerini alacağımız API adresi
const API_URL = 'https://api.turkiyeapi.dev/v1/provinces';

// navigation parametresi ekranlar arasında
// geçiş yapmamızı sağlar.
export default function ListScreen({ navigation }) {

  // İç Anadolu illerini tutan state
  const [cities, setCities] = useState([]);

  // Verilerin yüklenme durumunu tutan state
  const [loading, setLoading] = useState(true);

  // Hata mesajını tutan state
  const [error, setError] = useState(null);

  // Kullanıcının arama kutusuna yazdığı metni tutar.
  const [search, setSearch] = useState('');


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
  // ARAMA METNİNE GÖRE İLLERİ FİLTRELEME
  // ==========================================

  // Kullanıcının yazdığı metne göre yeni bir dizi oluşturuyoruz.
  // Orijinal cities dizisini değiştirmiyoruz.

  const searchedCities = cities.filter((city) => { 

    // İl adını Türkçe kurallarına göre küçük harfe dönüştür.
    const cityName = city.name.toLocaleLowerCase('tr-TR');

    // Arama metninin başındaki ve sonundaki boşlukları sil.
    // Daha sonra Türkçe kurallarına göre küçük harfe dönüştür.
    const searchText = search.trim().toLocaleLowerCase('tr-TR');

    // İl adı, arama metnini içeriyorsa true döndür.
    // true olan iller yeni dizimize eklenir.
    return cityName.includes(searchText);

  });

  // ==========================================
  // 2. İL KARTININ OLUŞTURULMASI 
  // ==========================================

  // FlatList bu fonksiyonu her il için çalıştırır.
  // item: API'den gelen tek bir ilin bilgileridir.
  // ==========================================
// İL KARTININ OLUŞTURULMASI
// ==========================================

// FlatList bu fonksiyonu her il için çalıştırır.
// item: API'den gelen tek bir ilin bilgileridir.

const renderCity = ({ item }) => {

  return (

    // TouchableOpacity sayesinde kart tıklanabilir olur.
    <TouchableOpacity

      style={styles.card}

      // Dokunulduğunda kartın saydamlığını değiştirir.
      activeOpacity={0.7}

      // Kullanıcı karta bastığında Detail ekranını aç.
      // Seçilen ilin bütün bilgilerini parametre olarak gönder.
      onPress={() => navigation.navigate('Detail', {
        city: item
      })}

    >

      {/* İl plaka numarası */}
      <View style={styles.plateBox}>

        <Text style={styles.plateText}>
          {item.id.toString().padStart(2, '0')}
        </Text>

      </View>

      {/* İl bilgileri */}
      <View style={styles.cityInfo}>

        {/* İl adı */}
        <Text style={styles.cityName}>
          {item.name}
        </Text>

        {/* Nüfusu Türkçe sayı formatında göster */}
        <Text style={styles.cityPopulation}>
          Nüfus: {item.population.toLocaleString('tr-TR')}
        </Text>

        {/* İlin bulunduğu bölge */}
        <Text style={styles.cityRegion}>
          Bölge: {item.region.tr}
        </Text>

      </View>

      {/* Kartın tıklanabilir olduğunu gösteren ok */}
      <Text style={styles.arrow}>
        ›
      </Text>

    </TouchableOpacity>

  );

};


  // ==========================================
  // 3. ANA EKRAN
  // ==========================================

  return (

    <SafeAreaView
        style={styles.container}
        edges={['top', 'left', 'right']}
    >

      {/* Uygulamanın üst başlık bölümü */}
      <View style={styles.header}>

        {/* Hamburger menü düğmesi */}
        <TouchableOpacity

          style={styles.menuButton}

          // Drawer menüsünü aç.
          onPress={() =>
            navigation.dispatch(DrawerActions.openDrawer())
          }

          activeOpacity={0.7}

          accessibilityLabel="Menüyü aç"

          >

          {/* Üç yatay çizgiden oluşan hamburger simgesi */}
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />

        </TouchableOpacity>


        {/* Uygulama adı ve açıklaması */}
        <View style={styles.headerContent}>

          <Text style={styles.title}>
            İç Anadolu Rehberi
          </Text>

          <Text style={styles.headerSubtitle}>
            Türkiye'nin merkezini keşfet
          </Text>

        </View>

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
          
          {/* ====================================== */}
          {/* ARAMA KUTUSU                          */}
          {/* ====================================== */}

          <View style={styles.searchContainer}>

            {/* Kullanıcıdan il adı almak için TextInput */}
            <TextInput

              // Arama kutusunun tasarımı
              style={styles.searchInput}

              // Arama kutusu boşken gösterilecek açıklama
              placeholder="İl adı ara..."

              // Açıklama yazısının rengi
              placeholderTextColor="#94A3B8"

              // Arama kutusunun mevcut değeri
              value={search}

              // Kullanıcı her harf yazdığında search state'ini güncelle.
              onChangeText={(text) => setSearch(text)}

              // Klavyenin otomatik düzeltme özelliğini kapat.
              autoCorrect={false}

              // Klavyenin otomatik büyük harf özelliğini kapat.
              autoCapitalize="none"

            />

            {/* Arama kutusu boş değilse temizleme düğmesini göster. */}
            {search.length > 0 && (

              <TouchableOpacity

                style={styles.clearButton}

                // Düğmeye basıldığında arama metnini temizle.
                onPress={() => setSearch('')}

              >

                <Text style={styles.clearButtonText}>
                  ✕
                </Text>

              </TouchableOpacity>

            )}

          </View>

          {/* Toplam il sayısı */}
          {/* Arama sonucundaki güncel il sayısını göster. */}
          <Text style={styles.subtitle}>
            Toplam {searchedCities.length} il bulundu.
          </Text>

          {/* FlatList ile illeri listeliyoruz */}
          <FlatList

            // Listelenecek il dizisi
            data={searchedCities}

            // Her ilin görünümünü oluşturan fonksiyon
            renderItem={renderCity}

            // Her il için benzersiz anahtar
            keyExtractor={(item) => item.id.toString()}

            // Listenin iç boşlukları
            contentContainerStyle={styles.listContent}

            // Sağdaki kaydırma çubuğunu goster
            showsVerticalScrollIndicator={true}

            // Arama sonucunda hiç il bulunamazsa
            // kullanıcıya bilgilendirme mesajı göster.
            ListEmptyComponent={

              <View style={styles.emptyContainer}>

                <Text style={styles.emptyTitle}>
                  Sonuç bulunamadı.
                </Text>

                <Text style={styles.emptyText}>
                  Farklı bir il adı ile tekrar arayın.
                </Text>

              </View>

            }

          />

        </>

      )}

    </SafeAreaView>

  );

}


// ==========================================
// 4. TASARIM VE STİLLER
// ==========================================

const styles = StyleSheet.create({

  // Ana ekranın tasarımı
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  // Üst başlık ve hamburger menü alanı
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#193B54',
    paddingHorizontal: 16,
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

  // ==========================================
  // ARAMA KUTUSU TASARIMI
  // ==========================================

  // Arama kutusu ve temizleme düğmesinin ana alanı
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 15,
  },

  // Kullanıcının metin yazdığı alan
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#193B54',
  },

  // Aramayı temizleyen X düğmesi
  clearButton: {
    padding: 10,
  },

  // X düğmesinin yazı görünümü
  clearButtonText: {
    fontSize: 18,
    color: '#64748B',
    fontWeight: 'bold',
  },


  // ==========================================
  // BOŞ LİSTE TASARIMI
  // ==========================================

  // Arama sonucu bulunamadığında gösterilen alan
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 15,
  },

  // Sonuç bulunamadı başlığı
  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#193B54',
    marginBottom: 8,
  },

  // Kullanıcıya gösterilen açıklama
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },

  // Detay ekranına geçişi gösteren ok işareti
  arrow: {
    fontSize: 30,
    color: '#94A3B8',
    marginLeft: 10,
  },

  // Hamburger menü düğmesi
  menuButton: {
    width: 40,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  // Hamburger simgesinin her bir yatay çizgisi
  menuLine: {
    width: 24,
    height: 3,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
    marginVertical: 2,
  },

  // Başlık ve açıklamanın bulunduğu alan
  headerContent: {
    flex: 1,
  },

});
