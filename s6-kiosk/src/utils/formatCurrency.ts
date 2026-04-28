export function formatCurrency(value: number, locale: string = 'pt-BR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function calculateProductTotal(
  basePrice: number,
  selectedModifiers: Record<string, any[]>
): number {
  let total = basePrice;
  
  Object.values(selectedModifiers).flat().forEach(mod => {
    if (!mod.included) {
      total += mod.price;
    }
  });
  
  return total;
}
