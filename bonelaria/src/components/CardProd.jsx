import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export function CardProd({ slug, images = [], name, price, variants = [] }) {
    const [selectedIndex, setSelectedIndex] = useState(0)

    const safeImages = Array.isArray(images) ? images.filter(Boolean) : []
    const safeVariants = Array.isArray(variants) ? variants : []

    const activeVariant = safeVariants[selectedIndex]
    const currentImage = safeImages[selectedIndex] || safeImages[0]

    const formattedPrice = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(price)

    const detailUrl = `/produtos/${slug}`

    return (
        <Card className='group w-full max-w-56 max-h-73 overflow-hidden'>
            <Link to={detailUrl} className='block flex-1'>
                <CardHeader className="cursor-pointer">
                    <div className="flex items-center justify-center w-full">
                        {currentImage ? (
                            <img src={currentImage}
                            alt={activeVariant ? `${name} - ${activeVariant.label}` : name}
                            onError={(e) => {
                                console.warn('Imagem não encontrada:', e.currentTarget.src)
                            }}
                            className='h-40 w-40 object-cover transition-transform
                                duration-300 group-hover:scale-105'
                            />
                        ) : (
                            <div>Sem imagem</div>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="p-3">
                    {variants?.length > 0 && (
                        <div className="flex items-center gap-2 mb-2"
                        aria-label={`Cores disponíveis para ${name}`}
                        role="group"
                        >
                            {variants.map((variant, index) => {
                                const isSelected = index === selectedIndex

                                return (
                                    <button
                                        key={variant.sku ?? variant.label ?? index}
                                        type="button"
                                        title={variant.label}
                                        aria-label={`Selecionar cor ${variant.label}`}
                                        aria-pressed={isSelected}
                                        style={{ backgroundColor: variant.color }}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            setSelectedIndex(index)
                                        }}
                                        className={`h-4 w-4
                                        cursor-pointer transition-transform ${
                                            isSelected
                                                ? 'scale-110 ring-2 ring-[#F7A93B] ring-offset-2'
                                                : 'border border-black/40 hover:scale-105'
                                        }`}
                                    />
                                )
                            })}                        
                        </div>
                    )}
                    <CardTitle className="truncate text-sm font-bold">
                        {name}
                    </CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">{formattedPrice}</p>
                </CardContent>
            </Link>
        </Card>
    )
}