// ============================================
// ARCHIVO PRINCIPAL: Orquestador
// ============================================

import ThemeManager from './modules/theme-manager.js';
import CalculatorCore from './modules/calculator-core.js';
import CurrencyService from './modules/currency-service.js';
import UIController from './modules/ui-controller.js';

class App {
    constructor() {
        this.isProcessing = false;
        this._initModules();
        this._setupEventHandlers();
    }
    
    _initModules() {
        UIController.init({
            form: '#priceCalculator',
            loader: '.loader',
            resultContainer: '#resultContainer',
            exchangeRate: '#exchangeRate',
            precioInPesos: '#precioInPesos',
            
            // MARTHA
            precioMartha: '#precioMartha',
            precioFinalMartha: '#precioFinalMartha',
            gananciaMartha: '#gananciaMartha',
            
            // MADIAM
            precioMadiam: '#precioMadiam',
            precioFinalMadiam: '#precioFinalMadiam',
            gananciaMadiam: '#gananciaMadiam',
            
            // COMPARACIÓN
            mejorOpcion: '#mejorOpcion',
            diferencia: '#diferencia',
            ahorro: '#ahorro',
            
            articlePrice: '#articlePrice',
            shippingCost: '#shippingCost'
        });
        
        ThemeManager.init({
            toggleSwitch: document.querySelector('#checkbox'),
            themeText: document.querySelector('.theme-text')
        });
        
        console.log('✅ Todos los módulos inicializados');
    }
    
    _setupEventHandlers() {
        UIController.onFormSubmit((values) => {
            this._handleCalculation(values);
        });
    }
    
    async _handleCalculation(values) {
        if (this.isProcessing) {
            console.log('⏳ Procesando... espera');
            return;
        }
        
        if (!UIController.validateInputs()) {
            return;
        }
        
        this.isProcessing = true;
        UIController.setLoading(true);
        UIController.clearResults();
        
        try {
            // 1. Obtener tipo de cambio
            const exchangeRate = await CurrencyService.getExchangeRate();
            console.log(`💰 Tipo de cambio: ${exchangeRate.toFixed(2)}`);
            
            // 2. Calcular total en dólares
            const totalInDollars = CalculatorCore.calculateTotalInDollars(
                values.articlePrice,
                values.shippingCost,
                1.084
            );
            console.log(`💵 Total en USD: ${totalInDollars.toFixed(2)}`);
            
            // 3. Convertir a pesos
            const totalInPesos = CalculatorCore.convertToPesos(
                totalInDollars,
                exchangeRate
            );
            console.log(`🇲🇽 Total en MXN: ${totalInPesos.toFixed(2)}`);
            
            // 4. Calcular MARTHA
            const marthaResult = CalculatorCore.calculateProviderTotal(
                totalInPesos,
                'martha',
                { commission: 400 }
            );
            console.log(`👩 Martha:`);
            console.log(`   Comisión: $${marthaResult.totalWithCommission.toFixed(2)}`);
            console.log(`   Precio final: $${marthaResult.finalTotal.toFixed(2)}`);
            console.log(`   Ganancia: $${marthaResult.profit.toFixed(2)}`);
            
            // 5. Calcular MADIAM
            const madiamResult = CalculatorCore.calculateProviderTotal(
                totalInPesos,
                'madiam',
                { percentage: 15, fixed: 60 }
            );
            console.log(`👩 Madiam:`);
            console.log(`   Comisión: $${madiamResult.totalWithCommission.toFixed(2)}`);
            console.log(`   Precio final: $${madiamResult.finalTotal.toFixed(2)}`);
            console.log(`   Ganancia: $${madiamResult.profit.toFixed(2)}`);
            
            // 6. Comparación
            const mejor = marthaResult.finalTotal < madiamResult.finalTotal ? 'Martha' : 'Madiam';
            const ahorro = Math.abs(marthaResult.finalTotal - madiamResult.finalTotal);
            console.log(`🏆 Mejor opción: ${mejor} (ahorro de $${ahorro.toFixed(2)})`);
            
            // 7. Mostrar resultados
            UIController.showResults({
                exchangeRate,
                totalInPesos,
                martha: marthaResult,
                madiam: madiamResult
            });
            
        } catch (error) {
            console.error('❌ Error en el cálculo:', error);
            UIController.showError(error.message || 'Error al calcular');
        } finally {
            this.isProcessing = false;
            UIController.setLoading(false);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    console.log('🚀 Aplicación iniciada correctamente');
});

window.__app = App;