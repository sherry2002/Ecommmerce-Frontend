import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PlusCircle, Edit, Trash  } from "lucide-react";
import { useSelector, useDispatch } from 'react-redux';
import { setLoading } from "../redux/slice/loadingSlice";
import {
    useLazyFetchAllCategoryQuery,
    useCreateCategoryMutation,
    useUpdateCategoryMutation,
    useDeleteCategoryMutation,
} from "../redux/services/categoryApi";

const Category = () => {
    const dispatch = useDispatch();
    const loading = useSelector((state) => state.loading.loading);
    const [createCategory] = useCreateCategoryMutation();
    const [updateCategory] = useUpdateCategoryMutation();
    const [deleteCategory] = useDeleteCategoryMutation();
    const [fetchAllCategory] = useLazyFetchAllCategoryQuery();
    const category = useSelector((state) => state.category.value);
    
    const [newCategory, setNewCategory] = useState({
        id: null,
		name: "",
	});
    
    const handleSubmit = async (e) => {
		e.preventDefault();
        dispatch(setLoading(true));
		try {
            let res = null;
            if(newCategory?.id){
                res = await updateCategory(newCategory)
            }else{
                res = await createCategory(newCategory);
            }
            if(res.data){
                if(newCategory?.id){
                    fetchAllCategory()
                    toast.success("Color updated successfully.");
                }else{
                    toast.success("Color created successfully.");
                }
                setNewCategory({id:null, name: ""});
            }
            dispatch(setLoading(false));
		} catch {
            dispatch(setLoading(false));
            if(newCategory?.id){
                toast.error("Error creating category.");
            }else{
                toast.error("Error updating category.");
            }
			
		}
	};

    const handleSetEdit = (item) =>{
        setNewCategory({
            id:item.id,
            name:item.name
        })
    }

    const handleSetDelete = async(id) =>{
        dispatch(setLoading(true));
        try{
            const  res = await deleteCategory({id});
            console.log("Abcd4",res)
            if(res.data){
                await fetchAllCategory()
            }
            dispatch(setLoading(false));
            toast.success("Successfully delete category.");
        } catch(error){
            dispatch(setLoading(false));
            toast.error("Error deleting category.");
        }
    }

  return (
    <motion.div
        className="container mx-auto mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
    >
        <div className="card rounded-lg shadow-lg mb-3  p-3">
            <h2 className="my-1 text-center">Create New Category</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name" className="form-label mb-2">
                    Enter Category
                </label>
            <div className="mb-4 d-flex justify-content-between align-items-center">
                <div>
                    <input
                        id="name"
                        type="text"
                        placeholder="Enter category in hex or rgba format"
                        value={newCategory.name}
                        onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                        className="form-control"
                    />
                </div>
                <div>
                    <button
                        type="submit"
                        className="btn btn-dark d-flex align-item-center"
                    >
                        <PlusCircle className="me-2" />
                        {loading ? "Loading..." : newCategory?.id ? "Update" : "Create"}
                    </button>
                </div>
            </div>
            </form>
        </div>

        <div className="shadow-lg rounded-lg p-3 table-height-1">
            <table className="table table-striped table-hover align-middle">
                    <thead className="table">
                        <tr>
                            <th scope="col">Category</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {category?.categoryPagination?.data && category.categoryPagination.data.map((category) => (
                            <tr key={category.id}>
                                <td className="w-50">
                                    {category.name}
                                </td>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <button
                                            onClick={() => handleSetEdit(category)}
                                            className={`btn btn-sm me-2 btn-secondary text-light`}
                                        >
                                            <Edit className="h-5 w-5" />
                                        </button>
                                        <button
                                            onClick={() => handleSetDelete(category.id)}
                                            className="btn btn-sm btn-outline-danger"
                                        >
                                            <Trash className="h-5 w-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
            </table>
        </div>
    </motion.div>
  )
}

export default Category
