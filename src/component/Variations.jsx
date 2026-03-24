import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PlusCircle, Edit, Trash } from "lucide-react";
import { useCreateVariationMutation, useLazyFetchAllVariationQuery, useUpdateVariationMutation, useDeleteVariationMutation } from "../redux/services/variationApi"
import { useSelector, useDispatch } from 'react-redux';
import { setLoading } from "../redux/slice/loadingSlice";

const Variations = () => {
    const dispatch = useDispatch();
    const loading = useSelector((state) => state.loading.loading);
    const [createVariation] = useCreateVariationMutation();
    const [fetchAllVariation] = useLazyFetchAllVariationQuery();
    const [deleteVariation] = useDeleteVariationMutation();
    const [updateVariation] = useUpdateVariationMutation();
    const variation = useSelector((state) => state.variation.value);
    const [newVariation, setNewVariation] = useState({
        id:null,
		name: "",
	});
    const handleSubmit = async (e) => {
		e.preventDefault();
        dispatch(setLoading(true));
		try {
			let res = null;
            if(newVariation?.id){
                res = await updateVariation(newVariation)
            }else{
                res = await createVariation(newVariation);
            }
            if(res.data){
                if(newVariation?.id){
                   await fetchAllVariation();
                   toast.success("Variation updated successfully.");
                }else{
                    toast.success("Variation created successfully.");
                }
                setNewVariation({ id:null, name: ""});
                dispatch(setLoading(false));
            }
		} catch {
            dispatch(setLoading(false));
            if(newVariation?.id){
                toast.error("Error updating variation.");
            }else{
                toast.error("Error creating variation.");
            }
		}
	};

    //edit
    const handleSetEdit = (item) =>{
        setNewVariation({
            id:item.id,
            name:item.name
        })
    }

    const handleSetDelete = async(id) =>{
        dispatch(setLoading(true));
        try{
            const  res = await deleteVariation({id});
             if(res.data){
                await fetchAllVariation()
             }
             dispatch(setLoading(false));
             toast.error("Successfully deleting variation.");
        }catch(error){
            dispatch(setLoading(false));
            toast.error("Error deleting variation.");
        }
    }


  return (
     <motion.div
        className="container mx-auto mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
    >
        <div className="card rounded-lg shadow-lg mb-3 p-3">
            <h2 className="my-1 text-center">Create New Variation</h2>
            <form onSubmit={handleSubmit}>
            <label htmlFor="name" className="form-label mb-2">
                Variation Name
            </label>
                <div className="mb-4 d-flex justify-content-between align-items-center">
                    <div>
                        <input
                        id="name"
                        type="text"
                        placeholder="Enter variation name"
                        value={newVariation.name}
                        onChange={(e) => setNewVariation({ ...newVariation, name: e.target.value })}
                        className="form-control"
                        required
                        />
                    </div>
                    <div>
                    <button
                    disabled={loading}
                    type="submit"
                    className="btn btn-dark d-flex align-item-center"
                    >
                        <PlusCircle className="me-2" />
                        {loading ? "Loading..." : newVariation?.id ? "Update" : "Create"}
                    </button>
                    </div>
                </div>
            </form>
        </div>
        <div className="shadow-lg rounded-lg p-3 table-height-1">
            <table className="table table-striped table-hover align-middle">
                    <thead className="table">
                        <tr>
                            <th scope="col">Variation</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {variation?.variationPagination?.data && variation.variationPagination.data.map((product) => (
                            <tr key={product.id}>
                                <td className="w-50">
                                    {product.name}
                                </td>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <button
                                            onClick={() => toggleFeaturedProduct(product.id)}
                                            className={`btn btn-sm me-2 ${
                                                product.isFeatured ? "btn-warning text-dark" : "btn-secondary text-light"
                                            }`}
                                        >
                                            <Edit className="h-5 w-5" onClick={()=>handleSetEdit(product)}/>
                                        </button>
                                        <button
                                            onClick={() => handleSetDelete(product.id)}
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

export default Variations
