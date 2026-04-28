import type { Product, CartItem } from '@/types';
import { products } from '@/data/products';

/**
 * Sugere produtos complementares baseados no carrinho atual
 */
export function getSuggestedProducts(cartItems: CartItem[], limit: number = 3): Product[] {
  const categoryIds = cartItems.map((item) => item.product.categoryId);
  const productIdsInCart = cartItems.map((item) => item.product.id);

  // Mapeamento de categorias complementares
  const complementaryCategories: Record<string, string[]> = {
    burgers: ['bebidas', 'acompanhamentos', 'sobremesas'],
    pizzas: ['bebidas', 'sobremesas'],
    pratos: ['bebidas', 'sobremesas', 'acompanhamentos'],
    acompanhamentos: ['bebidas', 'burgers', 'pratos'],
    bebidas: ['burgers', 'pizzas', 'pratos', 'sobremesas'],
    sobremesas: ['cafes'],
    cafes: ['sobremesas'],
    combos: [],
    destaques: [],
    promocoes: [],
  };

  const suggestedCategoryIds = new Set<string>();
  categoryIds.forEach((catId) => {
    const complements = complementaryCategories[catId] || [];
    complements.forEach((c) => suggestedCategoryIds.add(c));
  });

  // Se não houver categorias complementares, sugere bebidas e sobremesas
  if (suggestedCategoryIds.size === 0) {
    suggestedCategoryIds.add('bebidas');
    suggestedCategoryIds.add('sobremesas');
  }

  // Filtra produtos das categorias complementares que não estão no carrinho
  const suggestions = products.filter(
    (product) =>
      suggestedCategoryIds.has(product.categoryId) &&
      !productIdsInCart.includes(product.id) &&
      !product.isAvailable === false
  );

  // Embaralha e retorna o limite solicitado
  return suggestions.sort(() => Math.random() - 0.5).slice(0, limit);
}

/**
 * Verifica se vale a pena transformar itens em combo
 */
export function checkComboUpgrade(cartItems: CartItem[]): { canUpgrade: boolean; savings: number } {
  const hasBurger = cartItems.some((item) => item.product.categoryId === 'burgers');
  const hasFries = cartItems.some((item) => 
    item.product.categoryId === 'acompanhamentos' && 
    item.product.name.toLowerCase().includes('frita')
  );
  const hasDrink = cartItems.some((item) => item.product.categoryId === 'bebidas');

  if (hasBurger && hasFries && hasDrink) {
    const total = cartItems.reduce((sum, item) => {
      const price = item.product.salePrice || item.product.price;
      return sum + price * item.quantity;
    }, 0);

    // Estima economia de ~15% se fosse combo
    const estimatedSavings = total * 0.15;
    return { canUpgrade: true, savings: estimatedSavings };
  }

  return { canUpgrade: false, savings: 0 };
}

/**
 * Mensagem de upsell baseada no carrinho
 */
export function getUpsellMessage(cartItems: CartItem[]): string | null {
  const { canUpgrade, savings } = checkComboUpgrade(cartItems);
  
  if (canUpgrade && savings > 0) {
    return `Transforme em combo e economize R$ ${savings.toFixed(2).replace('.', ',')}!`;
  }

  const hasMainDish = cartItems.some((item) => 
    ['burgers', 'pizzas', 'pratos', 'combos'].includes(item.product.categoryId)
  );
  const hasDrink = cartItems.some((item) => item.product.categoryId === 'bebidas');

  if (hasMainDish && !hasDrink) {
    return 'Que tal adicionar uma bebida para acompanhar?';
  }

  const hasDessert = cartItems.some((item) => item.product.categoryId === 'sobremesas');
  if (hasMainDish && !hasDessert && cartItems.length >= 2) {
    return 'Finalize sua refeição com uma sobremesa deliciosa!';
  }

  return null;
}
