import { useParams, Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import contentData from '../assets/content_structure.json'

export function CollectionDetailPage() {
  const { collectionId } = useParams()
  const { collections } = contentData
  
  const collection = collections.find(c => c.id === collectionId)
  
  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Collection Not Found</h1>
          <Button asChild>
            <Link to="/collections">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Collections
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="p-0 h-auto">
            <Link to="/collections" className="flex items-center text-muted-foreground hover:text-primary">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Collections
            </Link>
          </Button>
        </div>

        {/* Collection Header */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
              <img 
                src={collection.image} 
                alt={collection.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{collection.title}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {collection.description}
                </p>
              </div>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>{collection.items.length} {collection.items.length === 1 ? 'Item' : 'Items'}</span>
                <span>•</span>
                <span>Available Now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Items Grid */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Items in this Collection</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collection.items.map((item) => (
              <Card key={item.id} className="hover-lift border-0 shadow-lg group">
                <CardContent className="p-0">
                  <Link to={`/collections/${collectionId}/items/${item.id}`}>
                    <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
                      <img 
                        src={item.images[0]} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-muted-foreground mb-3 text-sm line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold gold-accent">{item.price}</span>
                        <div className="flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform">
                          View Details
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {item.colors.slice(0, 3).map((color, index) => (
                          <span key={index} className="text-xs bg-secondary px-2 py-1 rounded">
                            {color}
                          </span>
                        ))}
                        {item.colors.length > 3 && (
                          <span className="text-xs text-muted-foreground">
                            +{item.colors.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Related Collections */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Other Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {collections
              .filter(c => c.id !== collectionId)
              .slice(0, 2)
              .map((relatedCollection) => (
                <Card key={relatedCollection.id} className="hover-lift border-0 shadow-lg">
                  <CardContent className="p-0">
                    <Link to={`/collections/${relatedCollection.id}`}>
                      <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                        <img 
                          src={relatedCollection.image} 
                          alt={relatedCollection.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-semibold mb-2">{relatedCollection.title}</h3>
                        <p className="text-muted-foreground mb-4">{relatedCollection.description}</p>
                        <div className="flex items-center text-primary font-medium">
                          View Collection
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </div>
                      </div>
                    </Link>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

