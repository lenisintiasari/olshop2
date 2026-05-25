import Link from "next/link"
import { getCookie } from "@/lib/helper"

export interface Product {
    id: number
    nama_barang: string
    deskripsi: string
    stok: number
    harga: number
    image: string
}

// GET PRODUCT
async function getProduct(): Promise<Product[]> {

    try {

        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/getbarang`

        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${await getCookie(`token`)}`
            },
            cache: "no-store"
        })

        const responseData = await response.json()

        return responseData.data || []

    } catch (error) {

        console.log(error)
        return []

    }
}

export default async function ProductPage() {

    const products = await getProduct()

    return (
        <div className="p-5">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-5">

                <h1 className="text-3xl font-bold">
                    Data Barang
                </h1>

                <Link
                    href="/admin/product/add"
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Tambah Barang
                </Link>

            </div>

            {/* TABLE */}
            <table className="w-full border border-gray-300">

                <thead className="bg-gray-200">

                    <tr>
                        <th className="border p-2">No</th>
                        <th className="border p-2">Image</th>
                        <th className="border p-2">Nama Barang</th>
                        <th className="border p-2">Harga</th>
                        <th className="border p-2">Stok</th>
                        <th className="border p-2">Aksi</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        products.map((product, index) => (

                            <tr key={product.id}>

                                <td className="border p-2">
                                    {index + 1}
                                </td>

                                <td className="border p-2">
                                    <img
                                        src={product.image}
                                        alt={product.nama_barang}
                                        className="w-20 h-20 object-cover"
                                    />
                                </td>

                                <td className="border p-2">
                                    {product.nama_barang}
                                </td>

                                <td className="border p-2">
                                    Rp {product.harga}
                                </td>

                                <td className="border p-2">
                                    {product.stok}
                                </td>

                                <td className="border p-2">

                                    <div className="flex gap-2">

                                        <Link
                                            href={`/admin/product/edit/${product.id}`}
                                            className="bg-yellow-500 text-white px-3 py-1 rounded"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            className="bg-red-500 text-white px-3 py-1 rounded"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>
    )
}