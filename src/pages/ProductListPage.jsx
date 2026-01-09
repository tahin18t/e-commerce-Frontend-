import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductListByCategory, ProductListByBrand, ProductSearch } from '../APIRequest/APIRequest'
import ProductList from '../components/ProductList'
import Layout from '../layout/Layout'

const ProductsPage = () => {
    const [searchParams] = useSearchParams();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const categoryID = searchParams.get('category');
        const brandID = searchParams.get('brand');
        const search = searchParams.get('search');

        (async () => {
            let data = null;
            if (categoryID) {
                data = await ProductListByCategory(categoryID);
            } else if (brandID) {
                data = await ProductListByBrand(brandID);
            } else if (search) {
                data = await ProductSearch(search);
            }

            if (data && Array.isArray(data)) {
                setProducts(data);
            } else if (data && data.data && Array.isArray(data.data)) {
                setProducts(data.data);
            } else {
                setProducts([]);
            }
        })();
    }, [searchParams]);

    return (
        <Layout>
            <ProductList products={products} />
        </Layout>
    )
}

export default ProductsPage