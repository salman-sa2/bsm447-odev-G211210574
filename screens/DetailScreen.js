
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';


// ==========================================
// İL DETAY EKRANI
// ==========================================

// route: Bu ekrana gönderilen parametreleri içerir.

export default function DetailScreen({ route }) {

  // Liste ekranından gönderilen il bilgilerini al.
  // navigation.navigate('Detail', { city: item })
  // ile gönderdiğimiz veri burada bulunur.

  const { city } = route.params;


  return (

    <View style={styles.container}>

      {/* İl adı ve plaka numarasının bulunduğu kart */}
      <View style={styles.heroCard}>

        {/* İl plaka numarası */}
        <Text style={styles.plate}>
          {city.id.toString().padStart(2, '0')}
        </Text>

        {/* İl adı */}
        <Text style={styles.cityName}>
          {city.name}
        </Text>

        {/* Bölge adı */}
        <Text style={styles.region}>
          {city.region.tr} Bölgesi
        </Text>

      </View>


      {/* İl bilgilerinin bulunduğu kart */}
      <View style={styles.infoCard}>

        <Text style={styles.sectionTitle}>
          İl Bilgileri
        </Text>

        {/* Nüfus bilgisi */}
        <Text style={styles.label}>
          Nüfus
        </Text>

        <Text style={styles.value}>
          {city.population.toLocaleString('tr-TR')}
        </Text>

        {/* Bölge bilgisi */}
        <Text style={styles.label}>
          Bölge
        </Text>

        <Text style={styles.value}>
          {city.region.tr}
        </Text>

      </View>

      {/* Yüzölçümü, rakım, nüfus yoğunluğu
          ve ilçe bilgilerini sonraki adımlarda ekleyeceğiz. */}

    </View>

  );

}


// ==========================================
// DETAY EKRANININ TASARIMI
// ==========================================

const styles = StyleSheet.create({

  // Ana ekran
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 16,
  },

  // Üstteki büyük il kartı
  heroCard: {
    backgroundColor: '#193B54',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginBottom: 18,
  },

  // Büyük plaka numarası
  plate: {
    fontSize: 52,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  // İl adı
  cityName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },

  // Bölge adı
  region: {
    fontSize: 15,
    color: '#C7DAE8',
    marginTop: 6,
  },

  // İl bilgilerinin bulunduğu beyaz kart
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    elevation: 2,
  },

  // Bilgiler bölümünün başlığı
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#193B54',
    marginBottom: 20,
  },

  // Bilginin başlığı
  label: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 5,
  },

  // Bilginin değeri
  value: {
    fontSize: 19,
    fontWeight: '600',
    color: '#193B54',
    marginBottom: 18,
  },

});
