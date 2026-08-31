import ProductCartView from "../components/ProductCartView"

function Cart() {
    const items = [1, 2, 3, 4]
    return (
        <div className="cart-container">
            <h1 className="cart-title">Current Cart</h1>
            <div className="cart-item-container">
                {items.length == 0 ? <h2 className="no-items">No Items in cart</h2> : items.map((e) => {return <ProductCartView /> })}
            </div>
        </div>
    )
}

export default Cart