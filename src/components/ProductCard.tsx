'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore, useWishlistStore, useToastStore } from '@/store';

interface ProductCardProps {
    product: Product;
    index?: number;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCartStore();
    const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();
    const { addToast } = useToastStore();

    const isWishlisted = isInWishlist(product.id);
    const discount = product.compareAtPrice
        ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
        : 0;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product);
        addToast({
            type: 'success',
            message: `تمت إضافة ${product.name} إلى السلة`
        });
    };

    const handleToggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isWishlisted) {
            removeFromWishlist(product.id);
            addToast({
                type: 'info',
                message: 'تمت الإزالة من المفضلة'
            });
        } else {
            addToWishlist(product);
            addToast({
                type: 'success',
                message: 'تمت الإضافة للمفضلة'
            });
        }
    };

    return (
        <Link href={`/products/${product.slug}`} className="group block">
            <div className="card relative overflow-hidden">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-bg-tertiary">
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        unoptimized
                    />

                    {/* Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                        {discount > 0 && (
                            <span className="badge badge-sale">-{discount}%</span>
                        )}
                        {product.badges.includes('new') && (
                            <span className="badge badge-new">جديد</span>
                        )}
                        {product.badges.includes('bestseller') && (
                            <span className="badge badge-hot">الأكثر مبيعاً</span>
                        )}
                    </div>

                    {/* Wishlist Button */}
                    <button
                        onClick={handleToggleWishlist}
                        className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center transition-all ${isWishlisted
                            ? 'bg-red-500 text-white'
                            : 'bg-white/10 backdrop-blur-md text-white hover:bg-white/20'
                            }`}
                    >
                        <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>

                    {/* Quick Actions */}
                    <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 btn btn-primary py-2 text-sm"
                        >
                            <ShoppingCart className="w-4 h-4" />
                            <span className="hidden sm:inline">أضف للسلة</span>
                        </button>
                        <Link
                            href={`/products/${product.slug}`}
                            className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Eye className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4">
                    {/* Category */}
                    <p className="text-text-muted text-xs mb-1 uppercase tracking-wider">
                        {product.category}
                    </p>

                    {/* Name */}
                    <h3 className="font-semibold text-white mb-2 line-clamp-2 group-hover:text-neon-cyan transition-colors">
                        {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm text-white font-medium">{product.rating}</span>
                        </div>
                        <span className="text-text-muted text-sm">({product.reviewsCount})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xl font-bold text-white">
                            {product.price.toLocaleString('ar-IQ')} د.ع
                        </span>
                        {product.compareAtPrice && (
                            <span className="text-sm text-text-muted line-through">
                                {product.compareAtPrice.toLocaleString('ar-IQ')} د.ع
                            </span>
                        )}
                    </div>

                    {/* Stock Status */}
                    {product.stock < 10 && product.stock > 0 && (
                        <p className="text-orange-400 text-xs mt-2">
                            ⚠️ باقي {product.stock} قطع فقط
                        </p>
                    )}
                    {product.stock === 0 && (
                        <p className="text-red-400 text-xs mt-2">
                            نفد المخزون
                        </p>
                    )}
                </div>
            </div>
        </Link>
    );
}
