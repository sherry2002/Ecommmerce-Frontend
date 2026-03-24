import React from 'react'
import { useSelector } from 'react-redux';

const Loading = () => {
    const loading = useSelector((state) => state.loading.loading);
  return (
    loading ? (
        <div className="loader" >
            <span className="element"></span>
            <span className="element "></span>
            <span className="element"></span>
        </div>
    )
    :""
  )
}

export default Loading