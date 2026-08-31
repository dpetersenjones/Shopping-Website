import { useState } from "react"

function ProductDescriptionMenu() {
    const [desc, setDesc] = useState(true)
    const [specs, setSpecs] = useState(false)
    const [reviews, setReviews] = useState(false)
    return (
        <div className="product-description-menu">
            <div>
                <ul className="product-menu">
                    <li><div className="product-button" onClick={(e)=>{
                        setDesc(true);
                        setSpecs(false);
                        setReviews(false);
                    }} style = {{
                        textDecoration: desc ? "underline" : "none",
                    }}>Description</div></li>
                    <li><div className="product-button" onClick={(e)=>{
                        setDesc(false);
                        setSpecs(true);
                        setReviews(false);
                    }} style = {{
                        textDecoration: specs ? "underline" : "none",
                    }}>Specs</div></li>
                    <li><div className="product-button" onClick={(e)=>{
                        setDesc(false);
                        setSpecs(false);
                        setReviews(true);
                    }} style = {{
                        textDecoration: reviews ? "underline" : "none",
                    }}>Reviews</div></li>
                </ul>
            </div>
            <div className="product-description-details">
                {desc && <p>Long Product Details Here</p>}
                {specs && <p>Specs Here</p>}
                {reviews && <p>Reviews Here</p>}
            </div>
        </div>
    )
}

export default ProductDescriptionMenu