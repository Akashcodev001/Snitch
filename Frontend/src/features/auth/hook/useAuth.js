import { setUser,setLoading } from "../state/auth.slice.js";
import { login, register,getMe } from "../service/auth.api.js";
import { useDispatch } from "react-redux";

export const useAuth=()=>{

    const dispatch=useDispatch();


    async function handleRegister({
        email,
        contact,
        password,fullname,
        isSeller=false
    }){
        try {
            const data=await register({
                email,
                contact,
                password,
                fullname,
                isSeller
            });

            dispatch(setUser(data.user));
            return data.user;
        } catch (error) {
            const message = error?.response?.data?.message
                || error?.response?.data?.errors?.[0]?.msg
                || "Registration failed";

            throw new Error(message);
        }
    }

    async function handleLogin({email,password}){
        try {
            const data=await login({
                email,
                password
            });
            dispatch(setUser(data.user));
            return data.user;
        } catch (error) {
            const message = error?.response?.data?.message
                || error?.response?.data?.errors?.[0]?.msg
                || "Login failed";

            throw new Error(message);
        }
        
    }


    async function handleGetMe(){
        try{
            dispatch(setLoading(true));
            const data=await getMe();
            dispatch(setUser(data.user));
        }catch(err){
            console.log(err);
            
        }finally{
            dispatch(setLoading(false));

        }
    }


    return {
        handleRegister,handleLogin,handleGetMe
    }
}