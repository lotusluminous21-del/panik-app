import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useAppStore } from '@/lib/store';
import { Heart, ShoppingCart, Star, Tag } from 'lucide-react-native';
import { View, ScrollView, Image, TouchableOpacity } from 'react-native';

export default function StoreScreen() {
    const { products, artists, addToCart, getCartItemCount } = useAppStore();

    const getArtistName = (artistId?: string) => {
        if (!artistId) return null;
        return artists.find(artist => artist.id === artistId)?.name;
    };

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'apparel': return 'bg-blue-500';
            case 'music': return 'bg-purple-500';
            case 'collectibles': return 'bg-green-500';
            case 'accessories': return 'bg-orange-500';
            default: return 'bg-muted';
        }
    };

    const getCategoryText = (category: string) => {
        switch (category) {
            case 'apparel': return 'Apparel';
            case 'music': return 'Music';
            case 'collectibles': return 'Collectibles';
            case 'accessories': return 'Accessories';
            default: return category;
        }
    };

    const handleAddToCart = (productId: string) => {
        addToCart(productId, 1);
    };

    return (
        <ScrollView className="flex-1 bg-background">
            <View className="p-6">
                {/* Header */}
                <View className="mb-6">
                    <Text className="text-3xl font-bold text-foreground mb-2">Store</Text>
                    <Text className="text-muted-foreground">
                        Shop official merchandise, limited editions, and exclusive artist products.
                    </Text>
                </View>

                {/* Cart Summary */}
                {getCartItemCount() > 0 && (
                    <Card className="mb-6 bg-primary/5 border-primary/20">
                        <CardContent className="p-4">
                            <View className="flex-row items-center justify-between">
                                <View className="flex-row items-center gap-2">
                                    <Icon as={ShoppingCart} className="size-5 text-primary" />
                                    <Text className="font-semibold text-primary">
                                        {getCartItemCount()} item{getCartItemCount() !== 1 ? 's' : ''} in cart
                                    </Text>
                                </View>
                                <Button size="sm" variant="outline">
                                    <Text>View Cart</Text>
                                </Button>
                            </View>
                        </CardContent>
                    </Card>
                )}

                {/* Featured Products */}
                <View className="mb-8">
                    <Text className="text-xl font-semibold text-foreground mb-4">Featured Products</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-4">
                        {products.filter(product => product.isFeatured).map((product) => (
                            <Card key={product.id} className="w-64">
                                <CardContent className="p-0">
                                    <View className="relative">
                                        <Image
                                            source={{ uri: product.images[0] }}
                                            className="w-full h-48 rounded-t-xl"
                                            resizeMode="cover"
                                        />
                                        <View className="absolute top-3 left-3">
                                            <Badge className={`${getCategoryColor(product.category)} text-white`}>
                                                <Text>{getCategoryText(product.category)}</Text>
                                            </Badge>
                                        </View>
                                        {product.isLimitedEdition && (
                                            <View className="absolute top-3 right-3">
                                                <Badge className="bg-yellow-500 text-black">
                                                    <Icon as={Star} className="size-3 mr-1" />
                                                    <Text>Limited</Text>
                                                </Badge>
                                            </View>
                                        )}
                                    </View>
                                    <View className="p-4 gap-3">
                                        <View className="flex-row items-start justify-between">
                                            <Text className="text-lg font-semibold text-card-foreground flex-1" numberOfLines={2}>
                                                {product.name}
                                            </Text>
                                            <TouchableOpacity className="p-1 ml-2">
                                                <Icon as={Heart} className="size-5 text-muted-foreground" />
                                            </TouchableOpacity>
                                        </View>
                                        <Text className="text-sm text-muted-foreground" numberOfLines={2}>
                                            {product.description}
                                        </Text>
                                        {getArtistName(product.artistId) && (
                                            <View className="flex-row items-center gap-2">
                                                <Icon as={Tag} className="size-4 text-muted-foreground" />
                                                <Text className="text-sm text-muted-foreground">
                                                    {getArtistName(product.artistId)}
                                                </Text>
                                            </View>
                                        )}
                                        <View className="flex-row items-center justify-between">
                                            <Text className="text-lg font-bold text-primary">€{product.price}</Text>
                                            <Text className="text-sm text-muted-foreground">
                                                {product.stock} in stock
                                            </Text>
                                        </View>
                                        <Button
                                            onPress={() => handleAddToCart(product.id)}
                                            className="w-full"
                                            disabled={product.stock === 0}
                                        >
                                            <Icon as={ShoppingCart} className="size-4" />
                                            <Text>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</Text>
                                        </Button>
                                    </View>
                                </CardContent>
                            </Card>
                        ))}
                    </ScrollView>
                </View>

                {/* All Products */}
                <View className="gap-4">
                    <Text className="text-xl font-semibold text-foreground">All Products</Text>
                    {products.map((product) => (
                        <Card key={product.id}>
                            <CardContent className="p-4">
                                <View className="flex-row gap-4">
                                    <View className="relative">
                                        <Image
                                            source={{ uri: product.images[0] }}
                                            className="w-20 h-20 rounded-lg"
                                            resizeMode="cover"
                                        />
                                        {product.isLimitedEdition && (
                                            <View className="absolute -top-1 -right-1">
                                                <Badge className="bg-yellow-500 text-black text-xs">
                                                    <Icon as={Star} className="size-2" />
                                                </Badge>
                                            </View>
                                        )}
                                    </View>
                                    <View className="flex-1 gap-2">
                                        <View className="flex-row items-start justify-between">
                                            <Text className="font-semibold text-card-foreground flex-1" numberOfLines={2}>
                                                {product.name}
                                            </Text>
                                            <TouchableOpacity className="p-1 ml-2">
                                                <Icon as={Heart} className="size-4 text-muted-foreground" />
                                            </TouchableOpacity>
                                        </View>
                                        <Text className="text-sm text-muted-foreground" numberOfLines={2}>
                                            {product.description}
                                        </Text>
                                        <View className="flex-row items-center gap-4">
                                            <Badge className={`${getCategoryColor(product.category)} text-white`}>
                                                <Text>{getCategoryText(product.category)}</Text>
                                            </Badge>
                                            {getArtistName(product.artistId) && (
                                                <Text className="text-xs text-muted-foreground">
                                                    {getArtistName(product.artistId)}
                                                </Text>
                                            )}
                                        </View>
                                        <View className="flex-row items-center justify-between">
                                            <Text className="text-lg font-bold text-primary">€{product.price}</Text>
                                            <Button
                                                onPress={() => handleAddToCart(product.id)}
                                                size="sm"
                                                variant="outline"
                                                disabled={product.stock === 0}
                                            >
                                                <Icon as={ShoppingCart} className="size-4" />
                                                <Text>{product.stock === 0 ? 'Out' : 'Add'}</Text>
                                            </Button>
                                        </View>
                                    </View>
                                </View>
                            </CardContent>
                        </Card>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}
