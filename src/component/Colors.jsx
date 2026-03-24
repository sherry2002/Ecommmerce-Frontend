import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PlusCircle, Edit, Trash  } from "lucide-react";
import { useCreateColorMutation, useUpdateColorMutation, useDeleteColorMutation, useLazyFetchAllColorQuery }  from "../redux/services/colorApi";
import { useSelector, useDispatch } from 'react-redux';
import { setLoading } from "../redux/slice/loadingSlice";

const Colors = () => {
    const dispatch = useDispatch();
    const loading = useSelector((state) => state.loading.loading);
    const [createColor] = useCreateColorMutation();
    const [updateColor] = useUpdateColorMutation();
    const [deleteColor] = useDeleteColorMutation();
    const [fetchAllColor] = useLazyFetchAllColorQuery()
    const color = useSelector((state) => state.color.value);
    console.log("abcd4",color,loading,);
    const [newColor, setNewColor] = useState({
        id:null,
		name: "",
	});
    
    const handleSubmit = async (e) => {
		e.preventDefault();
        dispatch(setLoading(true));
		try {
            let res = null;
            if(newColor?.id){
                res = await updateColor(newColor)
            }else{
                res = await createColor(newColor);
            }
            if(res.data){
                if(newColor?.id){
                    fetchAllColor()
                    toast.success("Color updated successfully.");
                }else{
                    toast.success("Color created successfully.");
                }
                setNewColor({id:null, name: ""});
            }
            dispatch(setLoading(false));
		} catch {
            dispatch(setLoading(false));
            if(newColor?.id){
                toast.error("Error creating color.");
            }else{
                toast.error("Error updating color.");
            }
			
		}
	};

    const handleSetEdit = (item) =>{
        setNewColor({
            id:item.id,
            name:item.name
        })
    }

    const handleSetDelete = async(id) =>{
        dispatch(setLoading(true));
        try{
            const  res = await deleteColor({id});
            if(res.data){
            await fetchAllColor()
            }
            dispatch(setLoading(false));
            toast.success("Successfully delete color.");
        } catch(error){
            dispatch(setLoading(false));
            toast.error("Error deleting color.");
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
            <h2 className="my-1 text-center">Create New Color</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name" className="form-label mb-2">
                Select Color
                </label>
            <div className="mb-4 d-flex justify-content-between align-items-center">
                <div>
                    <input
                    id="name"
                    type="text"
                    placeholder="Enter colors in hex or rgba format"
                    value={newColor.name}
                    onChange={(e) => setNewColor({ ...newColor, name: e.target.value })}
                    className="form-control"
                    />
                </div>
                <div>
                    <button
                        type="submit"
                        className="btn btn-dark d-flex align-item-center"
                    >
                        <PlusCircle className="me-2" />
                        {loading ? "Loading..." : newColor?.id ? "Update" : "Create"}
                    </button>
                </div>
            </div>
            </form>
        </div>

        <div className="shadow-lg rounded-lg p-3 table-height-1">
            <table className="table table-striped table-hover align-middle">
                    <thead className="table">
                        <tr>
                            <th scope="col">Color</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {color?.colorPagination?.data && color.colorPagination.data.map((color) => (
                            <tr key={color.id}>
                                <td className="w-50">
                                    {color.name}
                                </td>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <button
                                            onClick={() => handleSetEdit(color)}
                                            className={`btn btn-sm me-2 btn-secondary text-light`}
                                        >
                                            <Edit className="h-5 w-5" />
                                        </button>
                                        <button
                                            onClick={() => handleSetDelete(color.id)}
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

export default Colors
