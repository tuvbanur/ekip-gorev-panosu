import data from '../data/gorevler.json'

const DELAY_MS = 1000

// Gerçek bir API gibi davranır: yaklaşık 1 saniye bekler, sonra veriyi döner.
// Adres satırında ?hata=1 varsa veri yerine hata verir.
export async function fetchBoard() {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))

  const params = new URLSearchParams(window.location.search)
  if (params.get('hata') === '1') {
    throw new Error('Görevler yüklenemedi.')
  }

  // Kopya dönüyoruz; böylece uygulama asıl JSON verisini değiştiremez.
  return structuredClone(data)
}
