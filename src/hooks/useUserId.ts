import {useEffect, useRef, useState} from "react";

const defaultUserId = 666

export const useUserId = () => {
    const [userId, setUserId] = useState<number>(0)
    const checkTimes = useRef<number>(0)
    useEffect(() => {
        const getUserId = () => {
            const userId = document.querySelector('.header-entry-avatar')
                ?.closest('a')
                ?.href
                ?.match(/space\.bilibili\.com\/(\d+)/)?.[1]

            return Number(userId || defaultUserId)
        }
        const currentUserId = getUserId()
        if (currentUserId) {
            setUserId(currentUserId)
            return
        }

        const timer = setInterval(() => {
            const newUserId = getUserId()
            if (newUserId) {
                setUserId(newUserId)
                clearInterval(timer)
                console.log(`[BC] user id obtained: ${newUserId}`)
            }
            else {
                checkTimes.current++
                if (checkTimes.current >= 10) {
                    clearInterval(timer)
                    console.warn('[BC] get user id failed after 10s')
                }
            }
        }, 1000)

        return () => {
            clearInterval(timer)
        }
    }, [])

    return userId
}