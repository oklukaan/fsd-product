// app/api/products/route.ts
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

type Product = {
    id: string
    name: string
    description: string
    price: number
    stock: number
    imageUrl?: string | null
    createdAt?: string
}

let PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Classic Sneakers',
        description: 'Comfortable everyday sneakers.',
        price: 69.99,
        stock: 12,
        imageUrl: '/images/sneakers.jpg',
        createdAt: new Date().toISOString(),
    },
]


export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const from = parseInt(searchParams.get('from') || '1');
        const to = parseInt(searchParams.get('to') || '3');
        console.log("from",from)
        const EXTERNAL_PRODUCTS_API = process.env.NEXT_PUBLIC_API_URL
            ? `${process.env.NEXT_PUBLIC_API_URL}/products?from=${from}&to=${to}`
            : ''
        if (EXTERNAL_PRODUCTS_API) {
            const cookieStore = cookies();
            const token = (await cookieStore).get('token');
            const incomingAuth = token?.value ?? undefined
            const externalUrl = new URL(EXTERNAL_PRODUCTS_API)
            if (!externalUrl.pathname || externalUrl.pathname === '/') {
                externalUrl.pathname = '/products'
            }

            const fetchOptions: RequestInit = {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...(incomingAuth ? { Authorization: `Bearer ${incomingAuth}` } : {}),
                },
            }

            const resp = await fetch(EXTERNAL_PRODUCTS_API, fetchOptions)
            console.log("resp", resp)
            const text = await resp.text()

            if (!resp.ok) {
                // mümkünse JSON parse et, yoksa text dön
                try {
                    const jsonErr = JSON.parse(text)
                    return NextResponse.json({ error: jsonErr?.error ?? jsonErr ?? 'External API error' }, { status: resp.status })
                } catch {
                    return NextResponse.json({ error: text || 'External API error' }, { status: resp.status })
                }
            }

            try {
                const data = JSON.parse(text);
                console.log("data", data)
                return NextResponse.json(data)
            } catch (err) {
                return NextResponse.json({ data: text })
            }
        }

        return NextResponse.json(PRODUCTS)
    } catch (err) {
        console.error('GET /api/products error', err)
        return NextResponse.json({ error: 'Ürünler alınırken hata oluştu' }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json()
        if (!body?.name || typeof body.price !== 'number') {
            return NextResponse.json({ error: 'Invalid product data' }, { status: 400 })
        }

        const newProduct: Product = {
            id: (PRODUCTS.length + 1).toString(),
            name: String(body.name),
            description: body.description ? String(body.description) : '',
            price: Number(body.price),
            stock: typeof body.stock === 'number' ? body.stock : 0,
            imageUrl: body.imageUrl ?? null,
            createdAt: new Date().toISOString(),
        }

        PRODUCTS = [newProduct, ...PRODUCTS]
        return NextResponse.json(newProduct, { status: 201 })
    } catch (err) {
        console.error('POST /api/products error', err)
        return NextResponse.json({ error: 'Ürün oluşturulurken hata oluştu' }, { status: 500 })
    }
}
