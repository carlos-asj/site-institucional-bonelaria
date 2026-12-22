import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export function CardProd({ image, name, price }) {
    const formattedPrice = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(price)

    return (
        <Card className='group w-full max-w-56 cursor-pointer overflow-hidden'>
            <CardHeader className="p-0">
                <div className="aspect-square w-full overflow-hidden bg-muted">
                    <img src={image} alt={name}
                    className='h-40 w-40 object-cover transition-transform duration-300 group-hover:scale-105'
                    />
                </div>
            </CardHeader>
            <CardContent className="p-3">
                <CardTitle className="text-sm font-bold">
                    {name}
                </CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">{formattedPrice}</p>
            </CardContent>
        </Card>
    )
}