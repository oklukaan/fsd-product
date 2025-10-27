'use client';

import Image from 'next/image';
import Link from 'next/link';

type Category = {
    id: string;
    name: string;
    imageUrl: string;
    link: string;
};

const categories: Category[] = [
    { id: '1', name: 'Casual', imageUrl: '/images/image.png', link: '/category/casual' },
    { id: '2', name: 'Formal', imageUrl: '/images/image2.png', link: '/category/formal' },
    { id: '3', name: 'Party', imageUrl: '/images/image3.png', link: '/category/party' },
    { id: '4', name: 'Gym', imageUrl: '/images/image4.png', link: '/category/gym' },
];

export default function BrowseByStyle() {
    return (
        <div className="bg-gray-50 py-12 px-6">
            <h2 className="text-4xl font-bold text-center mb-10">BROWSE BY DRESS STYLE</h2>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
                {categories.map((category) => (
                    <Link key={category.id} href={category.link} className="group relative block overflow-hidden rounded-xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300">
                        <div className="relative h-56 sm:h-64">
                            <Image
                                src={category.imageUrl}
                                alt={category.name}
                                fill
                                className="object-cover"
                                loading="lazy"
                            />
                        </div>
                        <div className="absolute top-4 left-4 bg-white bg-opacity-70 px-3 py-1 rounded-lg text-lg font-semibold">
                            {category.name}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
