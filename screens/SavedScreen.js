
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// Ortak kayıt sistemine erişmek için
import { useSavedCities } from '../context/SavedContext';

import { DrawerActions } from '@react-navigation/native';


// ==========================================
// 1. KAYDEDİLEN İLLER EKRANI
// ==========================================

export default function SavedScreen({ navigation }) {

  // Context içerisindeki ortak kayıtları ve
  // kayıt işlemlerini alıyoruz.
  const {
    savedCities,
    loadingSaved,
    ready,
    saving,
    toggleCity,
  } = useSavedCities();


  // ========================================
  // 2. KAYDEDİLEN İL KARTI
  // ========================================

  // FlatList bu fonksiyonu her kayıtlı il için çalıştırır.
  const renderCity = ({ item }) => {

    return (

      <View style={styles.card}>

        {/* İl kartının tıklanabilir bölümü */}
        <TouchableOpacity

          style={styles.cityContent}

          // Kaydedilen bir ile tıklandığında
          // aynı detay ekranını aç.
          onPress={() => navigation.navigate('Detail', {
            city: item,
          })}

          activeOpacity={0.7}

        >

          {/* İl plaka numarası */}
          <View style={styles.plateBox}>

            <Text style={styles.plateText}>
              {item.id.toString().padStart(2, '0')}
            </Text>

          </View>


          {/* İl bilgileri */}
          <View style={styles.cityInfo}>

            <Text style={styles.cityName}>
              {item.name}
            </Text>

            {/* Nüfusu Türkçe sayı formatında göster */}
            <Text style={styles.cityPopulation}>
              Nüfus: {item.population.toLocaleString('tr-TR')}
            </Text>

            <Text style={styles.cityRegion}>
              Bölge: {item.region.tr}
            </Text>

          </View>

        </TouchableOpacity>


        {/* İli kaydedilenlerden çıkarma düğmesi */}
        <TouchableOpacity

          style={[
            styles.removeButton,
            saving && styles.disabledButton,
          ]}

          // İl zaten kayıtlı olduğu için toggleCity()
          // bu ili kaydedilenler dizisinden çıkarır.
          onPress={() => toggleCity(item)}

          disabled={!ready || saving}

          accessibilityLabel={
            item.name + ' kaydını sil'
          }

        >

          <Text style={styles.removeButtonText}>
            ✕
          </Text>

        </TouchableOpacity>

      </View>

    );

  };


  // ========================================
  // 3. EKRANIN GÖRÜNÜMÜ
  // ========================================

  return (

    <SafeAreaView
      style={styles.container}
      edges={['top', 'left', 'right']}
    >

      {/* Kaydedilenler ekranının üst başlığı */}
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

          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />

        </TouchableOpacity>


        {/* Başlık bilgileri */}
        <View style={styles.headerContent}>

          <Text style={styles.title}>
            Kaydedilenler
          </Text>

          <Text style={styles.subtitle}>
            Favori illerin burada yer alacak
          </Text>

        </View>

      </View>


      {/* Telefonun hafızasından kayıtlar okunurken
          yüklenme göstergesini ekrana getir. */}

      {loadingSaved ? (

        <View style={styles.emptyContainer}>

          <ActivityIndicator
            size="large"
            color="#193B54"
          />

          <Text style={styles.emptyText}>
            Kayıtlar yükleniyor...
          </Text>

        </View>

      ) : !ready ? (

        // Kayıtlar okunamadıysa hata mesajı göster.
        <View style={styles.emptyContainer}>

          <Text style={styles.emptyTitle}>
            Kayıtlar okunamadı.
          </Text>

          <Text style={styles.emptyText}>
            Uygulamayı yeniden başlatmayı deneyin.
          </Text>

        </View>

      ) : (

        <>

          {/* Kaydedilen il sayısını göster */}
          <Text style={styles.countText}>
            {savedCities.length} kayıtlı il
          </Text>


          {/* Kaydedilen illeri FlatList ile göster */}
          <FlatList

            // Context'ten gelen kayıtlı iller dizisi
            data={savedCities}

            // Her ilin kart görünümü
            renderItem={renderCity}

            // Her il için benzersiz anahtar
            keyExtractor={(item) => item.id.toString()}

            showsVerticalScrollIndicator={false}

            contentContainerStyle={
              styles.listContent
            }

            // Liste boş olduğunda gösterilecek bölüm
            ListEmptyComponent={

              <View style={styles.emptyContainer}>

                <Text style={styles.icon}>
                  ☆
                </Text>

                <Text style={styles.emptyTitle}>
                  Henüz kayıt yok
                </Text>

                <Text style={styles.emptyText}>
                  Kaydettiğin iller burada gösterilecek.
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
// 4. EKRAN TASARIMI
// ==========================================

const styles = StyleSheet.create({

  // Ana ekran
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

  // Ekran başlığı
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // Başlığın altındaki açıklama
  subtitle: {
    fontSize: 14,
    color: '#C7DAE8',
    marginTop: 5,
  },

  // Kayıt sayısı
  countText: {
    fontSize: 14,
    color: '#64748B',
    marginHorizontal: 20,
    marginVertical: 15,
  },

  // Listenin iç boşlukları
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 25,
  },

  // Kaydedilen il kartı
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,

    // Android gölgesi
    elevation: 2,

    // iOS gölgesi
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  // Kartın tıklanabilir il bilgileri bölümü
  cityContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Plaka numarası kutusu
  plateBox: {
    width: 58,
    height: 58,
    borderRadius: 10,
    backgroundColor: '#E2EDF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  // Plaka numarasının yazısı
  plateText: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#193B54',
  },

  // İl bilgileri alanı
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

  // Kayıttan çıkarma düğmesi
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  // Çıkarma düğmesinin yazısı
  removeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#B91C1C',
  },

  // İşlem sırasında düğmeyi soluk göster
  disabledButton: {
    opacity: 0.5,
  },

  // Boş liste veya yüklenme alanı
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  // Boş listenin yıldız simgesi
  icon: {
    fontSize: 80,
    color: '#94A3B8',
    marginBottom: 15,
  },

  // Boş liste başlığı
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#193B54',
  },

  // Boş liste açıklaması
  emptyText: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 10,
    textAlign: 'center',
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
