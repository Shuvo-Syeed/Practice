import React from 'react'

export default function UserViewData({y}) {
  return (
    <div>
      <h2>{y?.name.first}</h2>
      <h2>{y?.location.street.name}</h2>
      <h2>{y?.location.country}</h2>
    
    </div>
  )
}
