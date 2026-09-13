// Simple client-side rule until an AI endpoint exists on the backend.
export const advisorService = {
  recommend: async (mood, products) => {
    await new Promise((r) => setTimeout(r, 300))
    const byMood = {
      quiet: (p) => p.category === 'Lighting' || p.category === 'Storage',
      social: (p) => p.category === 'Seating' || p.category === 'Tables',
      grounded: () => true
    }
    return products.filter(byMood[mood] || byMood.grounded).slice(0, 3)
  }
}
