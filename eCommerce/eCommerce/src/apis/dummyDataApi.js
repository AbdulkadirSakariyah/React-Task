import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react';

const URL = import.meta.env.VITE_APP_URL;

export const dummyDataApi = createApi({
    reducerPath: 'products',
    baseQuery: fetchBaseQuery({baseUrl: URL}),
    endpoints: (builder) => ({
        getAllProducts: builder.query({
            query: () => '/products'
        }),
        login: builder.mutation({
            query: (body) => ({
                url: '/auth/login',
                method: 'POST',
                body : body
            })
        }),
        // getSingleProduct: builder.query({
        //     query: (id) => `/products/${id}`
        // })    
    })
})

export const {useGetAllProductsQuery} = dummyDataApi;
