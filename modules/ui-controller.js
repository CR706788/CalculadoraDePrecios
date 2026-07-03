// ============================================
// MÓDULO: Controlador de UI
// ============================================

const UIController = {
    elements: {},
    
    init(selectors) {
        this.elements = {
            form: document.querySelector(selectors.form || '#priceCalculator'),
            loader: document.querySelector(selectors.loader || '.loader'),
            resultContainer: document.querySelector(selectors.resultContainer || '#resultContainer'),
            exchangeRate: document.querySelector(selectors.exchangeRate || '#exchangeRate'),
            precioInPesos: document.querySelector(selectors.precioInPesos || '#precioInPesos'),
            
            // MARTHA
            precioMartha: document.querySelector(selectors.precioMartha || '#precioMartha'),
            precioFinalMartha: document.querySelector(selectors.precioFinalMartha || '#precioFinalMartha'),
            gananciaMartha: document.querySelector(selectors.gananciaMartha || '#gananciaMartha'),
            
            // MADIAM
            precioMadiam: document.querySelector(selectors.precioMadiam || '#precioMadiam'),
            precioFinalMadiam: document.querySelector(selectors.precioFinalMadiam || '#precioFinalMadiam'),
            gananciaMadiam: document.querySelector(selectors.gananciaMadiam || '#gananciaMadiam'),
            
            // COMPARACIÓN
            mejorOpcion: document.querySelector(selectors.mejorOpcion || '#mejorOpcion'),
            diferencia: document.querySelector(selectors.diferencia || '#diferencia'),
            ahorro: document.querySelector(selectors.ahorro || '#ahorro'),
            
            articlePrice: document.querySelector(selectors.articlePrice || '#articlePrice'),
            shippingCost: document.querySelector(selectors.shippingCost || '#