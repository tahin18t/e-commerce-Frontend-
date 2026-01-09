import React, { useState, useEffect } from 'react'
import { ProductBrandList } from "../APIRequest/APIRequest"
import { useNavigate } from 'react-router-dom';

const BrandList = () => {
    const [brands, setBrands] = useState([]);
    const navigate = useNavigate();

    const handleBrandClick = (brandID) => {
        navigate(`/products?brand=${brandID}`);
    }

    useEffect(() => {
        (async () => {
            let data = await ProductBrandList();
            console.log("Fetched brands:", data);
            if (data && Array.isArray(data)) {
                setBrands(data);
            } else if (data && data.data && Array.isArray(data.data)) {
                setBrands(data.data);
            }
        })()
    }, []);


    return (
        <div className="text-center py-8 bg-base-100 text-base-content min-h-screen">
            {!brands[0] ?
                <>
                    <div className="mb-6 flex justify-center items-center">
                        <div className="skeleton h-8 w-100"></div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 m-3">
                                <div className="skeleton h-25 w-25 shrink-0 rounded-full"></div>
                                <div className="skeleton h-4 w-20"></div>
                            </div>
                        ))}
                    </div>
                </>
                :
                <>
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold">Select Your Brand</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {brands.map((brand) => (
                            <div
                                key={brand['_id']}
                                className="flex flex-col m-3 items-center cursor-pointer hover:scale-110 transition-transform"
                                onClick={() => handleBrandClick(brand['_id'])}
                            >
                                <img src={brand.brandImg} alt={brand.brandName} className=" w-25 h-25 mb-2 rounded-full object-scale-down bg-gray-200 shadow-md" />
                                <h5 className="text-center font-medium">{brand.brandName}</h5>
                            </div>
                        ))}
                    </div>
                </>
            }
        </div>
    )
}

export default BrandList