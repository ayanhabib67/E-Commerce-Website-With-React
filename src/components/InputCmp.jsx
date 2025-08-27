import React from 'react'

let InputCmp = ({style ,onChange ,value ,placeholder ,type ="text"  ,onFocus ,onBlur}) => {
  return (
    <>
      <input onFocus={onFocus} onBlur={onBlur}  type={type} placeholder={placeholder}  value={value}  onChange={onChange}  style={style} />
    </>
  )
}

export default InputCmp
