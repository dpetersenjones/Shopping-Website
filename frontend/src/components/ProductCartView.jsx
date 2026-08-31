function ProductCartView(props) {
    return (
        <div className="cart-product">
            <img className="cart-image"></img>
            <div className="cart-description">
                <h1>Product Name</h1>
                <p>Product Price.99</p>
                <p>Product Description</p>
                <p>Go to Product Page</p>
            </div>
            <div className="cart-buttons">
                    <div>Quantity</div> 
                    {/* Make a Quantity Component */}
                    <div>Delete</div>
                    {/* Make a Delete Component */}
            </div>
        </div>
    )
}

export default ProductCartView