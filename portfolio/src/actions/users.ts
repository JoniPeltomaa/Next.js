

import { createSupabaseClient } from "@/config/supabase-config"
import { IUser } from "@/interfaces"
import { success } from "zod"


export const registerUser = async (payload : Partial<IUser>) => {
    try {
        const supabase = createSupabaseClient()

        const authResponse = await supabase.auth.signUp({
            email: payload.email!,
            password: payload.password!,
        })

        if (authResponse.error) {
            throw new Error(authResponse.error.message)
        }

        const dbResponse = await supabase.from("user_profiles").insert({
            email: payload.email,
            name: payload.name,
        })

        if (dbResponse.error) {
            throw new Error(dbResponse.error.message)
        }

        return {
            success : true,
            data: authResponse.data.user
        }
        
    } catch (error) {
        return {
            success : false,
            error : error instanceof Error ? error.message : "An unknown error occurred" 
        }
    }
}

export const loginUser = async (payload: {
    email: string;
    password: string;
}) => {
    try {
        const supabase = createSupabaseClient();

        const authResponse = await supabase.auth.signInWithPassword({
            email: payload.email,
            password: payload.password,
        });

        if (authResponse.error) {
            throw new Error(authResponse.error.message);
        }

        const { data: userProfile } = await supabase
            .from("user_profiles")
            .select("*")
            .eq("email", payload.email)
            .single();
        
        if (!userProfile) {
            throw new Error("User profile not found");
        }

        return {
            success: true,
            data: userProfile,
        };
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : "An unknown error"
        }
    }
}