function ProductCard(props) {
  console.log(props.image)
  return (
    <div class="card-container">
      <div class="photo" style={{backgroundImage: `url({props.image})`}}></div>
      <div class="product-name">{props.product}</div>
      <div class="product-desc">
        {props.description}
      </div>
      <div class="product-cost">${props.price}</div>
      <button class="add-to-cart">Add To Cart</button>
    </div>
  );
}

export default ProductCard;
