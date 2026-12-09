import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

function useGetCurrentUser() {
    const dispatch=useDispatch()
    useEffect(() => {
        const getCurrentUser = async () => {
            try {
              const result=await axios.get(`${serverUrl}/api/user/me`,{withCredentials:true})
              const user = result.data
              dispatch(setUserData(user && typeof user === "object" && user._id ? user : null))
            } catch (error) {
console.log(error)
            }
        }
        getCurrentUser()
    }, [])
}

export default useGetCurrentUser
