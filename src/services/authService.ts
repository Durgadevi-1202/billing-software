import axios from "axios";
import type { RegisterForm, SigninForm } from "../models/register.models";

const API_URL  = "http://localhost:5000/api/auth";

// Create Account
export const createAccount = async (data: RegisterForm) =>{
    try{
        const response = await axios.post(`${API_URL}/register`, data);
        return response.data;
    }catch (error: unknown){

if (axios.isAxiosError(error)) {
      console.error("Register Form Error:", error.response?.data || error.message);
      throw error.response?.data || { message: error.message };
    } else {
      console.error("Unexpected Error:", error);
      throw { message: "An unexpected error occurred" };
    }
  }
}

// Account Sign in
export const signinAccount = async (data: SigninForm) =>{
    try{
        const response = await axios.post(`${API_URL}/signin`, data);
        return response.data

    }catch(error: unknown){
        if (axios.isAxiosError(error)) {
      console.error("Signin Form Error:", error.response?.data || error.message);
      throw error.response?.data || { message: error.message };
    } else {
      console.error("Unexpected Error:", error);
      throw { message: "An unexpected error occurred" };
    }
  }
    }
