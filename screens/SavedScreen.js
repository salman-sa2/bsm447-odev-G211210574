
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';


// ==========================================
// KAYDEDİLEN İLLER EKRANI
// ==========================================

export default function SavedScreen() {

  return (

    <SafeAreaView
      style={styles.container}
      edges={['top', 'left', 'right']}
    >

      {/* Ekranın üst başlığı */}
      <View style={styles.header}>

        <Text style={styles.title}>
          Kaydedilenler
        </Text>

        <Text style={styles.subtitle}>
          Favori illerin burada yer alacak
        </Text>

      </View>


      {/* Henüz kayıt olmadığında gösterilecek alan */}
      <View style={styles.emptyContainer}>

        {/* Favori simgesi */}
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

    </SafeAreaView>

  );

}


// ==========================================
// EKRAN TASARIMI
// ==========================================

const styles = StyleSheet.create({

  // Ana ekran
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  // Üst başlık alanı
  header: {
    backgroundColor: '#193B54',
    paddingHorizontal: 20,
    paddingVertical: 22,
  },

  // Ana başlık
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

  // Boş ekran mesajını ortala
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  // Favori simgesi
  icon: {
    fontSize: 80,
    color: '#94A3B8',
    marginBottom: 15,
  },

  // Boş ekran başlığı
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#193B54',
  },

  // Açıklama yazısı
  emptyText: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 10,
    textAlign: 'center',
  },

});
