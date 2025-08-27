import React from 'react'

let ButtonCmp = ( {title = "Button",onClick ,style})=> {
  return (
    <>
      <button style={style} onClick={onClick}>{title}</button>
    </>
  )
}

export default ButtonCmp
