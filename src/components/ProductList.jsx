import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { ProductCategoryList, ProductBrandList } from '../APIRequest/APIRequest';

const ProductList = ({ products }) => {
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedBrand, setSelectedBrand] = useState('');
    const [selectedRemark, setSelectedRemark] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    useEffect(() => {
        (async () => {
            let catData = await ProductCategoryList();
            if (catData && Array.isArray(catData)) {
                setCategories(catData);
            } else if (catData && catData.data) {
                setCategories(catData.data);
            }

            let brandData = await ProductBrandList();
            if (brandData && Array.isArray(brandData)) {
                setBrands(brandData);
            } else if (brandData && brandData.data) {
                setBrands(brandData.data);
            }
        })();
    }, []);

    const filteredProducts = products.filter(product => {
        const matchesCategory = !selectedCategory || product.category?.categoryName === selectedCategory;
        const matchesBrand = !selectedBrand || product.brand?.brandName === selectedBrand;
        const matchesRemark = !selectedRemark || product.remark === selectedRemark;
        const matchesMinPrice = !minPrice || parseFloat(product.price) >= parseFloat(minPrice);
        const matchesMaxPrice = !maxPrice || parseFloat(product.price) <= parseFloat(maxPrice);
        return matchesCategory && matchesBrand && matchesRemark && matchesMinPrice && matchesMaxPrice;
    });

    return (
        <div className="container mx-auto px-4 bg-base-100 text-base-content min-h-screen">
            <div className="flex flex-wrap gap-4 mb-6 justify-center">
                <select onChange={(e) => setSelectedCategory(e.target.value)} value={selectedCategory} className="px-3 py-2 border rounded bg-base-100 text-base-content">
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                        <option key={cat['_id']} value={cat.categoryName}>{cat.categoryName}</option>
                    ))}
                </select>
                <select onChange={(e) => setSelectedBrand(e.target.value)} value={selectedBrand} className="px-3 py-2 border rounded bg-base-100 text-base-content">
                    <option value="">All Brands</option>
                    {brands.map((brand) => (
                        <option key={brand['_id']} value={brand.brandName}>{brand.brandName}</option>
                    ))}
                </select>
                <select onChange={(e) => setSelectedRemark(e.target.value)} value={selectedRemark} className="px-3 py-2 border rounded bg-base-100 text-base-content">
                    <option value="">All Remarks</option>
                    <option value="new">New</option>
                    <option value="old">Old</option>
                </select>
                <input type="number" placeholder="Min Price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="px-3 py-2 border rounded bg-base-100 text-base-content" />
                <input type="number" placeholder="Max Price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="px-3 py-2 border rounded bg-base-100 text-base-content" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <Link key={product['_id']} to={'/product/' + product['_id']} className="block">
                            <div className="bg-base-100 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                                <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
                                <div className="p-4">
                                    <p className="text-base-content line-through">${product.price}</p>
                                    <h3 className="text-lg font-semibold text-success">${product.discountPrice}</h3>
                                    <h4 className="text-md font-medium text-base-content">{product.title}</h4>
                                    <p className="text-base-content text-sm">{product.shortDes}</p>
                                    <button className="mt-2 bg-primary hover:bg-primary text-primary-content py-1 px-3 rounded">Add to Cart</button>
                                </div>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="col-span-full text-center">
                        <h1 className="text-2xl">There are no products matching the filters</h1>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProductList