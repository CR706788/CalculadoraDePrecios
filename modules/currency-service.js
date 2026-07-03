// ============================================
// MÓDULO: Servicio de Tipo de Cambio
// ============================================

const CurrencyService = {
    API_URL: 'https://api.exchangerate-api.com/v4/latest/USD',
    CACHE_DURATION: 5 * 60 * 1000,
    cache: null,
    lastFetch: null,
    
    async getExchangeRate() {
        if (this._isCacheValid()) {
            console.log('📦 Usando caché del tipo de cambio');
            return this.cache;
        }
        
        try {
            console.log('🌐 Obteniendo tipo de cambio de la API...');
            const response = await fetch(this.API_URL);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (!data.rates || !data.rates.MXN) {
                throw new Error('Respuesta de API inválida');
            }
            
            this.cache = data.rates.MXN;
            this.lastFetch = Date.now();
            
            return this.cache;
            
        } catch (error) {
            console.error('❌ Error en CurrencyService:', error.message);
            throw new Error(`No se pudo obtener el tipo de cambio: ${error.message}`);
        }
    },
    
    _isCacheValid() {
        if (!this.cache || !this.lastFetch) return false;
        const now = Date.now();
        return (now - this.lastFetch) < this.CACHE_DURATION;
    },
    
    clearCache() {
        this.cache = null;
        this.lastFetch = null;
        console.log('🧹 Caché limpiado');
    }
};

export default CurrencyService;