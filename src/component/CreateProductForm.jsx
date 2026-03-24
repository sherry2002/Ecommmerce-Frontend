import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { PlusCircle, Upload, X } from "lucide-react";
import Select from "react-select";
import { useSelector, useDispatch } from 'react-redux';
import { customStyle } from '../helpers/Function.jsx'
import { setLoading } from "../redux/slice/loadingSlice";
import { useCreateProductMutation } from "../redux/services/productApi";

const CreateProductForm = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.loading.loading);
  const theme = useSelector((state) => state.theme.value);
  const variation = useSelector((state) => state.variation.value.variations);
  const color = useSelector((state) => state.color.value.colors);
  const categories = useSelector((state) => state.category.value.category);
  const [createProduct] = useCreateProductMutation();
 
	const [newProduct, setNewProduct] = useState({
		name: "",
		description: "",
		price: "",
		category: "",
    is_featured: 0,
    is_variation: 0,
    variation: "",
    colors: "",
		image: [],
	});

	const handleSubmit = async (e) => {
		e.preventDefault();
    dispatch(setLoading(true));
		try {
			const res = await createProduct(newProduct);
      console.log("abcd4",res)
      if(res?.data){
        document.getElementById("image").value === "";
        setNewProduct({ name: "", description: "", price: "", category: "", image: "", is_variation: 0, variation: "", colors: "", });
        toast.success("Product created successfully.");
      }else{
        toast.error("Error creating product.");
      }
      dispatch(setLoading(false));
		} catch {
      dispatch(setLoading(false));
			toast.error("Error creating product.");
		}
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
        const img = [...newProduct.image];
        img.push(reader.result);
				setNewProduct({ ...newProduct, image: img });
			};
			reader.readAsDataURL(file); // base64
		}
	};
  console.log("abcd4",newProduct);
  const handleRemove = () =>{
    document.getElementById("image").value === "";
    setNewProduct({ newProduct, img: ""})
  }

	return (
	  <motion.div
      className="container card rounded-lg shadow-lg p-3 mx-auto mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="my-1 text-center">Create New Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="form-label mb-2">
            Product Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Enter product name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            className="form-control"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="description" className="form-label mb-2">
            Description
          </label>
		      <br/>
          <textarea
            id="description"
            placeholder="Enter product description"
            value={newProduct.description}
            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            className="from-control rounded w-100 p-2"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="price" className="form-label mb-2">
            Price
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            placeholder="Enter product price"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            className="form-control"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="category" className="form-label mb-2">
            Category
          </label>
          <Select
            id="role"
            type="role"
            options={categories ? categories : []}
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option.id}
            classNamePrefix="select"
            styles={customStyle(theme)}
            onChange={(value) => setNewProduct({ ...newProduct, category: value })}
            maxMenuHeight="200px"
            placeholder={("Select Role") + ".."}
            required
            value={newProduct.category}
          />
        </div>

        <div className="mb-4 row">
          <div className="col-3">
            <label htmlFor="is_featured" className="form-label mb-2 d-block">
              Featured
            </label>
            <input
              id="is_featured"
              type="checkbox"
              className="form-input-checkbox"
              onChange={() => setNewProduct({ ...newProduct, is_featured: newProduct.is_variation === 0 ? 1 : 0 })}
              checked={newProduct.is_featured}
            />
          </div>
          <div className="col-3">
            <label htmlFor="is_variation" className="form-label mb-2 d-block">
              Has varaiation
            </label>
            <input
              id="is_variation"
              type="checkbox"
              className="form-input-checkbox"
              onChange={() => setNewProduct({ ...newProduct, is_variation: newProduct.is_variation === 0 ? 1 : 0 })}
              checked={newProduct.is_variation}
            />
          </div>
          <div className="col-6">
            {
              newProduct.is_variation ? (
                <>
                  <label htmlFor="category" className="form-label mb-2">
                    Select Variation
                  </label>
                  <Select
                    id="category"
                    type="category"
                    options={variation ? variation : []}
                    getOptionLabel={(option) => option.name}
                    getOptionValue={(option) => option.id}
                    classNamePrefix="select"
                    styles={customStyle(theme)}
                    onChange={(value) => setNewProduct({ ...newProduct, variation: value })}
                    isMulti
                    maxMenuHeight="200px"
                    placeholder={("Select variation") + ".."}
                    required
                    value={newProduct.variation}
                  />
                </>
              ):""
            }
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="colors" className="form-label mb-2">
            Select Colors
          </label>
          <Select
            id="colors"
            options={color ? color : []}
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option.id}
            classNamePrefix="select"
            styles={customStyle(theme)}
            onChange={(value) => setNewProduct({ ...newProduct, colors: value })}
            maxMenuHeight="200px"
            placeholder={("Select color") + ".."}
            isMulti
            value={newProduct.colors}
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-300 font-medium mb-2">
            Product Image
          </label>
          <div className="row">
            <label htmlFor="image" className="col-11 form-label mb-2 d-flex align-items-center">
              <Upload className="me-2" />
              {/* Upload Image */}
              <input
                id="image"
                multiple
				        className="form-control d-inline"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                // hidden
              />
            </label>
            <X className="col-1 mt-2 cursor-pointer" onClick={()=> handleRemove()}/>
          </div>
          <div>  
            {newProduct.image && newProduct.image?.length ? newProduct.image.map((item)=>(
              <img
                src={item}
                alt="Uploaded product"
				        style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                className="me-3 rounded"
              />
            )) : ""}
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-dark d-flex align-item-center"
        >
          <PlusCircle className="me-2" />
          {loading ? "Loading..." : "Create Product"}
        </button>
      </form>
    </motion.div>
	);
};

export default CreateProductForm;
