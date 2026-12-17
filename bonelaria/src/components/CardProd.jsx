import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button';

export function CardProd({ image, name, price, onAdd }) {
    const formattedPrice = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(price)

    return (
        <Card className='max-w-40 max-h-60'>
            <CardHeader>
                <div>
                    <img src={image} alt={name}
                    className='h-40 w-40 object-cover transition-transform duration-300 group-hover:scale-105'
                    />
                </div>
            </CardHeader>
            <CardContent>
                <CardTitle className="font-bold">
                    {name}
                </CardTitle>
                <p>{formattedPrice}</p>
            </CardContent>
        </Card>
    )
}