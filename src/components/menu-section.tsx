import { menu } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function MenuSection() {
    return (
        <section id="menu">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl font-headline font-bold text-primary mb-4">Our Menu</h2>
                <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
                    A carefully curated selection of coffees, teas, and pastries to delight your senses.
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {menu.map((category) => (
                        <Card key={category.category} className="text-left shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl text-primary">{category.category}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-6">
                                    {category.items.map((item, index) => (
                                        <li key={item.name}>
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h4 className="font-bold">{item.name}</h4>
                                                <span className="font-semibold text-primary">${item.price}</span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{item.description}</p>
                                            {index < category.items.length - 1 && <Separator className="mt-6"/>}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
