import Cookies from "js-cookie";
import { useRouter } from 'vue-router';

export const useLogout = (): (() => void) => {

    // initialize router
    const router = useRouter();

    // Fungsi logout
    const logout = (): void => {
        
        // Hapus token dan user dari cookie
        Cookies.remove("token");
        Cookies.remove("user");

        // redirect to login
        router.push({ name: 'login' })
    };

    return logout;
};