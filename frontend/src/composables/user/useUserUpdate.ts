import { useMutation } from '@tanstack/vue-query';
import Api from '../../services/api';
import Cookies from 'js-cookie';

interface UserRequest {
    name: string;
    username: string;
    email: string;
    password?: string; // password optional, karena bisa jadi kita tidak ingin mengubahnya
}

export const useUserUpdate = () => {
    return useMutation({
        // Mutation untuk update user
        mutationFn: async ({ id, data }: { id: number, data: UserRequest }) => {
            // Ambil token dari cookies
            const token = Cookies.get('token');

            // Gunakan service API untuk melakukan update user
            const response = await Api.put(`/api/users/${id}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            // Mengembalikan response data
            return response.data;
        }
    });
};