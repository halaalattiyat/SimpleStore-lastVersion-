import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { ArrowLeft, Plus, Minus, ShoppingCart, AlertCircle } from "lucide-react";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  stock: number;
}

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const response = await fetch(`/api/products/${id}`);
        if (!response.ok) {
          throw new Error("Product not found");
        }
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
        toast.error("Product not found");
        navigate("/products");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!product) return;

    if (quantity > product.stock) {
      toast.error(`Only ${product.stock} items available in stock`);
      return;
    }

    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      quantity
    );

    toast.success(`${quantity} item(s) added to cart!`);
    setQuantity(1);
  };

  const incrementQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <Layout>
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-center min-h-96">
            <div className="text-center">
              <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-4" />
              <p className="text-gray-600">Loading product details...</p>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <section className="container mx-auto px-4 py-16">
          <div>
            <Link
              to="/products"
              className="flex items-center text-blue-600 hover:text-blue-700 font-semibold mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Products
            </Link>
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
              <p className="text-gray-600 text-lg">
                The product you're looking for doesn't exist.
              </p>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <Link
          to="/products"
          className="flex items-center text-blue-600 hover:text-blue-700 font-semibold mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Link>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="flex items-center justify-center">
            <div className="w-full bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {product.category}
                </span>
                {product.stock < 5 && product.stock > 0 && (
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    Only {product.stock} left
                  </span>
                )}
                {product.stock === 0 && (
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                    Out of Stock
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Product Details */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span className="font-medium">Availability:</span>
                  <span>
                    {product.stock > 0
                      ? `${product.stock} items in stock`
                      : "Out of Stock"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Category:</span>
                  <span>{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">SKU:</span>
                  <span>PROD-{product.id}</span>
                </div>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            {product.stock > 0 ? (
              <div className="flex flex-col sm:flex-row gap-4 items-stretch">
                {/* Quantity Selector */}
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={decrementQuantity}
                    className="flex-shrink-0 px-4 py-3 hover:bg-gray-100 transition"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-5 h-5 text-gray-600" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 1;
                      if (val >= 1 && val <= product.stock) {
                        setQuantity(val);
                      }
                    }}
                    className="flex-grow text-center py-3 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="1"
                    max={product.stock}
                  />
                  <button
                    onClick={incrementQuantity}
                    className="flex-shrink-0 px-4 py-3 hover:bg-gray-100 transition"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-grow bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>
            ) : (
              <button
                disabled
                className="w-full bg-gray-300 text-gray-600 font-semibold py-3 px-8 rounded-lg cursor-not-allowed"
              >
                Out of Stock
              </button>
            )}

            {/* Shipping Info */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping & Returns</h3>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Free shipping on orders over $50</li>
                <li>✓ Ships within 2-3 business days</li>
                <li>✓ 30-day return guarantee</li>
                <li>✓ Secure checkout</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products Placeholder */}
        <div className="border-t border-gray-200 pt-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">You May Also Like</h2>
          <div className="text-center text-gray-600">
            <p>More products will be shown here</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
