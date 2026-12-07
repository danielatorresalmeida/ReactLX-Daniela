import ShoppingItem from './ShoppingItem';
import { SHOPPING_LIST } from '../../data/shoppingData';

export default function ShoppingList() {
  return (
    <div>
      {SHOPPING_LIST.map((product) => (
        <ShoppingItem
          key={product.id}
          item={product.item}
          quantidade={product.quantidade}
        />
      ))}
    </div>
  );
}
