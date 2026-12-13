
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from 'react';

import { Alert } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';


// ==========================================
// 1. CONTEXT OLUŞTURMA
// ==========================================

// Ekranlar arasında ortak veri paylaşmak için
// yeni bir Context oluşturuyoruz.
const SavedContext = createContext(null);

// AsyncStorage içerisinde kayıtlarımızı
// saklayacağımız benzersiz anahtar.
const STORAGE_KEY = '@saved_cities';


// ==========================================
// 2. CONTEXT PROVIDER
// ==========================================

// children: Bu bileşenin içerisinde bulunan
// diğer bileşenleri ve ekranları temsil eder.

export function SavedProvider({ children }) {

  // Kaydedilen illerin tutulduğu ortak state.
  const [savedCities, setSavedCities] = useState([]);

  // Telefonun hafızasından kayıtların okunma durumu.
  const [loadingSaved, setLoadingSaved] = useState(true);

  // Kayıtların başarıyla okunup okunmadığını tutar.
  const [ready, setReady] = useState(false);

  // Kaydetme veya silme işleminin devam etme durumu.
  const [saving, setSaving] = useState(false);

  // Aynı anda birden fazla kayıt işlemi yapılmasını önler.
  const savingRef = useRef(false);


  // ========================================
  // 3. TELEFONDAN KAYITLARI OKUMA
  // ========================================

  const loadSavedCities = async () => {

    try {

      // AsyncStorage içerisindeki kayıtları oku.
      const storedData = await AsyncStorage.getItem(
        STORAGE_KEY
      );

      // Daha önce kayıt yapılmışsa JSON verisini
      // tekrar JavaScript dizisine dönüştür.
      if (storedData !== null) {

        const parsedData = JSON.parse(storedData);

        // Okunan verinin geçerli bir dizi olduğunu kontrol et.
        if (!Array.isArray(parsedData)) {
          throw new Error('Kayıt formatı geçersiz.');
        }

        // Okunan kayıtları ortak state'e aktar.
        setSavedCities(parsedData);

      }

      // Kayıt sistemi kullanıma hazır.
      setReady(true);

    } catch (error) {

      // Okuma başarısızsa eski kayıtların üzerine
      // yanlışlıkla boş veri yazılmasını önle.
      setReady(false);

      console.log('Kayıt okuma hatası:', error);

      Alert.alert(
        'Hata',
        'Kaydedilen iller okunamadı.'
      );

    } finally {

      // Kayıt okuma işlemi tamamlandı.
      setLoadingSaved(false);

    }

  };


  // Uygulama ilk açıldığında önceki kayıtları yükle.
  // Boş [] dizisi sayesinde her render işleminde çalışmaz.
  useEffect(() => {
    loadSavedCities();
  }, []);


  // ========================================
  // 4. İLİN KAYITLI OLUP OLMADIĞINI KONTROL ET
  // ========================================

  const isSaved = (cityId) => {

    // some() dizide şartı sağlayan en az bir
    // eleman varsa true döndürür.
    return savedCities.some(
      (city) => city.id === cityId
    );

  };


  // ========================================
  // 5. İL KAYDETME VE KAYITTAN ÇIKARMA
  // ========================================

  const toggleCity = async (city) => {

    // Kayıtlar henüz okunmadıysa veya başka bir
    // işlem devam ediyorsa yeni işlem başlatma.
    if (!ready || savingRef.current) {
      return;
    }

    savingRef.current = true;
    setSaving(true);

    try {

      // İlin daha önce kaydedilip kaydedilmediğini kontrol et.
      const alreadySaved = isSaved(city.id);

      // Yeni kayıt dizisini oluşturmak için değişken.
      let updatedCities;


      if (alreadySaved) {

        // İl zaten kayıtlıysa filter() ile onu diziden çıkar.
        // Diğer kayıtlar korunur.
        updatedCities = savedCities.filter(
          (item) => item.id !== city.id
        );

      } else {

        // İl kayıtlı değilse mevcut dizinin kopyasını
        // oluştur ve yeni ili dizinin sonuna ekle.
        updatedCities = [...savedCities, city];

      }


      // AsyncStorage dizileri doğrudan saklayamaz.
      // JSON.stringify() ile diziyi metne dönüştür.
      const jsonData = JSON.stringify(updatedCities);


      // Yeni kayıt dizisini telefonun hafızasına yaz.
      await AsyncStorage.setItem(
        STORAGE_KEY,
        jsonData
      );


      // Kalıcı kayıt başarılı olduktan sonra
      // ortak state'i güncelle.
      // Böylece bütün ilgili ekranlar güncellenir.
      setSavedCities(updatedCities);


      // Kontrol amacıyla terminale kayıt sayısını yaz.
      console.log(
        'Kaydedilen il sayısı:',
        updatedCities.length
      );

    } catch (error) {

      // Kaydetme veya silme işlemi başarısız olursa
      // kullanıcıya hata mesajı göster.
      console.log('Kayıt işlemi hatası:', error);

      Alert.alert(
        'Hata',
        'Kayıt işlemi gerçekleştirilemedi.'
      );

    } finally {

      // Yeni kayıt işlemlerine tekrar izin ver.
      savingRef.current = false;
      setSaving(false);

    }

  };


  // ========================================
  // 6. ORTAK VERİLERİ EKRANLARA GÖNDER
  // ========================================

  return (

    <SavedContext.Provider

      // Context kullanan ekranlara gönderilecek değerler.
      value={{
        savedCities,
        loadingSaved,
        ready,
        saving,
        isSaved,
        toggleCity,
      }}

    >

      {/* Uygulamanın diğer bileşenleri ve ekranları */}
      {children}

    </SavedContext.Provider>

  );

}


// ==========================================
// 7. CONTEXT'E ERİŞİM İÇİN CUSTOM HOOK
// ==========================================

// Diğer ekranlarda useSavedCities() kullanarak
// ortak verilere ve fonksiyonlara ulaşacağız.

export function useSavedCities() {

  return useContext(SavedContext);

}
