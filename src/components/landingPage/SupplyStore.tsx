
import { Card, CardContent } from '../ui/card';
import Image from 'next/image';

interface Category {
    icon: string;
    name: string;
}

const SupplyStore = ({ category }: { category: Category }) => {
    return (
        <div className='pl-1 basis-1/3 md:basis-1/4 lg:basis-1/6 gap-6 cursor-pointer'>
            <div className='p-12'>
                <Card className=' border-none shadow-none rounded-full mb-6 mx-auto bg-gray-100 overflow-hidden '>
                    <CardContent className='p-4'>
                        <Image src={category.icon} alt='category-icon' height={120} width={120} style={{ height: 'auto' }} />
                    </CardContent>
                </Card>
                <h3 className="text-sm font-semibold text-gray-700 text-center">
                    {category.name}
                </h3>
            </div>
        </div>
    )
}

export default SupplyStore
