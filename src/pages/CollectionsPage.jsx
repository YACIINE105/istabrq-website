import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'
import contentData from '../assets/content_structure.json'

export function CollectionsPage() {
  const { collections } = contentData

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Collections</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated collections that celebrate the beauty of modest fashion 
            while embracing contemporary elegance and sophistication.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Card key={collection.id} className="hover-lift border-0 shadow-lg group">
              <CardContent className="p-0">
                <Link to={`/collections/${collection.id}`}>
                  <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
                    <img 
                      src={collection.image} 
                      alt={collection.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                      {collection.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {collection.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {collection.items.length} {collection.items.length === 1 ? 'Item' : 'Items'}
                      </span>
                      <div className="flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform">
                        View Collection
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-20 text-center">
          <div className="bg-secondary/50 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Our collections are constantly evolving. Contact us for custom designs or 
              to inquire about upcoming releases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                Contact Us
              </button>
              <button className="px-6 py-3 border border-border rounded-lg hover:bg-secondary transition-colors">
                Subscribe for Updates
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

