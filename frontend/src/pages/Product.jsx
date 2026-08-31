import ProductDescriptionMenu from "../components/ProductDescriptionMenu"

function Product() {
    return (
        <div>
        <div className="product-page">
        <div className="half-product-page">
            <h1>Product Title</h1>
            <h2>Price.99</h2>
            <p>Short Product Description</p>
            <p>Add Buy Now button</p>
        </div>
        <div className="half-product-page">
            <div className="fake-image"></div>
        </div>
        </div>
        <ProductDescriptionMenu />
        </div>
    )
}

export default Product