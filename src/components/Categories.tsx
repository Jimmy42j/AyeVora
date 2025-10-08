import React from 'react';

const Categories: React.FC = () => {
  const categories = [
    {
      id: 'men',
      name: 'Men',
      description: 'Essential basics and innovative designs',
      image: 'https://static.vecteezy.com/system/resources/previews/035/808/967/non_2x/collection-of-man-wardrobe-set-of-male-clothes-and-accessories-icons-various-men-clothing-jacket-shoes-shirt-pants-watches-eyeglasses-hat-cartoon-flat-illustration-vector.jpg',
      link: '/shop?category=Men'
    },
    {
      id: 'women',
      name: 'Women',
      description: 'Timeless pieces for every occasion',
      image: 'https://previews.123rf.com/images/kannaa123rf/kannaa123rf1612/kannaa123rf161200075/67875372-summer-clothes-collection-for-young-women-and-girl-illustration-fashion-design-cute-pretty-hand.jpg',
      link: '/shop?category=Women'
    },
    {
      id: 'kids',
      name: 'Kids',
      description: 'Comfortable and durable for active kids',
      image: 'https://www.shutterstock.com/image-vector/set-kids-casual-clothes-childs-260nw-1996867064.jpg',
      link: '/shop?category=Kids'
    },
    {
      id: 'accessories',
      name: 'Accessories',
      description: 'Complete your look with essential accessories',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      link: '/shop?category=Accessories'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div key={category.id} className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x400?text=Category+Image';
                    }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {category.description}
                  </p>
                  <a
                    href={category.link}
                    className="inline-block bg-gray-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
                  >
                    Shop {category.name}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
