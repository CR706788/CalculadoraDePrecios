// ============================================
// MÓDULO: Núcleo de Cálculos (Lógica de Negocio)
// ============================================

const CalculatorCore = {
    calculateTotalInDollars(articlePrice, shippingCost, taxRate = 1.084) {
        if (articlePrice < 0 || shippingCost < 0) {
            throw new Error('Los valores no pueden ser negativos');
        }
        return (articlePrice * taxRate) + shippingCost;
    },
    
    convertToPesos(dollars, exchangeRate) {
        if (dollars < 0 || exchangeRate <= 0) {
            throw new Error('Valores inválidos para conversión');
        }
        return dollars * exchangeRate;
    },
    
    applyFixedCommission(amount, commission = 400) {
        if (amount < 0) {
            throw new Error('El monto no puede ser negativo');
        }
        return amount + commission;
    },
    
    applyMadiamCommission(amount, percentage = 15, fixed = 60) {
        if (amount < 0 || percentage < 0 || fixed < 0) {
            throw new Error('Valores inválidos para comisión Madiam');
        }
        return (amount * (1 + percentage / 100)) + fixed;
    },
    
    applyProfitMargin(amount, profitPercentage = 35) {
        if (amount < 0 || profitPercentage < 0) {
            throw new Error('Valores inválidos');
        }
        const multiplier = 1 + (profitPercentage / 100);
        const total = amount * multiplier;
        const profit = total - amount;
        
        return { total, profit };
    },
    
    calculateProviderTotal(totalInPesos, provider, config = {}) {
        let totalWithCommission;
        
        if (provider === 'martha') {
            const commission = config.commission || 400;
            totalWithCommission = this.applyFixedCommission(totalInPesos, commission);
        } else if (provider === 'madiam') {
            const percentage = config.percentage || 15;
            const fixed = config.fixed || 60;
            totalWithCommission = this.applyMadiamCommission(totalInPesos, percentage, fixed);
        } else {
            throw new Error('Proveedor no válido. Usa "martha" o "madiam"');
        }
        
        const { total: finalTotal, profit } = this.applyProfitMargin(totalWithCommission);
        
        return {
            totalWithCommission,
            finalTotal,
            profit
        };
    }
};

export default CalculatorCore;