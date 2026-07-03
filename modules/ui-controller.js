// ============================================
// UI CONTROLLER - VERSIÓN SIMPLIFICADA
// ============================================

const UIController = {
    elements: {},
    
    init: function(selectors) {
        console.log('Inicializando UIController...');
        
        this.elements = {
            form: document.querySelector('#priceCalculator'),
            loader: document.querySelector('.loader'),
            resultContainer: document.querySelector('#resultContainer'),
            exchangeRate: document.querySelector('#exchangeRate'),
            precioInPesos: document.querySelector('#precioInPesos'),
            precioMartha: document.querySelector('#precioMartha'),
            precioFinalMartha: document.querySelector('#precioFinalMartha'),
            gananciaMartha: document.querySelector('#gananciaMartha'),
            precioMadiam: document.querySelector('#precioMadiam'),
            precioFinalMadiam: document.querySelector('#precioFinalMadiam'),
            gananciaMadiam: document.querySelector('#gananciaMadiam'),
            mejorOpcion: document.querySelector('#mejorOpcion'),
            diferencia: document.querySelector('#diferencia'),
            ahorro: document.querySelector('#ahorro'),
            articlePrice: document.querySelector('#articlePrice'),
            shippingCost: document.querySelector('#shippingCost')
        };
        
        console.log('UIController inicializado correctamente');
    },
    
    getFormValues: function() {
        return {
            articlePrice: parseFloat(this.elements.articlePrice.value) || 0,
            shippingCost: parseFloat(this.elements.shippingCost.value) || 0
        };
    },
    
    setLoading: function(loading) {
        if (loading) {
            this.elements.loader.style.display = 'block';
            this.elements.resultContainer.classList.remove('show');
        } else {
            this.elements.loader.style.display = 'none';
        }
    },
    
    showResults: function(results) {
        console.log('Mostrando resultados...');
        
        var exchangeRate = results.exchangeRate;
        var totalInPesos = results.totalInPesos;
        var martha = results.martha;
        var madiam = results.madiam;
        
        // Datos generales
        this.elements.exchangeRate.textContent = '1 USD = ' + exchangeRate.toFixed(2) + ' MXN';
        this.elements.precioInPesos.textContent = '$' + totalInPesos.toFixed(2) + ' MXN';
        
        // Martha
        this.elements.precioMartha.textContent = '$' + martha.totalWithCommission.toFixed(2) + ' MXN';
        this.elements.precioFinalMartha.textContent = '$' + martha.finalTotal.toFixed(2) + ' MXN';
        this.elements.gananciaMartha.textContent = '$' + martha.profit.toFixed(2) + ' MXN';
        
        // Madiam
        this.elements.precioMadiam.textContent = '$' + madiam.totalWithCommission.toFixed(2) + ' MXN';
        this.elements.precioFinalMadiam.textContent = '$' + madiam.finalTotal.toFixed(2) + ' MXN';
        this.elements.gananciaMadiam.textContent = '$' + madiam.profit.toFixed(2) + ' MXN';
        
        // Comparación
        var mejor = martha.finalTotal < madiam.finalTotal ? 'Martha' : 'Madiam';
        var diferenciaValor = Math.abs(martha.finalTotal - madiam.finalTotal);
        
        this.elements.mejorOpcion.textContent = 'Mejor: ' + mejor + ' ($' + Math.min(martha.finalTotal, madiam.finalTotal).toFixed(2) + ')';
        this.elements.diferencia.textContent = '$' + diferenciaValor.toFixed(2) + ' MXN';
        
        var porcentajeAhorro = (diferenciaValor / Math.max(martha.finalTotal, madiam.finalTotal)) * 100;
        this.elements.ahorro.textContent = porcentajeAhorro.toFixed(1) + '% mas barato';
        
        // Colores
        if (martha.finalTotal < madiam.finalTotal) {
            this.elements.mejorOpcion.style.color = '#27ae60';
            this.elements.precioFinalMartha.style.color = '#27ae60';
            this.elements.precioFinalMadiam.style.color = '#e74c3c';
        } else {
            this.elements.mejorOpcion.style.color = '#9b59b6';
            this.elements.precioFinalMadiam.style.color = '#9b59b6';
            this.elements.precioFinalMartha.style.color = '#e74c3c';
        }
        
        var self = this;
        setTimeout(function() {
            self.elements.resultContainer.classList.add('show');
        }, 300);
    },
    
    showError: function(message) {
        this.elements.exchangeRate.textContent = 'Error';
        this.elements.mejorOpcion.textContent = 'Error: ' + message;
        this.elements.resultContainer.classList.add('show');
    },
    
    clearResults: function() {
        this.elements.exchangeRate.textContent = 'Esperando calculo...';
        this.elements.precioInPesos.textContent = '-';
        this.elements.precioMartha.textContent = '-';
        this.elements.precioFinalMartha.textContent = '-';
        this.elements.gananciaMartha.textContent = '-';
        this.elements.precioMadiam.textContent = '-';
        this.elements.precioFinalMadiam.textContent = '-';
        this.elements.gananciaMadiam.textContent = '-';
        this.elements.mejorOpcion.textContent = 'Calculando...';
        this.elements.diferencia.textContent = '-';
        this.elements.ahorro.textContent = '-';
        this.elements.resultContainer.classList.remove('show');
    },
    
    onFormSubmit: function(callback) {
        var self = this;
        this.elements.form.addEventListener('submit', function(event) {
            event.preventDefault();
            callback(self.getFormValues());
        });
    },
    
    validateInputs: function() {
        var articlePrice = parseFloat(this.elements.articlePrice.value) || 0;
        var shippingCost = parseFloat(this.elements.shippingCost.value) || 0;
        
        if (articlePrice <= 0) {
            alert('El precio del articulo debe ser mayor a 0');
            this.elements.articlePrice.focus();
            return false;
        }
        
        if (shippingCost < 0) {
            alert('El costo de envio no puede ser negativo');
            this.elements.shippingCost.focus();
            return false;
        }
        
        return true;
    }
};

export default UIController;