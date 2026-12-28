import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { ChevronLeft } from "lucide-react";

function buildWhatsAppUrl(product, variant) {
    const phone = siteConfig.whatsappPhone
    const variantText = variant
        ? ` (cor: ${variant.label}${variant.sku ? `, SKU: ${variant.sku}` : ''})`
        : ''
    const message = `Olá! Gostaria de comprar a ${product.name}${variantText}.`
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function ProductDetail() {
    const { slug } = useParams()

    const product = useMemo(() => products.find((item) => item.slug === slug),
    [slug])

    const [selectedIndex, setSelectedIndex] = useState(0)

    useEffect(() => {
        setSelectedIndex(0)
    }, [slug])

    if (!product) {
        return (
            <section className="mx-auto max-w-xl py-12 text-center space-y-4">
                <h1 className="text-2xl font-bold">Produto não encontrado</h1>
                    <p className="text-sm text-muted-foreground">
                        Essa bolsa não existe ou foi removida do catálogo.
                    </p>
                    <Link to="/produtos" className="inline-flex rounded-lg bg-[#F7A93B]
                    px-4 py-2 text-sm font-bold text-[#121417">
                    <ChevronLeft />Voltar ao catálogo</Link>
            </section>
        )
    }

    const safeImages = Array.isArray(product.images) ? product.images.filter(Boolean) : []
    const safeVariants = Array.isArray(product.variants) ? product.variants : []
    const activeVariant = safeVariants[selectedIndex]
    const currentImg = safeImages[selectedIndex] ?? safeImages[0]

    const formattedPrice = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: siteConfig.currency || 'BRL' ,
    }).format(product.price)

    const checkoutHref = product.externalCheckoutUrl || buildWhatsAppUrl(product, activeVariant)

    return (
        <section className="space-y-6">
            <Link to="/produtos" className="inline-flex items-center font-medium text-muted-foreground hover:text-foreground">
                <ChevronLeft /> Voltar
            </Link>

            <div>
                <div>
                    <div>
                        {currentImg ? (
                            <img src={currentImg} alt={activeVariant ? `${product.name} - ${activeVariant.label}` : product.name}/>
                        ) : (
                            <span className="text-sm text-muted-foreground">Sem imagem</span>
                        )}
                    </div>

                    {safeImages.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-1">
                            {safeImages.map((imgSrc, index) => (
                                <button key={`${imgSrc}-${index}`}
                                type="button"
                                onClick={() => setSelectedIndex(index)}
                                className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                                    index === selectedIndex
                                        ? 'border-[#F7A93B]'
                                        : 'border-transparent opacity-70 hover:opacity-100'
                                }`}>
                                    <img src={imgSrc} alt={`${product.name} miniatura ${index + 1}`}
                                    className="h-full w-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                        <h1 className="text-2xl font-bold sm:text-3xl">{product.name}</h1>
                        <p className="text-xl font-semibold">{formattedPrice}</p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {product.shortDescription}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )

}