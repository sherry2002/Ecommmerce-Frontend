import React from 'react'

const Loader = () => {
  return (
    <>
      <div className={`${(buttonDisabled) && "loadingBlur"}`}></div>
      <div className={`${(buttonDisabled) && "lds-roller"}`}><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
    </>
  )
}

export default Loader
