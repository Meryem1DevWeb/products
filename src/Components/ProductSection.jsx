import Products from '../data/Products'
import Productcard from './Productcard'
 const ProductSection = () => {
  return (

  <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {Products.map((product) => (
        <Productcard
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
          inStock={product.inStock}
          onSale={product.onSale}
        />
      ))}
    </div>

  )
}


export default ProductSection