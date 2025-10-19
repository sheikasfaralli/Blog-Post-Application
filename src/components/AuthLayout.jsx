import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default  function Protected({ children ,authentication= true}) {
    const [laoder, setLoader] = useState(true)
    const navigate = useNavigate()
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        if (authentication && authStatus !== authentication){
            navigate('/login')
        } 
        else if (!authentication && authStatus !== authentication){
            navigate('/')
        }
        setLoader(false)
    },[authStatus,authentication,navigate])
  return laoder ? <h1>loading....</h1> : <>{children}</>
}

