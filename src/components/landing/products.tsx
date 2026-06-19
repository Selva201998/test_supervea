import type React from "react";

export interface Product {
    component: () => React.JSX.Element;
    name: string;
    size: string;
}

const ProductsList = ({ products, className }: { products: Product[]; className?: string }) => (
    <div className={className}>
        {products.map((product) => (
            <div className={`m-auto ${product.size}`} key={product.name}>
                {product.component()}
            </div>
        ))}
    </div>
);

export default ProductsList;
