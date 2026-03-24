import { useLazyFetchAllVariationQuery } from "../redux/services/variationApi";
import { useLazyFetchAllColorQuery } from "../redux/services/colorApi";
import { useLazyFetchAllCategoryQuery } from "../redux/services/categoryApi";
import { useLazyFetchAllProductQuery, useLazyFetchProductByCategoryQuery } from "../redux/services/productApi";

export const adminCustomHook = () =>{
    const [fetchAllVariation] = useLazyFetchAllVariationQuery();
    const [fetchAllColor] = useLazyFetchAllColorQuery();
    const [fetchAllCategory] = useLazyFetchAllCategoryQuery();
    const [fetchAllProduct] = useLazyFetchAllProductQuery();

    const loadAdminApi = async () =>{
        Promise.all([fetchAllVariation(),fetchAllColor(), fetchAllCategory(), fetchAllProduct(),]).then((values) => {
            console.log("abcd5",values);
        });
    }
    return { loadAdminApi }
}

export const userCustomHook = () =>{
    const [fetchProductByCategory] = useLazyFetchProductByCategoryQuery();
    const [fetchAllCategory] = useLazyFetchAllCategoryQuery();

    const loadUserApi = async () =>{
        Promise.all([fetchProductByCategory(),fetchAllCategory(),]).then((values) => {
            console.log("abcd5",values);
        });
    }
    return { loadUserApi }
}
