import type React from "react";

export type Product = {
    name: string;
    component: () => React.JSX.Element;
    size: string;
};

const ProductsList = ({ products, className }: { products: Product[]; className?: string }) => {
    return (
        <div className={className}>
            {products.map((product) => (
                <div className={`m-auto ${product.size}`} key={product.name}>
                    {product.component()}
                </div>
            ))}
        </div>
    );
};

export default ProductsList;
